KINDLING - local copy
=====================

To play: double-click "Play Kindling.cmd".

A small window opens and stays open while you play - that window IS the game
server, so leave it be. Your browser opens at http://localhost:8080
automatically. Closing the window (or pressing Ctrl+C in it) stops the server.

If port 8080 is already taken, the launcher quietly moves to 8081, 8090, 3000
or 5173 and opens whichever it got.


What this folder is
-------------------

A self-contained copy of the game: the compiled bundle plus a tiny web server.
Nothing is installed, nothing runs in the background afterwards, and no data
leaves the machine. Saves live in your browser's local storage for
localhost, so clearing site data for localhost wipes your progress.

The launcher uses Node.js if you have it, and falls back to a PowerShell
server built on what already ships with Windows if you don't.


Two things need the internet, and neither breaks the game
---------------------------------------------------------

The page pulls its fonts from Google Fonts and the "Created with Grok" pill
from grok.com. Offline, the game plays fine - the text just falls back to a
system font and the pill doesn't appear.


Playing changes made later
--------------------------

This folder is a snapshot of the compiled game, not the source. Editing files
in src/ won't change what this copy plays; it has to be rebuilt from the
project root (npm install, then npm run dev for a live-reloading version at
http://localhost:8080).
