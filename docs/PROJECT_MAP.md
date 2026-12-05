# Project map

| File | Responsibility |
| --- | --- |
| `index.html` | Past Papers, year links, saved best scores and Roadmap tabs. |
| `quiz.html` | Practice page, controls and bank loading. Rejects papers marked `soon`. |
| `quizzes.js` | Subjects, paper IDs, availability, bank paths and the central `appInfo.version`. |
| `app.js` | MCQ rendering and scoring through `loadQuestion()`, `checkAnswer()` and `showFinalScore()`. Owns the timer and `saveBestResult()`. |
| `written.js` | Written rendering and answer reveals through `renderWritten()` and `writtenAnswer()`. |
| `session.js` | Mode switching, browser saves and restoration, pause, restart and finish confirmations. See `readSession()`, `saveCurrentSession()` and `requestFinish()`. |
| `style.css` | Shared layout and automatic light and dark themes. |
| `curriculum.js`, `curriculum-data.js` | Roadmap rendering and course data. |

Year 5 banks live in `year-5/`. The registry points separately to each paper's MCQ bank (`myQuestionBank`) and optional Written bank (`writtenQuestionBank`). Add lecture-verified Written text to the matching `answer` field, including individual case subquestions. Blank answers show the pending message. Keep IDs, order and prompts stable to preserve compatible progress. Structural Written saves ignore answer and source edits. Legacy saves require an exact full-bank match.

Use `images/filename.png` paths relative to the quiz page, with exact filename case. Treat the owner’s separate Exam Sources folder as a read-only source for original PDFs.

If a paper is missing, check its registry status, paths and bank syntax. If progress cannot be restored, check the paper ID, browser storage availability and bank compatibility. Session saves use `mbbsquiz:session:<paper-id>:<mode>` and the last-mode key is `mbbsquiz:lastmode:<paper-id>`. Best results use the separate `mbbsquiz:<paper-id>` key. Use the practice reset controls for the selected mode.

Update only `appInfo.version` for version bumps. Run `node --check` on affected scripts, `node tests/curriculum-model.test.js` and `git diff --check` before handoff.

## Question search

The homepage opens a native dialog managed by search.js. On the first search, it loads ready papers from quizList into temporary iframes so each bank keeps its own script scope. The in-memory index includes question text, clinical stems and separately listed Written subquestions. Preview uses bank data directly and does not enter practice or use browser storage. Maintain the existing bank constants and relative image paths when adding papers.

A Written-only registry entry has a `writtenFile` and omits `file`. Set `status: "soon"` for unavailable papers. Written cases may include `images: ["images/example.png"]` and optional parallel `imageLabels: ["Figure 1"]` arrays. Keep them in source order. Practice and search share the renderer, and image metadata is excluded from the structural session fingerprint. See the [image register](IMAGE_REGISTER.md) for source associations.

A registry entry with `provisionalAnswers: true` uses the suggested-answer disclosure and provisional results. The MCQ bank stores the supplied zero-based `answerIndex`, rationale, `answerStatus: "provisional"`, and optional `reviewRecommended: true`. Practice sessions can be saved, but these papers cannot write best scores, and their year chips do not display any stored best score. Verify the full key before removing the registry flag.
