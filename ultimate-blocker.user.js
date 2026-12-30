// ==UserScript==
// @name         Ultimate Personal Blocker
// @namespace    https://github.com/Abealkindy/custom-ad-block-lists
// @version      1.4.0
// @description  Blocks ads, promotion pop-ups and endless reels on X, Facebook, Instagram, Reddit, WhatsApp Web, YouTube, sports streaming and comic sites
// @homepageURL  https://github.com/Abealkindy/custom-ad-block-lists
// @updateURL    https://raw.githubusercontent.com/Abealkindy/custom-ad-block-lists/main/ultimate-blocker.user.js
// @downloadURL  https://raw.githubusercontent.com/Abealkindy/custom-ad-block-lists/main/ultimate-blocker.user.js
// @match        *://x.com/*
// @match        *://*.x.com/*
// @match        *://*.facebook.com/*
// @match        *://*.instagram.com/*
// @match        *://*.reddit.com/*
// @match        *://*.youtube.com/*
// @match        *://web.whatsapp.com/*
// @match        *://*.shop/*
// @match        *://*.xyz/*
// @match        *://*.cfd/*
// @match        *://*.ru/*
// @match        *://*.ikiru.wtf/*
// @match        *://*.mangabats.com/*
// @match        *://*.manhwahentai.me/*
// @match        *://*.asurascans.com/*
// @match        *://*.genztoons.org/*
// @include      /^https?:\/\/([^\/]+\.)?(808fubo|tigoals|rbtvplus|jalahs|jllive|idlixku|mgkomik|asuracomic|asura|genztoons|ikiru)[a-z0-9-]*\.[a-z.]+(:\d+)?\//
// @run-at       document-start
// @inject-into  auto
// @grant        none
// ==/UserScript==

(function () {
  'use strict';

  // ---------------------------------------------------------------- settings
  // Change true to false to switch a feature off.
  const CONFIG = {
    hideElements: true,        // hide ads and annoyances on the page
    removeAdsFromData: true,   // remove ads before the site draws them (X, Facebook, Instagram)
    closeXPromos: true,        // close X Premium / SuperGrok pop-ups (also blocks subscribing)
    sportsOnly: true,          // X Explore opens on Sports, other tabs are hidden
    hideDiscoverMore: true,    // X: no "Discover more" posts under a post, no follow suggestions
    hideAiMedia: true,         // remove posts whose photo or video is labelled as AI-made (X, Instagram)
    noShorts: true,            // open YouTube Shorts in the normal player, leave the Reels tabs
    lockReels: true,           // no scrolling from one reel to the next (Facebook, Instagram, X video viewer)
    loopReels: true,           // repeat the current reel instead of moving on
    blockStreamPopups: true,   // stop streaming sites from opening new windows
  };

  const host = location.hostname;
  const isHost = (d) => host === d || host.endsWith('.' + d);
  const ON = {
    x: isHost('x.com'),
    fb: isHost('facebook.com'),
    ig: isHost('instagram.com'),
    reddit: isHost('reddit.com'),
    yt: isHost('youtube.com'),
    stream: /(^|\.)(808fubo|tigoals|rbtvplus|jalahs|jllive)[a-z0-9-]*\./.test(host),
  };

  // ---------------------------------------------------------------- rules
  // Converted from ultimate-blocklist.txt. Each group: [sites, css rules, text rules].
  // Sites: 'x.com' covers subdomains, 'shop' covers every .shop address,
  // and '~name' covers any address starting with that name (808fubo30, 808fubo31, ...).
  // Text rule: [selector, text or /pattern/, ancestor to hide (optional)].
  const RULES = [
    [['*'], [
      'html:has(> head > link[href$="/manifest-3rd.json"]) .gg-tb',
      'html:has(> head > link[href$="/manifest-3rd.json"]) .gg-tb-pc',
      'html:has(> head > link[href$="/manifest-3rd.json"]) .gg-tb-mobile',
      'html:has(> head > link[href$="/manifest-3rd.json"]) .gg-list',
      'html:has(> head > link[href$="/manifest-3rd.json"]) .odds',
      'html:has(> head > link[href$="/manifest-3rd.json"]) .detail-left-odds',
      'html:has(> head > link[href$="/manifest-3rd.json"]) .single-w4',
      'html:has(> head > link[href$="/manifest-3rd.json"]) [href^="/campaign.html"]',
      'html:has(> head > link[href$="/manifest-3rd.json"]) [href="/contact.html"]',
      'html:has(> head > link[href$="/manifest-3rd.json"]) .vjs-poster',
      'html:has(> head > link[href*="/img/rb/site.webmanifest"]) .swZE09',
      'html:has(> head > link[href*="/img/rb/site.webmanifest"]) .YrQg2U',
      'html:has(> head > link[href*="/img/rb/site.webmanifest"]) .flss.MLgvpn',
      'html:has(> head > link[href*="/img/rb/site.webmanifest"]) .fr-links',
      'html:has(> head > link[href*="/img/rb/site.webmanifest"]) a[class="item"]',
      'html:has(> head > link[href*="/img/rb/site.webmanifest"]) a[class="tab-sports-more-item"]',
      '.czlll-rlselse',
    ], [
    ]],
    [['shop'], [
      '.czlll-rlselse',
      '[data-v-782d08fc]',
      '[data-v-65c1f74c]',
      '[data-v-ee857c74]',
    ], [
      ['.van-tab', 'Taruhan'],
    ]],
    [['xyz'], [
      '.czlll-rlselse',
      '[data-v-65c1f74c]',
      '[data-v-6d90cc90]',
    ], [
    ]],
    [['cfd'], [
      '.czlll-rlselse',
    ], [
      ['.van-tab', 'Taruhan'],
    ]],
    [['ru'], [
      '[data-v-6e6b9f26]',
      '[data-v-2310dad8]',
      '[data-v-3aa8e714]',
    ], [
    ]],
    [['~808fubo', '~tigoals', '~jalahs', '~jllive'], [
      '.vjs-poster',
    ], [
    ]],
    [['~rbtvplus'], [
      '.czlll-rlselse',
      '.swZE09',
      '.YrQg2U',
      '.flss.MLgvpn',
      '.fr-links',
      'a[class="item"]',
      'a[class="tab-sports-more-item"]',
    ], [
    ]],
    [['~808fubo', '~tigoals'], [
      '[data-v-0b9273f2]',
      '[data-v-b8137b42]',
      '[data-v-282c7241]',
      '[data-v-c77375b8]',
      '[data-v-4cbb90e7]',
      '[data-v-48ba20b8]',
      '[data-v-580f2968]',
      '[data-v-a76f5102]',
      '.single-w4',
      '[href="/campaign.html?from=nav"]',
      '[href="/contact.html"]',
      '.odds',
      '.detail-left-odds',
      '[class="hdn-box"]',
    ], [
      ['.gg-tb', 'Top Bookmakers'],
      ['.gg-tb', 'perjudian'],
      ['button[class="tab-item"]', 'Odds'],
      ['button[class="tab-item"]', 'Tips'],
      ['.search-button', 'Odds'],
    ]],
    [['~jalahs'], [
      '.hongbao1e',
      '.el-dialog',
      '.upadn',
      '.live-funst',
      '[id="playerTabs"]',
      '.van-overlay',
      '.maskClass',
      '.noticebar',
      '.kpgg-box',
      '.el-overlay',
      '.videcons-danmaku',
      '.rightListBox',
      '.adver',
    ], [
    ]],
    [['~jllive'], [
      '.cover',
    ], [
    ]],
    [['~idlixku'], [
      '.min-w-0',
    ], [
    ]],
    [['x.com'], [
      '[data-base-ui-portal]:has([data-slot="xds-modal-surface"].x-commerce)',
      '[data-base-ui-portal]:has([data-slot="xds-modal-surface"] .x-commerce)',
      '[data-slot="xds-modal-surface"].x-commerce',
      '[data-slot="xds-modal-surface"]:has(.x-commerce)',
      'div:has(> [data-slot="xds-modal-backdrop"]):has(~ div .x-commerce)',
      '[data-base-ui-portal]:has([data-slot="xds-modal-surface"] a[href*="/i/premium_sign_up"]):not(:has([contenteditable], textarea, input))',
      'html[data-base-ui-scroll-locked]:has([data-slot="xds-modal-surface"].x-commerce, [data-slot="xds-modal-surface"] .x-commerce) {overflow: auto !important;}',
      'html[data-base-ui-scroll-locked]:has([data-slot="xds-modal-surface"].x-commerce, [data-slot="xds-modal-surface"] .x-commerce) body {overflow: visible !important; height: auto !important; width: auto !important;}',
      'li:has(> a[href^="/i/trending/"])',
      'aside[aria-label="Who to follow"]',
      'main ~ aside:not(:has(input))',
      'main ~ aside :has(input) ~ :has(h2, h3, [role="heading"], a[href^="/i/trending/"], a[href*="/i/connect_people"], a[href*="/tos"]):not([role="listbox"]):not(:has([role="listbox"]))',
      'a[href^="/i/trending/"]',
      '[data-slot="xds-dock-window"]:has([data-slot="xds-dock-launcher"][aria-label*="Grok"])',
      '[data-slot="xds-dock-launcher"][aria-label*="Grok"]',
      '[data-slot="xds-dock-panel"][aria-label="Grok"]',
      'button[aria-label*="Grok"]:not([aria-label*="Prevent"]):not([aria-label*="Block"])',
      'button:has(svg[data-icon^="icon-logo-grok"]):not([aria-label*="Prevent"]):not([aria-label*="Block"])',
      'button:has(svg[data-icon^="icon-grok-"]):not([aria-label*="Prevent"]):not([aria-label*="Block"])',
      'a:has(svg[data-icon^="icon-logo-grok"]):not([aria-label*="Prevent"]):not([aria-label*="Block"])',
      'a:has(svg[data-icon^="icon-grok-"]):not([aria-label*="Prevent"]):not([aria-label*="Block"])',
      '[role="menuitem"]:has(svg[data-icon^="icon-logo-grok"]):not([aria-label*="Prevent"]):not([aria-label*="Block"])',
      '[role="menuitem"]:has(svg[data-icon^="icon-grok-"]):not([aria-label*="Prevent"]):not([aria-label*="Block"])',
      'main li[data-index]:has(article a[href$="/grok" i])',
      'main li[data-key]:has(article a[href$="/grok" i])',
      'a[href*="//grok.com"]',
      'main a[href*="/explore/tabs/"]:not([href*="/explore/tabs/sports"])',
      'main a[role="tab"][href="/explore"]',
      'div[data-testid=cellInnerDiv]:has(h2)',
      'div[data-testid=cellInnerDiv]:has(div[data-testid="trend"])',
      'div[data-testid=cellInnerDiv]:has(div[data-testid="listCell"])',
      '[aria-label$="’s posts"] div[data-testid=cellInnerDiv]:has(button[data-testid="UserCell"])',
      '[aria-label$="’s posts"] div[data-testid=cellInnerDiv]:has(a[href^="/i/connect_people"])',
      '[aria-label="Timeline: Explore"] div[data-testid=cellInnerDiv]:has(button[data-testid="UserCell"])',
      '[aria-label="Timeline: Explore"] div[data-testid=cellInnerDiv]:has(a[href^="/i/connect_people"])',
      '[aria-label="Timeline: Your Home Timeline"] div[data-testid=cellInnerDiv]:has(button[data-testid="UserCell"])',
      '[aria-label="Timeline: Your Home Timeline"] div[data-testid=cellInnerDiv]:has(a[href^="/i/connect_people"])',
      '[aria-label="Home Timeline"] div[data-testid=cellInnerDiv]:has(button[data-testid="UserCell"])',
      '[aria-label="Home Timeline"] div[data-testid=cellInnerDiv]:has(a[href^="/i/connect_people"])',
      '[aria-label="Home Timeline"] div[data-testid=cellInnerDiv]:has(a[href^="/explore"])',
      '[aria-label="Timeline: Your Home Timeline"] div[data-testid=cellInnerDiv]:has(a[href^="/explore"])',
      '[aria-label$="Timeline: Conversation"] div[data-testid=cellInnerDiv]:has(h2) ~ div',
      '[href*="/i/grok"]',
      '[href*="/i/premium_sign_up"]',
      '[aria-label*="Grok actions"]',
      '[aria-label*="Profile Summary"]',
      '.css-g5y9jx.r-1777fci.r-1wzrnnt',
      '.css-175oi2r.r-1777fci.r-1wzrnnt',
      '[data-testid*="grokImgGen"]',
      '.css-g5y9jx.r-rki7wi.r-1ba6zt5.r-u8s1d',
      '.css-175oi2r.r-rki7wi.r-1ba6zt5.r-u8s1d',
      '[data-testid*="GrokDrawer"]',
      '.css-g5y9jx.r-1s2bzr4.r-dnmrzs.r-bnwqim',
      '.css-g5y9jx.r-kemksi.r-1kqtdi0.r-1867qdf.r-1phboty.r-rs99b7.r-1ifxtd0.r-1udh08x',
      '.css-g5y9jx.r-1habvwh.r-kemksi.r-1kqtdi0.r-1q9bdsx.r-rs99b7.r-1ssbvtb.r-1mmae3n.r-3pj75a',
      '.css-g5y9jx.r-1awozwy.r-g2wdr4.r-1kqtdi0.r-1867qdf.r-rs99b7.r-18u37iz.r-1wtj0ep.r-knv0ih.r-1mmae3n.r-3o4zer.r-1loqt21.r-1ny4l3l',
      '.css-175oi2r.r-1s2bzr4.r-dnmrzs.r-bnwqim',
      '.css-175oi2r.r-kemksi.r-1kqtdi0.r-1867qdf.r-1phboty.r-rs99b7.r-1ifxtd0.r-1udh08x',
      '.css-175oi2r.r-1habvwh.r-kemksi.r-1kqtdi0.r-1q9bdsx.r-rs99b7.r-1ssbvtb.r-1mmae3n.r-3pj75a',
      '.css-175oi2r.r-1awozwy.r-g2wdr4.r-1kqtdi0.r-1867qdf.r-rs99b7.r-18u37iz.r-1wtj0ep.r-knv0ih.r-1mmae3n.r-3o4zer.r-1loqt21.r-1ny4l3l',
      'main li[data-index]:has(a[href*="/i/connect_people"])',
      'main li[data-key]:has(a[href*="/i/connect_people"])',
      '[aria-label="Open Grok Bot"]',
      '[aria-label="Grok Bot"]',
      'main li[data-index]:has(article a[href*="grok.com/imagine"])',
    ], [
      ['button', /\b(with|Ask) Grok\b/],
      ['main article', /@grok\b/i],
      ['div[data-testid=cellInnerDiv]', 'Made with'],
      ['main article span', /^(Made with AI|Dibuat dengan AI)$/, 'article'],
    ]],
    [['facebook.com'], [
      'div[class="x1lliihq"]:has(div[data-ad-rendering-role="cta-"])',
      'div[class="x1lliihq"]:has(a[href^="https://l.facebook.com"])',
      'div[class="x1lliihq"]:has(a[href^="/ads/about/"])',
      'div[data-dcm-id="1"]:has(div[data-tracking-image-id])',
      '[aria-label^="reels"]',
      '[aria-label^="Reels"]',
      'div[class="x6s0dn4 x78zum5 x1s65kcs x1n2onr6"]:has(a[href^="/reel/"])',
      'div[data-dcm-id="1"]:has(h2)',
      '[aria-label^="Open app"]',
      '[role="feed"] a[href*="/reel/"] {pointer-events: none !important;}',
      'div[class="x1lliihq"] a[href*="/reel/"] {pointer-events: none !important;}',
      '[role="feed"] a[href*="/reel/"] [role="button"] {pointer-events: auto !important;}',
      'div[class="x1lliihq"] a[href*="/reel/"] [role="button"] {pointer-events: auto !important;}',
      '.vscroller-snap .vertically-snappable ~ .vertically-snappable',
      '.vscroller-snap-start.force-reset-scroll-height > .m:not(.not-snappable) ~ .m:not(.not-snappable)',
      '[aria-label="Next Card" i]',
      '[aria-label="Previous Card" i]',
      '.x168l2et {overflow: hidden !important;}',
      'a[href^="/reel/?s="]',
      'div[aria-posinset]:has([aria-label="Suggested pages"]) {height: 0 !important; overflow: hidden !important;}',
      'div[aria-posinset]:has([href="/groups/discover/"]) {height: 0 !important; overflow: hidden !important;}',
      'article[data-ft*="originated_from_recommendation"]',
      'div[aria-posinset]:has([aria-label="Reels"]) {height: 0 !important; overflow: hidden !important;}',
      'a[href*="sk=reels_tab"]',
      'a[role="tab"][href*="/reels"]',
    ], [
      ['div[class="x1lliihq"]', 'Commission eligible'],
      ['.m.vscroller.vscroller-snap.vscroller-snap-start.force-reset-scroll-height div[class="m bg-s8 vertically-snappable displayed"]', 'Sponsored'],
      ['div[data-tracking-duration-id] .native-text > span', /^(Sponsored|Bersponsor|Ad|Iklan)\b/, 'div[data-tracking-duration-id]'],
      ['.vertically-snappable span[class="f19"]', /^ads?\b/i, '.vertically-snappable'],
      ['div[class="x1n2onr6 x1uc6qws xyen2ro"]', 'Sponsored'],
      ['div[class="x1lliihq"]', 'Reels'],
      ['li[class="html-li xdj266r x14z9mp xat24cr x1lziwak xexx8yu xyri2b x18d9i69 x1c1uobl"]', 'Reels'],
      ['div[class="x1lliihq"]', 'AI content'],
      ['div[class="x1lliihq"]', 'Your group suggestions'],
      ['div[class="x1lliihq"]', 'Suggested for you'],
      ['div[class="x1lliihq"]', 'People you may know'],
      ['div[data-dcm-id="1"]', 'AI content'],
      ['div[class="m fixed-container bottom"]', 'Open app'],
      ['div[data-tracking-duration-id] .native-text > span', /^(Suggested for you|Suggested post|Disarankan untuk Anda|People you may know|Orang yang mungkin Anda kenal)/, 'div[data-tracking-duration-id]'],
      ['div[aria-posinset] span', /^(AI info|Info AI)$/, 'div[aria-posinset]'],
    ]],
    [['instagram.com'], [
      'article:has(a[href^="https://www.facebook.com/ads/"]) {height: 0 !important; overflow: hidden !important;}',
      '[data-slot-key] ~ [data-slot-key]',
      'div:has(> [data-slot-key]) ~ div:has(> [data-slot-key])',
      '.x168l2et:has([data-slot-key]) {overflow: hidden !important;}',
      '.x168l2et > div:has(video) ~ div:has(video)',
      '.x168l2et > div > div:has(video) ~ div:has(video)',
      '.x168l2et:has(video) {overflow: hidden !important;}',
      'a[href="/reels/"]',
      'div[class]:has(> div[class]:first-child > a[href="/explore/people/"])',
      'main a[href$="/reels/"]',
      'main a[href*="/reel/"]:has(img):not(article a)',
    ], [
      ['article span', /^(Sponsored|Bersponsor|Ad|Iklan)$/, 'article'],
      ['article span', /^(Suggested for you|Disarankan untuk Anda)$/, 'article'],
      ['article span', /^(AI info|Info AI)$/, 'article'],
    ]],
    [['reddit.com'], [
      'article:has(> shreddit-ad-post)',
      'shreddit-ad-post',
      'shreddit-comments-page-ad',
      'shreddit-comment-tree-ad',
      "[data-faceplate-tracking-context*='\"promoted\":true']",
      'article:has(a[href^="https://alb.reddit.com/"])',
      '.promotedlink:not([style^="height: 1px;"])',
      'div[data-before-content="advertisement"]',
      'div[id^="sidebar-btf"]',
      '.native-ad-container',
      '#ad_main_top',
      'xpromo-app-selector',
      'xpromo-top-button',
      'bottom-bar[app-link-params]',
      '[bundlename="bottom_bar_xpromo"]',
      'shreddit-async-loader[bundlename="app_selector"]',
      '[class^="configured-xpromo-bottom-sheet"]',
      '#xpromo-bottom-sheet',
      '.XPromoBlockingModal',
      '.XPromoBottomBar',
      '.XPromoInFeed',
      '.XPromoPill',
      '.XPromoPopup',
      'body[style*="overflow"] {overflow: auto !important;}',
      '#answers-nav-button',
      'a[href^="/answers"]',
      '[id^="answers-suggested-queries"]',
      '.search-answers-preview-section',
      'main > div:has(conversation-snapshot-text-clamp)',
      '#search-dropdown-results-container > div:has(svg[icon-name="trend"])',
    ], [
      ['article [slot="credit-bar"] span', /^\s*(Suggested for you|Because you|Similar to r\/|Popular (near|on) )/, 'article'],
    ]],
    [['web.whatsapp.com'], [
      'div:has(> button[data-navbar-item][aria-label="Status"])',
      'svg:has(> g[data-testid="status-ring-broken"])',
      'div:has(> button[data-navbar-item][aria-label="Meta AI"])',
      'div:has(> button[data-navbar-item][aria-label="Muse"])',
      'button[aria-label="Meta AI"]',
      'button[aria-label="Ask Meta AI"]',
    ], [
      ['button[data-navbar-item] svg > title', /^wds-ic-status/, 'button'],
      ['button svg > title', /^wds-ic-(ai(-filled|-chat)?|logo-meta-ai(-color)?|logo-hatch-filled)$/, 'button'],
    ]],
    [['facebook.com', 'instagram.com'], [
      'a[href*="//www.meta.ai"]',
      'a[href^="https://meta.ai"]',
      '[role="button"][aria-label="Meta AI"]',
      'a[aria-label="Meta AI"]',
      'button[aria-label="Meta AI"]',
      '[aria-label="Ask Meta AI"]:not(input):not(textarea):not([contenteditable])',
    ], [
    ]],
    [['youtube.com'], [
      '#secondary #related',
      '#below > #related',
      '.ytp-endscreen-content',
      '.ytp-ce-element',
      '.ytp-fullscreen-grid-main-content',
      '.ytp-suggested-action-badge-expanded',
      '#dismissible:has(> div > div > h2[aria-label="Recommendations not quite right?"])',
      'ytd-talk-to-recs-flow-renderer',
      '.YtdTalkToRecsFlowRendererHost',
      '.related-items-container',
      '[section-identifier="related-items"]',
      '[aria-label="Ask YouTube"]',
      'yt-video-description-youchat-section-view-model',
      'ytd-engagement-panel-section-list-renderer[target-id="PAyouchat"]',
      'ytd-watch-metadata yt-button-view-model:has(button[aria-label="Ask"])',
      'ytd-reel-shelf-renderer',
      'ytd-rich-shelf-renderer[is-shorts]',
      'ytd-rich-section-renderer:has(a[href^="/shorts/"])',
      'grid-shelf-view-model:has(a[href^="/shorts/"])',
      'ytd-guide-entry-renderer:has(a[title="Shorts"])',
      'ytd-mini-guide-entry-renderer:has(a[title="Shorts"])',
      'ytd-mini-guide-entry-renderer[aria-label="Shorts"]',
      '[tab-title="Shorts"]',
      'ytd-video-renderer:has(a[href^="/shorts/"])',
      'ytd-rich-item-renderer:has(a[href^="/shorts/"])',
      'ytd-grid-video-renderer:has(a[href^="/shorts/"])',
      'ytd-compact-video-renderer:has(a[href^="/shorts/"])',
      'yt-lockup-view-model:has(a[href^="/shorts/"])',
      'ytm-video-with-context-renderer:has(a[href^="/shorts/"])',
      'ytm-rich-item-renderer:has(a[href^="/shorts/"])',
      'ytm-rich-section-renderer:has(a[href^="/shorts/"])',
      'ytm-reel-shelf-renderer',
      'ytm-shorts-lockup-view-model',
      'ytm-pivot-bar-item-renderer:has(> .pivot-shorts)',
      '[has-expansion-button]',
      'ytm-horizontal-card-list-renderer',
      '.ytdChipsShelfWithVideoShelfRendererHost',
      '.ytd-watch-next-secondary-results-renderer',
      'ytm-rich-item-renderer:has(> ad-slot-renderer)',
      'lazy-list > ad-slot-renderer',
      'ytm-companion-slot:has(> ytm-companion-ad-renderer)',
      'ytm-mealbar.mealbar-promo-renderer',
    ], [
      ['ytd-expandable-metadata-renderer', /^\s*(AI )?Summary/],
    ]],
    [['~mgkomik'], [
      '#trendingBox',
      '[src*="/content"]',
      '[rel*="nofollow"]',
      'div[id*="ads"]',
    ], [
    ]],
    [['~genztoons'], [
      'section:has(#trending-today)',
    ], [
    ]],
    [['asurascans.com'], [
      '[id="home-main"] > div:has(.embla-trending)',
    ], [
    ]],
    [['ikiru.wtf'], [
      '.blox.mlb.kln',
      '.max-w-7xl.w-full.mx-auto',
    ], [
    ]],
    [['mangabats.com'], [
      '.ads-contain-v2',
      '.fly-ads-chapter-page',
    ], [
    ]],
    [['manhwahentai.me'], [
      '#opt_playVideo',
    ], [
    ]],
    [['asurascans.com', '~asuracomic', '~asura'], [
      'astro-island[component-url*="Banner"]',
      '[href*="/subscription"]',
    ], [
    ]],
    [['genztoons.org'], [
      '[id="popup_banner"]',
    ], [
    ]],
  ];

  function siteMatches(site) {
    if (site === '*') return true;
    if (site[0] === '~') return new RegExp('(^|\\.)' + site.slice(1) + '[a-z0-9-]*\\.').test(host);
    return isHost(site);
  }
  const active = RULES.filter(([sites]) => sites.some(siteMatches));
  const cssRules = active.flatMap(([, css]) => css);
  const textRules = active.flatMap(([, , text]) => text);

  // ---------------------------------------------------------------- hiding with CSS
  const HIDDEN = 'data-upb-hidden';
  const css = ['[' + HIDDEN + '],[data-upb-rest]{display:none!important}'].concat(
    cssRules.map((r) => (r.endsWith('}') ? r : r + '{display:none!important}'))
  );
  let sheet = null;
  let styleTag = null;

  function applyStyles() {
    if (!CONFIG.hideElements) return;
    try {
      if (!sheet) {
        const s = new CSSStyleSheet();
        // One at a time, so a selector the browser rejects cannot break the others.
        for (const r of css) { try { s.insertRule(r, s.cssRules.length); } catch (e) { /* skip */ } }
        sheet = s;
      }
      if (!document.adoptedStyleSheets.includes(sheet)) {
        document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet];
      }
    } catch (e) {
      const parent = document.head || document.documentElement;
      if (!parent || (styleTag && styleTag.isConnected)) return;
      styleTag = document.createElement('style');
      styleTag.textContent = css.join('\n');
      parent.appendChild(styleTag);
    }
  }

  // ---------------------------------------------------------------- hiding by text
  function applyTextRules() {
    if (!CONFIG.hideElements || !textRules.length) return;
    const found = new Set();
    for (const [selector, text, ancestor] of textRules) {
      for (const el of document.querySelectorAll(selector)) {
        const content = el.textContent;
        if (!(text instanceof RegExp ? text.test(content) : content.includes(text))) continue;
        const target = ancestor ? el.closest(ancestor) : el;
        if (target) found.add(target);
      }
    }
    // Sites reuse elements while scrolling, so show them again once the text is gone.
    for (const el of document.querySelectorAll('[' + HIDDEN + ']')) {
      if (!found.has(el)) el.removeAttribute(HIDDEN);
    }
    for (const el of found) if (!el.hasAttribute(HIDDEN)) el.setAttribute(HIDDEN, '');
  }

  // ---------------------------------------------------------------- removing ads from data
  const AD_HINT = /sponsored_data|SponsoredData|MarketplaceFeedAdStory|instream_video_ads|xdt_injected_|"ad_id"|promoted_?[mM]etadata|"promoted-|tweetdetailrelatedtweets-|who-to-follow-|"has_ai_generated_media":true|"grok_post_id":"|gen_ai_detection_method|attribution_label_text/;
  const isObject = (v) => v !== null && typeof v === 'object';

  function isAdNode(node) {
    if (!isObject(node)) return false;
    if (node.__typename === 'MarketplaceFeedAdStory') return true;
    if (node.ad && node.ad.ad_id) return true;
    if (node.sponsored_data && node.sponsored_data.ad_id) return true;
    if (node.story && node.story.sponsored_data && node.story.sponsored_data.ad_id) return true;
    return Object.values(node).some((v) => isObject(v) && v.__typename === 'SponsoredData');
  }

  // Names X has used for recommendation blocks in its timeline data.
  const REC_ENTRY = /^(tweetdetailrelatedtweets|who-to-follow|who-to-subscribe|community-to-join|similar-?to|related-?tweets?)-/i;

  function isPromotedEntry(entry) {
    if (!isObject(entry)) return false;
    const id = entry.entry_id || entry.entryId;
    if (typeof id === 'string' && /(^|-)promoted-/.test(id)) return true;
    if (CONFIG.hideDiscoverMore && typeof id === 'string' && REC_ENTRY.test(id)) return true;
    let c = entry;
    for (let i = 0; i < 4 && isObject(c); i++) {
      if (c.promotedMetadata || c.promoted_metadata) return true;
      c = c.content || c.itemContent || c.item;
    }
    return false;
  }

  // Only finds media the site already knows is AI-made. It does not look at the picture itself.
  function isAiEntry(entry) {
    if (!CONFIG.hideAiMedia || !isObject(entry)) return false;
    const id = entry.entry_id || entry.entryId;
    if (typeof id !== 'string' || (entry.content && entry.content.items)) return false;
    const opened = location.pathname.match(/\/status\/(\d+)/);
    if (opened && id.endsWith(opened[1])) return false;      // the post you opened yourself
    return /"has_ai_generated_media":true|"grok_post_id":"[^"]/.test(JSON.stringify(entry));
  }

  function isAiMedia(node) {
    if (!CONFIG.hideAiMedia || !ON.ig || !isObject(node)) return false;
    const media = node.media || (node.explore_story && node.explore_story.media) || node;
    const found = media.gen_ai_detection_method;
    const method = isObject(found) ? found.detection_method : found;
    return (typeof method === 'string' && method !== '' && method !== 'NONE') ||
      !!(media.ai_label_info && media.ai_label_info.attribution_label_text);
  }

  const dropEntry = (e) => isPromotedEntry(e) || isAiEntry(e);
  const dropEdge = (e) => isObject(e) && (isAdNode(e.node) || isAiMedia(e.node));

  function removeAds(root) {
    const stack = [root];
    while (stack.length) {
      const o = stack.pop();
      if (!isObject(o)) continue;
      if (ON.x) {
        for (const key of ['entries', 'items', 'moduleItems']) {
          if (Array.isArray(o[key]) && o[key].some(dropEntry)) o[key] = o[key].filter((e) => !dropEntry(e));
        }
      } else {
        if (Array.isArray(o.edges) && o.edges.some(dropEdge)) {
          o.edges = o.edges.filter((e) => !dropEdge(e));
        }
        if (isAdNode(o.node)) delete o.node;
        if (ON.fb && o.instream_video_ads) delete o.instream_video_ads;
        if (ON.ig) {
          if (o.xdt_injected_reels_units) delete o.xdt_injected_reels_units;
          const stories = o.xdt_injected_story_units;
          if (stories && Array.isArray(stories.ad_media_items)) stories.ad_media_items = [];
        }
      }
      for (const key in o) if (isObject(o[key])) stack.push(o[key]);
    }
    return root;
  }

  function cleanData(data) {
    try { return removeAds(data); } catch (e) { return data; }
  }

  if (CONFIG.removeAdsFromData && (ON.x || ON.fb || ON.ig)) {
    const parse = JSON.parse;
    JSON.parse = function (text) {
      const data = parse.apply(this, arguments);
      return typeof text === 'string' && text.length > 200 && AD_HINT.test(text) ? cleanData(data) : data;
    };
    if (typeof Response !== 'undefined') {
      const json = Response.prototype.json;
      Response.prototype.json = function () {
        const result = json.apply(this, arguments);
        return /graphql/.test(this.url) ? result.then(cleanData) : result;
      };
    }
  }

  // ---------------------------------------------------------------- X promotion pop-ups
  const CLOSE_LABEL = /^(close|dismiss|not now|maybe later|no thanks|tutup|nanti saja|lain kali)$/i;
  const triedToClose = new WeakMap();
  let premiumPageSince = 0;

  function isPromo(box) {
    if (box.matches('.x-commerce') || box.querySelector('.x-commerce')) return true;
    // Never touch pop-ups you can type in, such as the post composer.
    return !!box.querySelector('a[href*="/i/premium_sign_up"]') &&
      !box.querySelector('[contenteditable], textarea, input');
  }

  function closeXPromos() {
    if (!ON.x || !CONFIG.closeXPromos) return;
    const now = Date.now();
    for (const box of document.querySelectorAll('[data-slot="xds-modal-surface"]')) {
      if (!isPromo(box) || now - (triedToClose.get(box) || 0) < 1000) continue;
      triedToClose.set(box, now);
      const button = [...box.querySelectorAll('button, [role="button"]')].find((b) =>
        CLOSE_LABEL.test((b.getAttribute('aria-label') || b.textContent || '').trim()));
      if (button) button.click();
      else box.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', code: 'Escape', bubbles: true }));
    }
    // If the Premium page is still open after 3 seconds, go to the home feed (at most every 30 seconds).
    if (!location.pathname.startsWith('/i/premium_sign_up')) { premiumPageSince = 0; return; }
    if (!premiumPageSince) { premiumPageSince = now; setTimeout(closeXPromos, 3100); return; }
    if (now - premiumPageSince < 3000) return;
    try {
      if (now - Number(sessionStorage.getItem('upb-home') || 0) < 30000) return;
      sessionStorage.setItem('upb-home', String(now));
    } catch (e) { return; }
    location.replace('/home');
  }

  // ---------------------------------------------------------------- X Explore: Sports only
  const SPORTS = '/explore/tabs/sports';

  function sportsOnly() {
    if (!ON.x || !CONFIG.sportsOnly || !/^\/explore(\/tabs\/[^/]+)?\/?$/.test(location.pathname)) return;
    for (const tab of document.querySelectorAll('main [role="tab"]')) {
      if (/^(explore|for you|trending|news|entertainment|markets)$/i.test(tab.textContent.trim())) tab.style.setProperty('display', 'none', 'important');
    }
    if (location.pathname.startsWith(SPORTS)) return;
    try {
      // If X keeps sending us back, try only once every 10 seconds.
      if (Date.now() - Number(sessionStorage.getItem('upb-sports') || 0) < 10000) return;
      sessionStorage.setItem('upb-sports', String(Date.now()));
    } catch (e) { return; }
    const link = document.querySelector('main a[href*="' + SPORTS + '"]');
    if (link) link.click();
    else location.replace(SPORTS);
  }

  // ---------------------------------------------------------------- X "Discover more"
  // Hides the heading under a post's replies and every row after it.
  const DISCOVER = /^(discover more|more to explore|you might like|temukan lebih banyak|temukan lainnya)$/i;
  const REST = 'data-upb-rest';
  let restPath = '';
  let restFrom = Infinity;

  function hideDiscoverMore() {
    if (!ON.x || !CONFIG.hideDiscoverMore) return;
    if (restPath !== location.pathname) { restPath = location.pathname; restFrom = Infinity; }
    const onPost = /^\/[^/]+\/status\/\d+/.test(restPath);
    const rows = document.querySelectorAll('main li[data-index]');
    if (onPost) {
      for (const h of document.querySelectorAll('main li[data-index] :is(h1, h2, h3, [role="heading"])')) {
        // A post's own text never counts, only a heading outside any post.
        if (h.closest('article') || !DISCOVER.test(h.textContent.trim())) continue;
        restFrom = Number(h.closest('li[data-index]').dataset.index);
        break;
      }
    }
    // X removes rows that are off screen, so remember where the block started.
    for (const row of rows) {
      const hide = onPost && Number(row.dataset.index) >= restFrom;
      if (hide !== row.hasAttribute(REST)) row.toggleAttribute(REST, hide);
    }
  }

  // ---------------------------------------------------------------- reels
  const onReel = () =>
    (ON.fb && /^\/reel\//.test(location.pathname)) || (ON.ig && /^\/reels\/(?!audio\/)/.test(location.pathname)) ||
    (ON.x && /\/status\/\d+\/(video\/\d+|mediaviewer)\/?$/.test(location.pathname));

  // Comments and other text panels may still scroll. The reel list itself may not.
  function insideTextPanel(target) {
    for (let el = target; el && el.nodeType === 1 && el !== document.body && el !== document.documentElement; el = el.parentElement) {
      if (el.scrollHeight <= el.clientHeight + 1) continue;
      const style = getComputedStyle(el);
      if (/auto|scroll/.test(style.overflowY) && !el.querySelector('video')) return true;
    }
    return false;
  }
  const isTyping = (el) => !!(el && el.closest && el.closest('input, textarea, [contenteditable]:not([contenteditable="false"])'));
  function stop(e) { e.preventDefault(); e.stopImmediatePropagation(); }

  if (CONFIG.lockReels && (ON.fb || ON.ig || ON.x)) {
    const opts = { capture: true, passive: false };
    let startX = 0, startY = 0;
    window.addEventListener('wheel', (e) => {
      if (!e.ctrlKey && onReel() && !insideTextPanel(e.target)) stop(e);
    }, opts);
    window.addEventListener('touchstart', (e) => {
      if (e.touches.length) { startX = e.touches[0].clientX; startY = e.touches[0].clientY; }
    }, { capture: true, passive: true });
    window.addEventListener('touchmove', (e) => {
      if (!onReel() || e.touches.length !== 1) return;
      const dx = Math.abs(e.touches[0].clientX - startX);
      const dy = Math.abs(e.touches[0].clientY - startY);
      if (dy > dx && !insideTextPanel(e.target)) stop(e);
    }, opts);
    window.addEventListener('keydown', (e) => {
      if (/^(ArrowUp|ArrowDown|PageUp|PageDown)$/.test(e.key) && onReel() && !isTyping(e.target) && !insideTextPanel(e.target)) stop(e);
    }, opts);
    window.addEventListener('click', (e) => {
      if (!onReel() || !e.target.closest) return;
      const b = e.target.closest('[aria-label]');
      if (b && /^(next|previous) (card|reel|video|post)$|^navigate to (next|previous) reel$/i.test(b.getAttribute('aria-label'))) stop(e);
    }, opts);
  }
  if (CONFIG.loopReels && (ON.fb || ON.ig || ON.x)) {
    window.addEventListener('playing', (e) => {
      if (onReel() && e.target.tagName === 'VIDEO') e.target.loop = true;
    }, true);
    window.addEventListener('ended', (e) => {
      if (!onReel() || e.target.tagName !== 'VIDEO') return;
      e.stopImmediatePropagation();
      e.target.currentTime = 0;
      const p = e.target.play();
      if (p && p.catch) p.catch(() => {});
    }, true);
  }

  // ---------------------------------------------------------------- Shorts and Reels pages
  function leaveShorts() {
    if (!CONFIG.noShorts) return;
    const path = location.pathname;
    let to = '';
    if (ON.yt && /^\/shorts(\/|$)/.test(path)) {
      const id = path.split('/')[2];
      to = id ? '/watch?v=' + encodeURIComponent(id) : '/';
    } else if (ON.ig && /^\/reels\/?$/.test(path)) to = '/';
    else if (ON.fb && /^\/reel\/?$/.test(path)) to = '/';
    if (to) location.replace(to);
  }

  // ---------------------------------------------------------------- streaming sites
  if (CONFIG.blockStreamPopups && ON.stream) window.open = () => null;

  // ---------------------------------------------------------------- Reddit scroll locks
  function unlockReddit() {
    if (ON.reddit && document.body) document.body.classList.remove('scroll-disabled', 'rpl-scroll-lock', 'scroll-is-blocked');
  }

  // ---------------------------------------------------------------- run
  let timer = 0;
  function run() {
    timer = 0;
    for (const step of [leaveShorts, applyStyles, applyTextRules, closeXPromos, sportsOnly, hideDiscoverMore, unlockReddit]) {
      try { step(); } catch (e) { console.debug('[Ultimate Personal Blocker]', e); }
    }
  }
  run();
  new MutationObserver(() => { if (!timer) timer = setTimeout(run, 200); })
    .observe(document, { childList: true, subtree: true, characterData: true });
})();
