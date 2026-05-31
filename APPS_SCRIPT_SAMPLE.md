# Google Apps Script API Sample

This dashboard is designed to call a Google Apps Script API layer instead of allowing direct Google Sheets edits.

## Example endpoints

- `GET /tasks` — fetch task records
- `POST /tasks` — create a new task
- `PATCH /tasks/{id}` — update task fields
- `DELETE /tasks/{id}` — remove a task
- `GET /updates` — fetch daily team updates
- `POST /updates` — submit a daily update

## Sample Apps Script handler

```javascript
function doGet(e) {
  const action = e.parameter.action || 'tasks';
  const sheet = SpreadsheetApp.openById('YOUR_SHEET_ID');
  const tasksSheet = sheet.getSheetByName('Tasks');

  if (action === 'tasks') {
    return ContentService.createTextOutput(JSON.stringify(readTasks(tasksSheet))).setMimeType(ContentService.MimeType.JSON);
  }
}

function doPost(e) {
  const payload = JSON.parse(e.postData.contents);
  const action = payload.action;
  const sheet = SpreadsheetApp.openById('YOUR_SHEET_ID');
  if (action === 'addTask') {
    writeTask(sheet.getSheetByName('Tasks'), payload.task);
  }
  return ContentService.createTextOutput(JSON.stringify({ success: true })).setMimeType(ContentService.MimeType.JSON);
}

function readTasks(sheet) {
  const rows = sheet.getDataRange().getValues();
  const headers = rows.shift();
  return rows.map((row) => {
    const record = {};
    row.forEach((value, index) => {
      record[headers[index]] = value;
    });
    return record;
  });
}

function writeTask(sheet, task) {
  sheet.appendRow([task.id, task.title, task.owner, task.status, task.priority, task.deadline, task.updatedAt, task.project]);
}
```

## Integration notes

- Keep all business logic in the Apps Script layer.
- Use sheet tabs as namespaces (Tasks, Daily Updates, Employees).
- Protect any sensitive sheet IDs in a secure environment.
