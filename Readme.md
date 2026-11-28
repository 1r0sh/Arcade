# ScreenShots
<br><br>
<img width="1655" height="941" alt="MainPage" src="https://github.com/user-attachments/assets/4d27eb49-f5f0-4861-af12-d5db9ca8dbd1" />
<img width="1655" height="941" alt="Uploader" src="https://github.com/user-attachments/assets/a8fe1969-f646-4842-8682-2a482bd85772" />


# Run guide

## Requirement
Node.js must be installed. Check with:

```
node -v
```

If not installed, get it from https://nodejs.org (LTS version).

## Install (once)
Inside the project folder, run:

```
npm install
```

## Run
Every time you want to start the server:

```
npm start
```

or directly:

```
node server.js
```

The terminal will show two addresses:

- For the laptop itself: `http://127.0.0.1:5050`
- For your phone: something like `http://192.168.1.23:5050`

### If port 5050 is also taken
Pick a different port manually:

```
PORT=6000 npm start
```

(Windows CMD: `set PORT=6000 && npm start`)

## Connecting from your phone
1. Make sure the phone and laptop are on the **same Wi-Fi**.
2. Open the address with the laptop's IP in your phone's browser (e.g. `http://192.168.1.23:5050`).
3. The home page now shows four programs: **minesweeper**, **ghostkeys** (typing test), **2048**, and **uploader** (this text/file tool). Use the top tabs on the uploader pages to switch between **text** and **files**.


## Where things are stored
```
uploads/
  ├── files/   → uploaded files
  └── texts/   → saved text entries (as .txt)
```
Deleting an entry from the website removes the actual file on disk too.

