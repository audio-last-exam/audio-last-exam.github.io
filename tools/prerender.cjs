'use strict';
// Generate the readable HTML with the site's own data and rendering code.
// Run after editing tasks, examples, scores or protocol: node tools/prerender.cjs
// Add --check for a read-only drift check. Requires Playwright and Chromium (or Chrome).
const { chromium } = require('playwright');
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const { createHash } = require('node:crypto');
const root = path.join(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8').replace(/\r\n/g,'\n');
const cssVersion = createHash('sha256').update(read('static/css/reading.css')).digest('hex').slice(0,10);
const marker = /<!--ale:([\w-]+)-->[\s\S]*?<!--\/ale:\1-->/g;
const pages = ['index.html','leaderboard/index.html','tasks/index.html','protocol/index.html'];
const files = new Map(pages.map(file => [file,read(file)]));
const empty = html => html.replace(marker,'<!--ale:$1--><!--/ale:$1-->');
const escape = text => String(text).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const source = 'https://ale.invalid/';
const repo = 'https://github.com/audio-last-exam/audio-last-exam/tree/main/tasks/';
const block = rows => '\n'+rows.join('\n')+'\n';

async function snapshot(browser,file) {
  const page = await browser.newPage({viewport:{width:1440,height:900},reducedMotion:'reduce',serviceWorkers:'block'});
  const errors = [];
  page.on('pageerror',err=>errors.push(err.message));
  // Resolve only the checked-out site. Never run analytics, send data, or download media.
  await page.route('**/*',route=>{
    const url = new URL(route.request().url());
    const rel = url.pathname.slice(1).replace(/(^|\/)$/, '$1index.html');
    if (url.origin+'/'!==source || rel.includes('..')) return route.abort();
    if (files.has(rel)) return route.fulfill({contentType:'text/html; charset=utf-8',body:empty(files.get(rel))});
    if (/^(static|leaderboard|tasks)\/[\w./-]+\.(js|css)$/.test(rel))
      return route.fulfill({path:path.join(root,rel)});
    return route.abort();
  });
  try {
    await page.goto(source+file.replace('index.html',''),{waitUntil:'domcontentloaded'});
    const html = sel=>page.locator(sel).innerHTML({timeout:4000});
    const result = {};
    if(file==='index.html'||file==='protocol/index.html'){
      result.methods=await html('#methods');
      assert.ok(result.methods.includes('id="verification"'));
    }
    if(file==='protocol/index.html') result.pipeline=await html('.pipeline');
    if(file==='index.html'){
      result.lead=await html('#resultLead');
      const snap=await page.evaluate(()=>{
        const q=s=>Array.from(document.querySelectorAll(s));
        return {
          n:dataset.length,
          domains:Object.entries(domains).map(([id,title])=>[id,title,dataset.filter(t=>t.dom===id).length]),
          chapters:q('.reelChapter').map(el=>[el.querySelector('.headline28').textContent,el.querySelector('.def28').textContent]),
          films:q('.slide28 video').map(v=>v.getAttribute('aria-label')),
          ranks:aleScores.standings(aleScores.data.overall).map(m=>[m.model,m.effort,m.solved,aleScores.pct(m.solved,aleScores.data.overall.n)]),
          tested:aleScores.data.overall.n
        };
      });
      assert.equal(snap.chapters.length,2);
      assert.ok(snap.films.length&&snap.ranks.length&&snap.domains.length);
      result.examples=block([
        '<div class="readExamples">',
        ...snap.chapters.map(([heading,prompt])=>`<section><h2>${escape(heading)}</h2><p>${escape(prompt)}</p></section>`),
        `<p>Listening examples include ${snap.films.map(escape).join(' · ')}.</p>`,
        '</div>'
      ]);
      result.domains=block([
        '<nav class="readDomains wrap" aria-label="Browse tasks by domain">',
        `<h2>${snap.n} tasks across ${snap.domains.length} domains</h2>`,
        ...snap.domains.map(([id,title,n])=>`<a href="./tasks/?domain=${encodeURIComponent(id)}#topic-${escape(id)}">${escape(title)} <span>${n}</span></a>`),
        '</nav>'
      ]);
      result.ranking=block([
        '<table class="readRanks"><thead><tr><th>Model</th><th>Effort</th><th>Passed</th><th>Pass rate</th></tr></thead><tbody>',
        ...snap.ranks.map(([model,effort,n,pct])=>`<tr><th scope="row">${escape(model)}</th><td>${escape(effort)}</td><td>${n}/${snap.tested}</td><td>${escape(pct)}</td></tr>`),
        '</tbody></table>'
      ]);
    }
    if(file==='leaderboard/index.html'){
      for(const key of ['intro','modes','explain','legend','agreeText','agreement','methodNotes'])result[key]=await html('#'+key);
      // A sortable grid when enhanced, a normal text table before JavaScript.
      result.view=await page.locator('#view table').evaluate(table=>{
        const copy=table.cloneNode(true);
        copy.classList.add('readTable');
        for(const el of copy.querySelectorAll('button,a')) {
          const tag=document.createElement('span');
          tag.append(...el.childNodes);
          el.replaceWith(tag);
        }
        return copy.outerHTML.replaceAll('<tr','\n<tr');
      });
      assert.equal((result.view.match(/<tr\b/g)||[]).length-1,await page.evaluate(()=>aleScores.models.length));
    }
    if(file==='tasks/index.html'){
      const list=await page.evaluate(()=>Object.entries(domains).map(([id,title])=>({
        id,title,rows:dataset.filter(t=>t.dom===id).map(t=>[t.id,t.title,mod(t),dur(t)])
      })));
      const total=await page.evaluate(()=>dataset.length);
      const ids=list.flatMap(g=>g.rows.map(t=>t[0]));
      assert.ok(total>0&&ids.length===total&&new Set(ids).size===total);
      result.hits=escape(await page.locator('#hits').textContent());
      result.heading=escape(await page.locator('.libHeading h2').textContent());
      result.side=block(list.map(({id,title,rows})=>`<a href="#topic-${escape(id)}">${escape(title)} <small>${rows.length}</small></a>`));
      result.catalog=block(list.flatMap(({id,title,rows})=>[
        `<section class="readGroup" id="topic-${escape(id)}"><h3>${escape(title)} <small>${rows.length}</small></h3><ul>`,
        ...rows.map(([slug,name,mode,time])=>`<li><a href="${repo}${encodeURIComponent(slug)}/">${escape(name)}</a> <small>${escape(mode)} · ${escape(time)}</small></li>`),
        '</ul></section>'
      ]));
    }
    assert.deepEqual(errors,[]);
    return result;
  } finally {await page.close()}
}

(async()=>{
  const browser=await chromium.launch({headless:true,...(fs.existsSync(chromium.executablePath())?{}:{channel:'chrome'})});
  const output=new Map();
  try {
    for(const [file,original] of files){
      const content=await snapshot(browser,file);
      const next=original.replace(marker,(_,key)=>{
        assert.ok(content[key]&&!/ale\.invalid|<script|data:image\//i.test(content[key]),key);
        const value=content[key];
        delete content[key];
        return `<!--ale:${key}-->${value}<!--/ale:${key}-->`;
      }).replace(/reading\.css\?v=[\w-]+/g,'reading.css?v='+cssVersion);
      assert.deepEqual(Object.keys(content),[]);
      if(next!==original)output.set(file,next);
    }
  }finally{await browser.close()}
  if(process.argv.includes('--check'))assert.equal(output.size,0,'Stale content in '+[...output.keys()].join(', '));
  for(const [file,next] of output)fs.writeFileSync(path.join(root,file),next);
  console.log('Checked four pages. Updated:',output.size);
})().catch(e=>{console.error(e);process.exitCode=1});
