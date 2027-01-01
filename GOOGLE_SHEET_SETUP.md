# Google Sheets Automatic Sync Setup

এই setup-এর মাধ্যমে playlist backup সরাসরি একটি Google Sheet-এর মধ্যে থাকবে। App-এর **Google Sync** settings-এ Web App URL যোগ করলে playlist পরিবর্তনের পর স্বয়ংক্রিয় backup হবে।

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
5. আগের deployment থাকলে **Deploy > Manage deployments** খুলে edit icon চাপুন, **Version** থেকে **New version** বেছে **Deploy** করুন। পুরোনো deployment URL-ই ব্যবহার করা যাবে।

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

এই URLটি app-এর **☁ Google Sync** settings-এ বসাতে হবে।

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

App JSONP `GET` request পাঠাবে (যাতে browser cross-origin response পড়তে পারে):

```text
https://script.google.com/macros/s/DEPLOYMENT_ID/exec
```

Apps Script `Playlist Backups` sheet-এর সর্বশেষ row থেকে latest backup return করবে। সাধারণ browser `GET`-এ আগের মতো JSON response-ই থাকবে।

### Save backup

App `text/plain` body-সহ `POST` পাঠাবে:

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

Browser request-এর উত্তর সরাসরি পড়তে পারে না, তাই app পরের JSONP `GET` দিয়ে backup সংরক্ষিত হয়েছে কি না যাচাই করে।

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

## App-এ sync চালু করা

1. App খুলে **☁ Google Sync** চাপুন।
2. Web App URL বসিয়ে **Connect** চাপুন। প্রথম connect-এ Sheet-এর backup থাকলে playlist-এ merge হবে; না থাকলে বর্তমান playlist প্রথম backup হবে.
3. পরবর্তী playlist edit/add/delete/import-এর পর app স্বয়ংক্রিয়ভাবে backup করে। **Save now** দিয়ে হাতে sync করা যায়; **Load & merge** দিয়ে Sheet-এর গান যোগ করা যায়।
4. URL ও last sync সময় ওই browser-এর local storage-এ থাকে। অন্য browser/device-এ URL আলাদা করে configure করুন।

## নিরাপত্তা

`Anyone` deployment-এ Web App URL জানা যে কেউ সর্বশেষ backup পড়তে বা নতুন backup row append করতে পারে. Sheet private থাকলেও endpoint-ээр latest backup public হতে পারে. কেবল এমন playlist metadata রাখুন যা endpoint URL জানা কারও কাছে প্রকাশ পেলে সমস্যা হবে না; endpoint URL source code বা public issue-তে রাখবেন না।
