
# Google Sheets Contact Form Integration Guide

Since your website is a static site (HTML/CSS/JS), the best way to save data to a Google Sheet is by using **Google Apps Script**. This acts as a bridge between your website and your Google Sheet.

## Step 1: Create the Google Sheet
1. Go to [Google Sheets](https://sheets.google.com) and create a new sheet.
2. Name it "Aura Heights Inquiries" or similar.
3. In the first row, add these headers:
   - **Column A**: Date Submitted
   - **Column B**: Name
   - **Column C**: Phone
   - **Column D**: Event Date
   - **Column E**: Message

## Step 2: Create the Apps Script
1. In your Google Sheet, click **Extensions** > **Apps Script**.
2. Delete any code in the editor and paste the following:

```javascript
/* 
  Google Apps Script to receive data from a static HTML form
  and append it to the Google Sheet.
*/

var SHEET_NAME = "Sheet1"; // Make sure this matches your tab name

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.tryLock(10000);

  try {
    var doc = SpreadsheetApp.openById(ScriptApp.getScriptId());
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);

    var headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
    var nextRow = sheet.getLastRow() + 1;

    // Parse the data sent from the form
    var postData = JSON.parse(e.postData.contents);
    
    var newRow = [];
    
    // Map data to headers
    // Assumes headers are: Date Submitted, Name, Phone, Event Date, Message
    newRow.push(new Date()); // Date Submitted
    newRow.push(postData.name);
    newRow.push(postData.phone);
    newRow.push(postData.date);
    newRow.push(postData.message);

    sheet.getRange(nextRow, 1, 1, newRow.length).setValues([newRow]);

    return ContentService
      .createTextOutput(JSON.stringify({ "result": "success", "row": nextRow }))
      .setMimeType(ContentService.MimeType.JSON);
  }

  catch (e) {
    return ContentService
      .createTextOutput(JSON.stringify({ "result": "error", "error": e }))
      .setMimeType(ContentService.MimeType.JSON);
  }

  finally {
    lock.releaseLock();
  }
}
```

3. Note: If your sheet name is not "Sheet1", change `var SHEET_NAME = "Sheet1";` to valid name in the script.

## Step 3: Deploy as a Web App
1. Click the blue **Deploy** button > **New deployment**.
2. Click the gear icon next to "Select type" and select **Web app**.
3. Description: "Contact Form API".
4. **Execute as**: Me (your email).
5. **Who has access**: **Anyone** (This is crucial so your website visitors can submit the form without logging into Google).
6. Click **Deploy**.
7. Copy the **Web App URL** (it ends in `/exec`).

## Step 4: Connect it to your Website
1. Open `src/main.js` in your project.
2. Find the constant `GOOGLE_SCRIPT_URL`.
3. Paste your Web App URL there.

```javascript
// Example in src/main.js
const scriptURL = 'https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec'; 
```
