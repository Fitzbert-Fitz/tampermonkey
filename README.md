# Tampermonkey Scripts

A collection of [Tampermonkey](https://www.tampermonkey.net/) userscripts.

## Structure

Each script lives in its own folder:

```
.
├── README.md
└── <script-name>/
    ├── <script-name>.user.js   # the userscript
    └── README.md               # what it does, which sites it runs on, notes
```

- Use kebab-case for folder names (e.g. `github-dark-tweaks/`).
- Name the script file `<script-name>.user.js` — the `.user.js` suffix lets Tampermonkey offer to install it when the raw file is opened.

## Installing a script

1. Install the Tampermonkey browser extension.
2. Open the script's `.user.js` file on GitHub and click **Raw** — Tampermonkey will prompt to install it.
   Alternatively, create a new script in the Tampermonkey dashboard and paste the file's contents.

## Adding a new script

1. Create a folder `<script-name>/`.
2. Add `<script-name>.user.js` with a metadata block, for example:

   ```js
   // ==UserScript==
   // @name         Script Name
   // @namespace    https://github.com/<owner>/tampermonkey
   // @version      1.0.0
   // @description  Short description
   // @match        https://example.com/*
   // @grant        none
   // ==/UserScript==

   (function () {
     'use strict';
     // ...
   })();
   ```

3. Add a short `README.md` describing the script.
4. Bump `@version` whenever you change a script so Tampermonkey picks up updates.
