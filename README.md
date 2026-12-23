# Life Point Counter

A mobile life point counter for one or two players. No build step, dependencies, or backend. Settings and scores are stored in the browser on the device.

## Install on your phone

Open the app from an **HTTPS** address in your phone’s browser while online:

- **Android / Chrome:** Open the app’s **Settings → Install app** if shown, or open Chrome’s **⋮ → Install app** or **Add to Home screen** and follow the prompt.
- **iPhone / Safari:** Tap **Share → Add to Home Screen**, enable **Open as Web App** if offered, then tap **Add**.

Launch it from the home-screen icon. After the first successful online load, it also works offline. Updates are checked when you open the app or return to it while online; you do not need to reinstall. If you installed an older version, your browser may need another online launch to pick up automatic updates for the first time. No server connection is needed to count points or save scores.

## Run locally or host

Run `python3 -m http.server 8080` in this directory and open `http://localhost:8080/` on the same device. Localhost is allowed for PWA testing. Opening `index.html` as a file or using a plain HTTP address on your Wi-Fi network does not enable PWA installation.

For GitHub Pages, publish the root of the `main` branch. The app also works under a project subpath such as `/lp-counter/`. When changing files in the app shell, bump the cache version in `sw.js` so installed copies receive the update when next online.
