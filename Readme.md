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

## What's new in this version
- The site now opens on a home page with four programs, including the original text/file uploader.
- Text and Files are two separate pages with a tab switcher at the top.
- Saved texts are shown directly on the Text page — no need to dig through folders. Each entry has a **copy** and a **delete** button.
- Saved files are shown on the Files page with **download** and **delete** buttons.

## Where things are stored
```
uploads/
  ├── files/   → uploaded files
  └── texts/   → saved text entries (as .txt)
```
Deleting an entry from the website removes the actual file on disk too.

## Note
This server is only reachable on your local network (home Wi-Fi), not the public internet. Press `Ctrl+C` in the terminal to stop it.
