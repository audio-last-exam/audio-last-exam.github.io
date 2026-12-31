# Audio’s Last Exam

[Benchmark](https://audio-last-exam.github.io/) · [Leaderboard](https://audio-last-exam.github.io/leaderboard/) · [Tasks](https://audio-last-exam.github.io/tasks/) · [Evaluation protocol](https://audio-last-exam.github.io/protocol/)

This repository hosts the static website for Audio’s Last Exam. GitHub Pages serves the files directly from `main`. No build step is required.

## Where to make changes

| Path | Contents |
| --- | --- |
| [index.html](index.html) | Homepage, navigation and sections |
| [leaderboard/](leaderboard/) | Rankings, result tables and filters |
| [tasks/](tasks/) | Task catalog, filters and breakdown |
| [protocol/](protocol/) | Evaluation and scoring rules |
| [static/data/](static/data/) | Task records, question text, model scores and individual outcomes |
| [static/showcase/](static/showcase/) | Scrolling video, stills and playback behavior |
| [static/previews/](static/previews/) | Task posters |
| [static/css/](static/css/) and [static/js/](static/js/) | Shared styles and scripts, with homepage code in each `home/` folder |
| [static/fonts/](static/fonts/) and [static/icons/](static/icons/) | Typefaces, font licenses, wordmark and favicon |
| [media/](media/) | Audio, video, figures and task evidence. Keep published paths stable. |
| [ale.bib](ale.bib) | Downloadable citation |
| [static/legacy/](static/legacy/) | Inactive scripts and styles kept for reference |

## Updating the benchmark

- **Tasks** — Keep [tasks.js](static/data/tasks.js) and [questions.js](static/data/questions.js) in the same order. The site pairs their entries by array index. Keep existing task IDs stable and check file names against `media/` with matching capitalization.
- **Results** — Update [scores.js](static/data/scores.js) and [outcomes.js](static/data/outcomes.js) together. The `models` array sets the column order for aggregate pass counts, per-task outcomes and omissions. Check that task IDs match the catalog.
- **Caching** — When changing a script or stylesheet, update its `?v=` value in every referring HTML file. Use the first ten characters of the Git blob ID from `git hash-object path/to/file`.

## Local preview

Run this command from the repository root with Python 3 installed.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Open [the local homepage](http://127.0.0.1:8000/). Check the video, a task with audio, the leaderboard filters and the links back to the homepage.

The extra root-level HTML files redirect older shared links. Edit the destination pages above and keep the redirects and `.nojekyll` in place.
