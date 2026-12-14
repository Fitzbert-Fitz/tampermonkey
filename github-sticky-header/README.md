# GitHub – Always-visible header

Keeps GitHub's main header, including the repository navigation (Code, Issues, Pull requests, …), fixed at the top of the screen while you scroll.

- **Runs on:** `https://github.com/*`
- **Grants:** `GM_addStyle`

## What it does

- **Pins the header.** Finds GitHub's top header (`header.GlobalNav`, `.AppHeader`, or the older `header.Header`) and fixes it to the top of the page.
- **Keeps the page from jumping.** Puts an invisible spacer where the header used to be, so content doesn't slide underneath it.
- **Follows the header's height.** A `ResizeObserver` keeps the spacer's height equal to the header's, for example when the header wraps or expands. The height is also stored in the CSS variable `--tm-github-header-height`.
- **Keeps anchor links visible.** Sets `scroll-padding-top` so jumping to a `#anchor` doesn't hide the target behind the header.
- **Pins the Actions run header too.** On GitHub Actions run summary pages, the page header sticks just below the pinned main header.
- **Handles in-app navigation.** GitHub often changes pages without a full reload. A `MutationObserver` (throttled to once per animation frame) re-attaches to the header whenever it is replaced.

## Installation

Open [`github-sticky-header.user.js`](./github-sticky-header.user.js) in raw view and Tampermonkey will offer to install it. See the [main README](../README.md) for details.
