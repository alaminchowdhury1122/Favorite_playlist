# Google Sheets Automatic Sync Setup

এই setup-এর মাধ্যমে playlist backup সরাসরি একটি Google Sheet-এর মধ্যে থাকবে। এই প্রথম ধাপে শুধু Google Apps Script deployment তৈরি করা হচ্ছে। পরে app-এর sync UI এবং Web App URL যুক্ত করা হবে।

## 1. Google Sheet তৈরি করুন

1. Google Drive খুলুন।
2. একটি নতুন Google Sheet তৈরি করুন।
3. Sheet-এর নাম দিতে পারেন `Favourite Playlist Backups`।
4. Sheet খালি রেখে দিন। Apps Script প্রথম sync-এর সময় `Playlist Backups` tab এবং header তৈরি করবে।

## 2. Apps Script খুলুন

1. Sheet-এর উপরের menu থেকে **Extensions > Apps Script** খুলুন।
2. ডিফল্ট `Code.gs` ফাইলের contents খুলে দিন।
3. এই repository-এর `apps_script/Code.gs` ফাইলের সম্পূর্ণ contents পেস্ট করুন।
4. **Save** করুন।

## 3. Web App হিসেবে deploy করুন

1. Apps Script editor-এর উপরের **Deploy** বাটনে ক্লিক করুন।
2. **New deployment** বাছাই করুন।
3. **Select type** থেকে **Web app** বাছাই করুন।
4. Settings:
   - **Description:** `Favourite Playlist Backup`
   - **Execute as:** `Me`
   - **Who has access:** `Anyone`
5. **Deploy** করুন।
6. Google authorization approve করুন।
7. Deployment শেষে যে **Web app URL** পাওয়া যাবে সেটি সংরক্ষণ করুন।

## 4. URL কিভাবে দেখতে/পেতে

URL সাধারণত এভাবে শুরু হয়:

```text
https://script.google.com/macros/s/DEPLOYMENT_ID/exec
```

এই URLটি পরে app-এর sync settings-এ বসানো হবে।

## 5. নিরাপত্তা সতর্কতা

- এই Apps Script endpoint কেবল **আপনার playlist URL ও metadata** নিয়ে Sheet-এ save করবে।
- Song files বা uploaded audio Sheet-এ save হবে না; শুধু title, URL এবং backup metadata থাকবে।
- Initial setup সহজ রাখার জন্য endpointটি `Anyone` হিসেবে deploy করা হয়েছে।
- URL বা deployed script অন্যদের সাথে শেয়ার করবেন না।
- Private/important URL backup করলে Sheet-এর sharing সেটিংও verify করুন।
- Sheet-এর sharing সাধারণত `Private` রাখা উচিত।
- Apps Script deployment change করলে পুরোনো URL নতুন deployment-এর নতুন URL দিয়ে replace করতে হবে।

## API behavior

### Read latest backup

Browser `GET` request পাঠাবে:

```text
https://script.google.com/macros/s/DEPLOYMENT_ID/exec
```

Apps Script `Playlist Backups` sheet-এর সর্বশেষ row থেকে latest backup return করবে।

### Save backup

Browser JSON `POST` request পাঠাবে:

```json
{
  "action": "save",
  "backup": {
    "version": 1,
    "app": "Favourite Playlist",
    "exportedAt": "2026-12-31T00:00:00.000Z",
    "songs": []
  }
}
```

Apps Script Sheet-এর শেষে একটি নতুন backup row append করবে।

## Sheet structure

`Playlist Backups` tab-এর columns:

| Column | Purpose |
|---|---|
| Updated At | Backup-এর save সময় |
| App | Application name |
| Version | Backup format version |
| Song Count | Backup-এ song সংখ্যা |
| Playlist JSON | Complete backup JSON |

## Test deployment

Deployment শেষ হলে browser-এ Web app URL খুলে দেখতে হবে:

```json
{
  "ok": true,
  "backup": null
}
```

যদি Sheet তৈরি না হয়, Apps Script প্রথম read-এর সময় `Playlist Backups` tab এবং header তৈরি করবে।

## পরবর্তী implementation

URL পাওয়া গেলে app-এ যোগ হবে:

- Google Sync settings
- Save to Google Sheet
- Load from Google Sheet
- Merge restore
- Last synced timestamp
- Connection error handling
