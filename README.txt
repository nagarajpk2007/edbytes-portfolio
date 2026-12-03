EDBYTES MILESTONE 3 — A SMALL TASK LIST
Student: Nagaraj P K
Internship: Full Stack Development

FILES
- index.html: task list page and form
- style.css: responsive styling
- app.js: add, delete, localStorage save/load, and rendering

HOW TO RUN
1. Keep all three files in the same folder.
2. Open index.html in a modern browser.
3. Enter a task and select Add task.
4. Refresh the page; saved tasks should still appear.
5. Select Delete beside a task to remove it.

REQUIRED CHECKS
1. Add: the form trims input and adds nonblank task text.
2. Delete: every task has its own Delete button.
3. Save/load: save() stores the task array in localStorage; load() restores it.
4. Refresh: tasks are loaded when the page starts, so they return after refresh.

TEST NOTE (use dummy data)
- Ordinary case: added "Review HTML notes"; it appeared in the list and remained after refreshing.
- Boundary/failure case: submitted an empty or whitespace-only value; the app showed a validation message and did not add a task.
- Delete check: deleted the sample task; it disappeared from the list and stayed deleted after refreshing.
- Change made: connected the form submit handler, implemented the indexed delete action, and called save() after each list change.
- One thing learned: localStorage can preserve small browser-side data between page reloads, but it is local to that browser/device.

Before submitting:
- Run these checks yourself in your browser and adjust the test note if your observed results differ.
- Deploy the folder or provide a view-only source-folder link.
- Submit one live app or view-only source-folder link with this short test note.
- Confirm view-only access in a private browser window.
