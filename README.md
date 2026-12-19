# BitStudy — Computer Organization

A browser-based exam preparation app by Abdul Wasi Rasooli. Study 13 lectures, explore binary place values, search 200 practice questions, and review missed answers. The two 120-minute mocks cover the original 35-question paper and a randomized 20-question simulation.

## Run

Open index.html in a modern browser or serve this folder with `python3 -m http.server 8000` and visit http://localhost:8000. No installation or build step is needed. Run `node --test` from the project root with Node.js 20 or later.

## Project structure

| Location | What to edit |
| --- | --- |
| index.html | Page shell and script load order |
| css/main.css and css/mobile.css | Desktop and mobile layouts |
| assets/diagrams/ | Figures named by question ID |
| data/questions.js | Prompts, choices and original mock IDs |
| data/answers.js | Answer key and worked explanations |
| data/lectures.js | Lecture introductions, formulas and examples |
| js/catalog.js | Question types, lecture boundaries and key lookup |
| js/dashboard.js and js/bank.js | Dashboard, lecture pages, filters and binary calculator |
| js/session.js and js/question.js | Timer, grading and question controls |
| js/storage.js and js/results.js | Progress backups, history and scoring |
| js/ui.js and js/app.js | Shared view helpers and startup |
| tests/study.test.js | Regression checks |

Scripts use deferred loading in dependency order. Keep IDs 0–199 stable because they identify existing practice marks. IDs 200–209 are additional mock questions. The 35-question paper reuses 25 bank questions. Written answers require self-marking after revealing the guide. Explanations are study aids.

## Storage

Progress is local to the current browser and origin. Review lets you download or restore practice marks and recent results. Restoring replaces those records. Active sessions and draft answers stay on the original device. Backups from another site require an export from a compatible version on that site.

## Hosting

The Netlify upload folder needs index.html at the top level alongside assets, css, data and js. Use the repository root for a Git deployment with no build command. Keep course material private unless cleared for publication. Public hosting makes the questions, diagrams and solutions accessible even if the repository is private.
