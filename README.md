timeTracker
-----------------------

Time tracking app for the Mac, based on Electron 45, React 19, Sass and PouchDB 9, built with webpack 5.

Features:
- add or select a customer
- add or select a project for a selected customer
- press the time button to start and stop a time record
- edit time record if you need to correct it
- see overview of all time records for a customer / project
- export project's time records to a csv file
- select between german and english language
- select date and time format (dd.mm.yyyy hh:mm 24h, yyyy/dd/mm hh:mm 12h, yyyy-mm-dd hh:mm 24h)

Feel free to give feedback to the phrases as i am no native english speaker... feel free to give feedback anyways ;)

UPDATES 2026
- moved to Electron 45, webpack 5, Babel 8, React 19 and PouchDB 9
- runs natively on Apple Silicon and Intel Macs, macOS 13 or later
- window has no access to node anymore, csv export uses preload.js
- fix: closing the window changed the end time of a record which was already finished by leaving the time view
- fix: opening the edit view before the projects were loaded crashed the view
- clicking the dock icon reopens a closed window

UPDATES 2020
- fixed a bug that occured while filtering for a month in the overview page

UPDATES 2019
- moved to webpack 4
- remove callbacks with async-await
- add PropTypes
- localization (language and formats)

Install on a Mac
-----------------------
The app is not notarized by Apple, macOS blocks the first start after a download:
- move TimeTracker.app to the applications folder and try to open it
- open System Settings > Privacy & Security, scroll down and click "Open Anyway"

This is needed once per version. Existing time records are kept, they are stored in
*~/Library/Application Support/time-tracker*. Make a copy of this folder before updating from version 0.2.x,
the old app may not be able to read the data afterwards.

Development
-----------------------
Requires Node.js 24.11 or later.
- npm install to install all npm modules
- npm run web to test app in a webbrowser (electron main process functionality is not available)
- npm run electronDebug to open electron window with console output
- npm run electron to open electron window without console output
- npm run bin to create app for mac in bin/TimeTracker-darwin-universal (win and linux scripts are in place, but not tested)

TODOS:
- add linter
- add tests

A Mac-build can be downloaded from here: http://timetracker.wendenburg.de/download/TimeTracker.app.zip

Select a project
-----------------------
![projects](https://user-images.githubusercontent.com/15124946/59964336-b07c0580-94ff-11e9-9b18-94b63998613f.png)

Press the button
-----------------------
![button](https://user-images.githubusercontent.com/15124946/59964334-b07c0580-94ff-11e9-80d6-ca0d19aa6c65.png)

Keep overview
-----------------------
![overview](https://user-images.githubusercontent.com/15124946/59964335-b07c0580-94ff-11e9-934c-a26fadaf2d9c.png)
