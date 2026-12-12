// ==UserScript==
// @name         新标签中打开
// @description  点击页面中的外部链接后，在新标签中打开
// @namespace    https://www.tampermonkey.net/
// @version      1.0
// @author       DeepSeek
// @match        *://*/*
// @grant        GM.getValue
// @grant        GM.setValue
// @grant        GM.setClipboard
// @grant        GM.registerMenuCommand
// @run-at       document-start
// @license      MIT
// ==/UserScript==

(function() {
    'use strict';

    if (window.top !== window.self) return;

    const config = {
        currenthost: window.location.hostname
    };

    const coretab = {
        handleclick(e) {
            try {
                if (!e.isTrusted) return;

                const a = e.target.closest('a');

                if (!a || !a.href) return;
                if (!a.protocol.startsWith('http')) return;
                if (a.hostname === config.currenthost) return;

                e.preventDefault();
                e.stopImmediatePropagation();
                GM.openInTab(a.href, { active: true });
            } catch {}
        }
    };

    const tab = {
        init() {
            document.addEventListener('click', coretab.handleclick, true);
        }
    };

    tab.init();

})();
