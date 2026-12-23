Home workout trainer, for Amma's Android phone
================================================

This folder is the whole app. It works offline once opened, and uses no AI at all.

Put it on her phone (one time, about 10 minutes)
1. On github.com, sign in and make a new public repository, for example "amma-workouts".
2. Open the repository, choose "Add file", then "Upload files", and drag in everything
   from this folder: index.html, manifest.webmanifest, sw.js, README.txt and the icons folder.
   Press "Commit changes".
3. Open Settings, then Pages. Under "Build and deployment", pick "Deploy from a branch",
   branch "main", folder "/ (root)", and Save. After a minute or two the page shows the
   address, like https://YOUR-NAME.github.io/amma-workouts/
4. On her phone, open that address in Chrome. Tap the three dots, then "Add to Home screen"
   (or "Install app"). The app gets its own icon and opens full screen.
5. Open it once while online. After that it works without internet.

Updating the app later, from your own phone (free, nothing to do on her phone)
1. Unzip the new Home Workout Trainer.zip on your phone (Files app).
2. In a browser, open github.com, sign in and open the same repository.
3. Tap "Add file", then "Upload files", pick the new index.html and sw.js (and anything else
   that changed), and tap "Commit changes". Uploading over the old files replaces them.
4. Within a minute or two GitHub Pages serves the new version.
5. The next time Amma opens the app with internet on, it loads the new version by itself and
   shows "The app was updated". Without internet she keeps using the last version until she is
   online again.
- Her history, notes, profile and her own exercises are stored on her phone, not in these
  files, so an update never erases them.
- All of this works on free accounts: a free GitHub account and GitHub Pages on a public
  repository. Public means anyone with the link could see the app's code, but none of her data
  is in it. Pages on a private repository needs a paid GitHub plan.
- Her history, notes and her own exercises stay on the phone. Before big changes, use
  Setup, then "Save backup file", to keep a copy.

Her own exercises
- Library, then "Add your own exercise". Pick the muscles, type of work, equipment, and write
  the set up and cues. "Moves like" picks the demo figure. Saved exercises can be edited or
  deleted from their page, and the planner uses them like the built-in ones.

Notes
- Everything is saved only on her phone, in the browser. Clearing Chrome's site data erases it,
  so keep a backup file now and then.
- The service worker file (sw.js) has a VERSION line. If you change any file yourself, change
  that line too, so the phone picks up the change.
