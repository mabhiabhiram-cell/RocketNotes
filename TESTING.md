# Verification

Automated checks: npm test. This runs the VM-based smoke and extended suites and an actual loopback HTTP server check.

Covered: all starter programme templates, creation and editing, validation, programme switching and deletion; topic import, creation, editing and deletion; lesson and question editing; review dates, manual scheduling, duplicate prevention, recall ratings; flashcard flipping and linked reviews; question scoring and mistake/weak-topic tracking; timed mock answers, marking, skipped answers, decimal penalties and expiration; focus timer, logging, filters, theme; JSON backup download, invalid JSON rejection and restore; persistence and all navigation screens; static asset serving, HTTP errors and path traversal protection.

Real-browser manual checks (not verified in the build environment):
1. Run npm start, open http://localhost:8080, and click through each sidebar section.
2. Create a DSA programme. Create and edit a custom programme, then import its syllabus.
3. Open a lesson, mark it learned, and verify five future reviews. Schedule a recall today and complete it.
4. Complete a quiz and a timed mock; compare the score and accuracy in Performance.
5. Add an original flashcard, note, and study log. Try dark mode and mobile layout.
6. Export a backup, reload the browser, confirm data persists, then test restoring the backup.
7. If testing offline, open the website online once, wait for the service worker installation, and disconnect. Reopen the same URL.
8. Repeat the workflow at the Netlify URL after publishing.

Known limitations: starter content is not exhaustive; no verified full-length exam question bank, sectional timer, cloud sync, account authentication, or Spring Boot backend. Browser storage belongs to each origin. The server listens on 127.0.0.1 only.
