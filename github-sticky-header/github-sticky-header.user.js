// ==UserScript==
// @name         GitHub - Always-visible header
// @namespace    local.github.sticky-header
// @version      1.0.0
// @description  Keep GitHub's main header and repository navigation visible.
// @match        https://github.com/*
// @grant        GM_addStyle
// @run-at       document-idle
// ==/UserScript==

(() => {
    'use strict';

    GM_addStyle(`
        [data-tm-pinned-header] {
            position: fixed !important;
            top: 0 !important;
            left: 0 !important;
            right: 0 !important;
            width: 100% !important;
            z-index: 100 !important;
            transform: none !important;
            translate: none !important;
        }

        html {
            scroll-padding-top: calc(
                var(--tm-github-header-height, 0px) + 16px
            ) !important;
        }
        run-summary .PageLayout-header:has(page-header.PageHeader) {
    position: sticky !important;
    top: var(--tm-github-header-height, 0px) !important;
    z-index: 99 !important;
    align-self: start;
    background: var(
        --bgColor-default,
        var(--color-canvas-default, #fff)
    );
}
    `);

    const spacer = document.createElement('div');
    spacer.setAttribute('aria-hidden', 'true');
    spacer.style.cssText = 'flex-shrink: 0; pointer-events: none;';

    let header = null;

    function updateHeight() {
        const height = header
            ? Math.ceil(header.getBoundingClientRect().height)
            : 0;

        spacer.style.height = `${height}px`;
        document.documentElement.style.setProperty(
            '--tm-github-header-height',
            `${height}px`
        );
    }

    const resizeObserver = new ResizeObserver(updateHeight);

    function attach() {
        // AppHeader is GitHub's current layout; Header covers older pages.
        const next = document.querySelector(
    'header.GlobalNav, .AppHeader, header.Header'
);

        if (next === header) return;

        if (header) {
            resizeObserver.unobserve(header);
            header.removeAttribute('data-tm-pinned-header');
        }

        spacer.remove();
        header = next;

        if (header) {
            header.before(spacer);
            header.setAttribute('data-tm-pinned-header', '');
            resizeObserver.observe(header);
        }

        updateHeight();
    }

    // GitHub often navigates without a full page reload.
    let pending = false;
    new MutationObserver(() => {
        if (pending) return;
        pending = true;

        requestAnimationFrame(() => {
            pending = false;
            attach();
        });
    }).observe(document.body, {
        childList: true,
        subtree: true
    });

    attach();
})();