// ==UserScript==
// @name         Ultimate Personal Blocker
// @namespace    https://github.com/Abealkindy/custom-ad-block-lists
// @version      1.14.0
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
// @include      /^https?:\/\/([^\/]+\.)?(808fubo|808ball|808onlive|808live|808score|score808|livesports808|keelalive|tigoals|rbtvplus|jala(?:live|hs|[a-z]{0,2}\d)|jllive|idlixku|mgkomik|asuracomic|asura|genztoons|ikiru)[a-z0-9-]*\.[a-z.]+(:\d+)?\//
// @include      /^https?:\/\/[^\/]*(komik|\btheblank\.net|comic|manga|manhwa|manhua|scans?\b|scanlation|toon|kiryuu|shinigami|kumapoi|\bmaid\.my\.id|\bnatsu\.id)[^\/]*\//
// @exclude      /^https?:\/\/([^\/]+\.)?(webtoons|shueisha|mangatoon|tappytoon|lezhin|lezhinus|comixology|cartoonnetwork|comico)\.[a-z.]+(:\d+)?\//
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
    hideAiMedia: true,         // remove posts whose photo or video is labelled or tagged as AI-made (X, Instagram)
    hideBettingAccounts: true, // hide accounts with a betting company's badge, or betting promotion in their bio (X, Instagram)
    noShorts: true,            // open YouTube Shorts in the normal player, leave the Reels tabs
    lockReels: true,           // no scrolling from one reel to the next (Facebook, Instagram, X video viewer)
    loopReels: true,           // repeat the current reel instead of moving on
    blockComicAds: true,       // betting banners, floating ads and pop-ups on comic sites, known or new
    fightAntiAdblock: true,    // comic and streaming sites: ad blocker checks and warnings, blocked right-click, hidden boxes
    blockStreamPopups: true,   // stop streaming sites from opening new windows
  };

  // Random marker names on every page load, so a site cannot look for this script by name.
  const mark = () => 'data-' + String.fromCharCode(97 + Math.floor(Math.random() * 26)) + Math.random().toString(36).slice(2, 10);
  const M_TEXT = mark(), M_AD = mark(), M_REST = mark(), M_BET = mark();

  const host = location.hostname;
  const isHost = (d) => host === d || host.endsWith('.' + d);
  const COMIC = /komik|\btheblank\.net$|comic|manga|manhwa|manhua|scans?\b|scanlation|toon|kiryuu|ikiru|asura|shinigami|kumapoi|\bmaid\.my\.id|\bnatsu\.id/;
  const STREAM = /(^|\.)(808fubo|808ball|808onlive|808live|808score|score808|livesports808|keelalive|tigoals|rbtvplus|jala(?:live|hs|[a-z]{0,2}\d)|jllive)[a-z0-9-]*\./;
  const ON = {
    x: isHost('x.com'),
    fb: isHost('facebook.com'),
    ig: isHost('instagram.com'),
    reddit: isHost('reddit.com'),
    yt: isHost('youtube.com'),
    comic: COMIC.test(host),
    stream: STREAM.test(host),
  };

  // ---------------------------------------------------------------- rules
  // Converted from ultimate-blocklist.txt. Each group: [sites, css rules, text rules].
  // Sites: 'x.com' covers subdomains, 'shop' covers every .shop address,
  // and '~name' covers any address starting with that name (808fubo30, 808fubo31, ...).
  // Text rule: [selector, text or /pattern/, ancestor to hide (optional)].
  const RULES = [
    [['*'], [
      'html:has(> head > link[rel="manifest"]:is([href$="/manifest-1st.json"], [href$="/manifest-2nd.json"], [href$="/manifest-3rd.json"], [href*="/manifest-"][href$="th.json"])) .gg-list',
      'html:has(> head > link[rel="manifest"]:is([href$="/manifest-1st.json"], [href$="/manifest-2nd.json"], [href$="/manifest-3rd.json"], [href*="/manifest-"][href$="th.json"])) .odds',
      'html:has(> head > link[rel="manifest"]:is([href$="/manifest-1st.json"], [href$="/manifest-2nd.json"], [href$="/manifest-3rd.json"], [href*="/manifest-"][href$="th.json"])) .detail-left-odds',
      'html:has(> head > link[rel="manifest"]:is([href$="/manifest-1st.json"], [href$="/manifest-2nd.json"], [href$="/manifest-3rd.json"], [href*="/manifest-"][href$="th.json"])) .single-w4',
      'html:has(> head > link[rel="manifest"]:is([href$="/manifest-1st.json"], [href$="/manifest-2nd.json"], [href$="/manifest-3rd.json"], [href*="/manifest-"][href$="th.json"])) [href^="/campaign.html"]',
      'html:has(> head > link[rel="manifest"]:is([href$="/manifest-1st.json"], [href$="/manifest-2nd.json"], [href$="/manifest-3rd.json"], [href*="/manifest-"][href$="th.json"])) [href="/contact.html"]',
      'html:has(> head > link[rel="manifest"]:is([href$="/manifest-1st.json"], [href$="/manifest-2nd.json"], [href$="/manifest-3rd.json"], [href*="/manifest-"][href$="th.json"])) .vjs-poster',
      'html:has(> head > link[rel="manifest"]:is([href$="/manifest-1st.json"], [href$="/manifest-2nd.json"], [href$="/manifest-3rd.json"], [href*="/manifest-"][href$="th.json"])) #tab-odds',
      'html:has(> head > link[rel="manifest"]:is([href$="/manifest-1st.json"], [href$="/manifest-2nd.json"], [href$="/manifest-3rd.json"], [href*="/manifest-"][href$="th.json"])) #tab-tips',
      'html:has(> head > link[rel="manifest"]:is([href$="/manifest-1st.json"], [href$="/manifest-2nd.json"], [href$="/manifest-3rd.json"], [href*="/manifest-"][href$="th.json"])) #tab-ai',
      'html:has(> head > link[rel="manifest"]:is([href$="/manifest-1st.json"], [href$="/manifest-2nd.json"], [href$="/manifest-3rd.json"], [href*="/manifest-"][href$="th.json"])) a[href^="/tips.html"]',
      '[id^="item-gg-"]',
      '.ata-class',
      '.gg-tb',
      '.gg-tb-pc',
      '.gg-tb-mobile',
      '.gg-cat-bnner',
      '.gg-popunder',
      'html:has(> head > link[href*="/img/rb/site.webmanifest"]) .swZE09',
      'html:has(> head > link[href*="/img/rb/site.webmanifest"]) .YrQg2U',
      'html:has(> head > link[href*="/img/rb/site.webmanifest"]) .flss.MLgvpn',
      'html:has(> head > link[href*="/img/rb/site.webmanifest"]) .fr-links',
      'html:has(> head > link[href*="/img/rb/site.webmanifest"]) a[class="item"]',
      'html:has(> head > link[href*="/img/rb/site.webmanifest"]) a[class="tab-sports-more-item"]',
      '.czlll-rlselse',
      'html:has(> head > link:is([href="./idn.ico"], [href="./yn.ico"], [href="./manifest-yn.json"])) .adver',
      'html:has(> head > link:is([href="./idn.ico"], [href="./yn.ico"], [href="./manifest-yn.json"])) .upadn',
      'html:has(> head > link:is([href="./idn.ico"], [href="./yn.ico"], [href="./manifest-yn.json"])) .upsplo-bos',
      'html:has(> head > link:is([href="./idn.ico"], [href="./yn.ico"], [href="./manifest-yn.json"])) .hongbao1e',
      'html:has(> head > link:is([href="./idn.ico"], [href="./yn.ico"], [href="./manifest-yn.json"])) .videcons-gg',
      'html:has(> head > link:is([href="./idn.ico"], [href="./yn.ico"], [href="./manifest-yn.json"])) .videcons-danmaku',
      'html:has(> head > link:is([href="./idn.ico"], [href="./yn.ico"], [href="./manifest-yn.json"])) .live-funst',
      'html:has(> head > link:is([href="./idn.ico"], [href="./yn.ico"], [href="./manifest-yn.json"])) .anchor-shouji',
      'html:has(> head > link:is([href="./idn.ico"], [href="./yn.ico"], [href="./manifest-yn.json"])) .el-dialog',
      'html:has(> head > link:is([href="./idn.ico"], [href="./yn.ico"], [href="./manifest-yn.json"])) .el-overlay',
      'html:has(> head > link:is([href="./idn.ico"], [href="./yn.ico"], [href="./manifest-yn.json"])) [id="playerTabs"]',
      'html:has(> head > link:is([href="./idn.ico"], [href="./yn.ico"], [href="./manifest-yn.json"])) .rightListBox',
      'html:has(> head > link:is([href="./idn.ico"], [href="./yn.ico"], [href="./manifest-yn.json"])) .van-overlay',
      'html:has(> head > link:is([href="./idn.ico"], [href="./yn.ico"], [href="./manifest-yn.json"])) .maskClass',
      'html:has(> head > link:is([href="./idn.ico"], [href="./yn.ico"], [href="./manifest-yn.json"])) .noticebar',
      'html:has(> head > link:is([href="./idn.ico"], [href="./yn.ico"], [href="./manifest-yn.json"])) .kpgg-box',
      'html:has(> head > link:is([href="./idn.ico"], [href="./yn.ico"], [href="./manifest-yn.json"])) .bottomDownload',
      'html:has(> head > link:is([href="./idn.ico"], [href="./yn.ico"], [href="./manifest-yn.json"])) .topDownloadBox .rightcon',
      'html:has(> head > link:is([href="./idn.ico"], [href="./yn.ico"], [href="./manifest-yn.json"])) .kehucontainer',
      '.blox.mlb.kln',
      '.blox.kln',
      '#teaser3:has(.kln)',
      '#floatAd.float-ad',
      '.ad-slot:has(a[rel~="sponsored"])',
      '.iniiklan',
      '.ads-header-1',
      'a[rel~="nofollow"]:has(img[alt*="gacor" i])',
      'a[rel~="nofollow"]:has(img[src*="gacor" i])',
      'a[rel~="nofollow"]:has(img[alt*="togel" i])',
      'a[rel~="nofollow"]:has(img[src*="togel" i])',
      'a[rel~="nofollow"]:has(img[alt*="maxwin" i])',
      'a[rel~="nofollow"]:has(img[src*="maxwin" i])',
      'a[rel~="nofollow"]:has(img[alt*="casino" i])',
      'a[rel~="nofollow"]:has(img[src*="casino" i])',
      'a[rel~="nofollow"]:has(img[alt*="judi" i])',
      'a[rel~="nofollow"]:has(img[src*="judi" i])',
      'a[rel~="nofollow"]:has(img[alt*="slot" i])',
      'a[rel~="nofollow"]:has(img[src*="slot" i])',
      'a[rel~="nofollow"]:has(img[alt*="jackpot" i])',
      'a[rel~="nofollow"]:has(img[src*="jackpot" i])',
      'a[href*="gacor" i][target="_blank"]:has(img)',
      'a[href*="togel" i][target="_blank"]:has(img)',
      'a[href*="maxwin" i][target="_blank"]:has(img)',
      'a[rel~="sponsored"]:has(img[src*=".gif" i])',
      'iframe[src*="gacor" i]',
      'a[rel~="nofollow"][href*="gacor" i]',
      'a[rel~="nofollow"][href*="togel" i]',
      'a[rel~="nofollow"][href*="maxwin" i]',
      'a[rel~="nofollow"][href*="slot88" i]',
      'a[rel~="nofollow"][href*="slot777" i]',
      '.fc-ab-root',
      '.wp_adblock_detect',
      '.adblocker-root',
      '[class^="chp_ads_block"]',
      '[id^="chp_ads_block"]',
      '#adblock-modal',
      '.adblock-modal',
      '#adblock-overlay',
      '.adblock-overlay',
      '#adblock-popup',
      '.adblock-popup',
      '#adblock-notice',
      '.adblock-notice',
      '#adblock-warning',
      '.adblock-warning',
      '.header-showcase-cell',
      '.section-showcase-pair',
      '.showcase-mount:has(> a[href^="http"] > img)',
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
      'main li[data-index]:has(article :is(a[href*="/hashtag/aiart" i], a[href*="/hashtag/aigenerated" i], a[href*="/hashtag/aigenerative" i], a[href*="/hashtag/aiimage" i], a[href*="/hashtag/aivideo" i], a[href*="/hashtag/aianimation" i], a[href*="/hashtag/aigirl" i], a[href*="/hashtag/aiphoto" i], a[href*="/hashtag/aiinfluencer" i], a[href*="/hashtag/aifilm" i], a[href*="/hashtag/aislop" i], a[href*="/hashtag/midjourney" i], a[href*="/hashtag/stablediffusion" i], a[href*="/hashtag/soraai" i], a[href*="/hashtag/sora2" i], a[href*="/hashtag/veo3" i], a[href*="/hashtag/klingai" i], a[href*="/hashtag/nanobanana" i], a[href*="/hashtag/grokimagine" i], a[href*="/hashtag/higgsfield" i], a[href*="/hashtag/texttovideo" i], a[href*="/hashtag/imagetovideo" i], a[href*="/hashtag/comfyui" i]))',
      'main li[data-index]:has(article :is(a[href$="/Stake" i], a[href$="/Polymarket" i], a[href$="/Kalshi" i], a[href$="/DraftKings" i], a[href$="/FanDuel" i], a[href$="/bet365" i], a[href$="/BetMGM" i], a[href$="/PrizePicks" i], a[href$="/Roobet" i], a[href$="/rollbitcom" i], a[href$="/rainbetcom" i], a[href$="/Duelbits" i], a[href$="/gamdom" i], a[href$="/Betway" i], a[href$="/betfair" i], a[href$="/paddypower" i], a[href$="/williamhill" i], a[href$="/SkyBet" i], a[href$="/Unibet" i], a[href$="/1xbet" i], a[href$="/sbobet" i], a[href$="/dafabet" i]))',
      'main li[data-index]:has(article :is(a[href$="/binance" i], a[href$="/coinbase" i], a[href$="/okx" i], a[href$="/Bybit_Official" i], a[href$="/kucoincom" i], a[href$="/bitgetglobal" i], a[href$="/cryptocom" i], a[href$="/MetaMask" i], a[href$="/indodax" i], a[href$="/tokocrypto" i], a[href$="/coingecko" i], a[href$="/CoinMarketCap" i], a[href$="/CoinDesk" i], a[href$="/Cointelegraph" i], a[href$="/pumpdotfun" i], a[href$="/HyperliquidX" i], a[href$="/solana" i], a[href$="/ethereum" i], a[href$="/Bitcoin" i]))',
    ], [
      ['button', /\b(with|Ask) Grok\b/],
      ['main article', /@grok\b/i],
      ['div[data-testid=cellInnerDiv]', 'Made with'],
      ['main article span', /^(Made with AI|Dibuat dengan AI)$/, 'article'],
      ['main article', /slot ?gacor|gacor hari ini|situs (slot|gacor|togel)|link (slot|gacor)|slot (online|deposit|dana|qris|pulsa|thailand|88|777)|max ?win|(bandar|agen|prediksi|bocoran) togel|togel (online|hongkong|singapore|sgp|hk|sdy)|agen (judi|slot|bola)|daftar slot|#(slot|togel|judibola|judislot|casino|betting|gambling|sportsbetting|bettingtips)|rtp (live|slot)|scatter hitam|pragmatic play|gates of olympus|mahjong ways|sweet bonanza|starlight princess|mix parlay|parlay (hari ini|of the day|picks?)|sbobet|sv388|1xbet|22bet|bet365|dafabet|melbet|betway|mostbet|parimatch|betmgm|draftkings|fanduel|roobet|rollbit|bc\.game|(^|[^a-z])stake\.com|polymarket|kalshi|online casino|casino bonus|sportsbook|bet ?slip|betting (tips|odds|picks)|free bets|spot ?bet|bonus (deposit|new member|member baru)|garansi kekalahan|(live|crypto|kasino|casino) (casino|online)|matchbook|bookmakers?|bookies|sports ?betting|betting (sites?|apps?|exchange|promos?|bonus)|bet ?builder|odds ?boost|(no )?deposit bonus|bovada|betonline|mybookie|betfair|paddy ?power|william ?hill|ladbrokes|betfred|unibet|betsson|betano|leovegas|pokerstars|888 ?(casino|sport)|prizepicks|duelbits|gamdom|rainbet|betwinner|megapari|188bet|maxbet|(^|[^a-z0-9])(bwin|1win|12bet|m88|w88|fun88|cmd368)([^a-z0-9]|$)|prediction markets?|event contracts?|predictit|limitless exchange|myriad markets|manifold markets|hedgehog markets|smarkets|novig|prophetx|sx ?bet|xo market|opinion labs|pasar prediksi/i],
      ['main article', /(^|[^a-z])(crypto(?!graph|gram|nomic|nym|sporid|zo|log)|kripto(?!graf|gram|log|n))|(^|[^a-z0-9])(bitcoins?|btc|ethereum|solana|dogecoin|litecoin|xrp|usdt|usdc|nfts?|defi|web3|okx|mexc|hodl)([^a-z0-9]|$)|[$](btc|eth|sol|bnb|doge|pepe|shib|ada)([^a-z0-9]|$)|(meme|alt|shit|stable) ?coins?([^a-z]|$)|(koin|coin) micin|blockchain|(token|coin) (presale|launch|airdrop)|airdrop (token|koin|claim|gratis)|(claim|klaim) (your |the )?airdrop|binance|coinbase|bybit|kucoin|bitget|bitfinex|indodax|tokocrypto|gate\.io|kraken\.com|metamask|(trust|phantom) wallet|hyperliquid|pump\.fun|uniswap|coinmarketcap|coingecko|(bitcoin|btc) mining|#(eth|bnb|altseason)([^a-z0-9]|$)/i],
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
      'div[aria-posinset]:has(a[href*="/hashtag/aiart" i], a[href*="/hashtag/aigenerated" i], a[href*="/hashtag/aigenerative" i], a[href*="/hashtag/aiimage" i], a[href*="/hashtag/aivideo" i], a[href*="/hashtag/aianimation" i], a[href*="/hashtag/aigirl" i], a[href*="/hashtag/aiphoto" i], a[href*="/hashtag/aiinfluencer" i], a[href*="/hashtag/aifilm" i], a[href*="/hashtag/aislop" i], a[href*="/hashtag/midjourney" i], a[href*="/hashtag/stablediffusion" i], a[href*="/hashtag/soraai" i], a[href*="/hashtag/sora2" i], a[href*="/hashtag/veo3" i], a[href*="/hashtag/klingai" i], a[href*="/hashtag/nanobanana" i], a[href*="/hashtag/grokimagine" i], a[href*="/hashtag/higgsfield" i], a[href*="/hashtag/texttovideo" i], a[href*="/hashtag/imagetovideo" i], a[href*="/hashtag/comfyui" i])',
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
      ['div[data-tracking-duration-id]', /#(aiart|aigenerated|aigenerative|aiimage|aivideo|aianimation|aigirl|aiphoto|aiinfluencer|aifilm|aislop|midjourney|stablediffusion|soraai|sora2|veo3|klingai|nanobanana|grokimagine|higgsfield|texttovideo|imagetovideo|comfyui)/i],
      ['div[aria-posinset]', /slot ?gacor|gacor hari ini|situs (slot|gacor|togel)|link (slot|gacor)|slot (online|deposit|dana|qris|pulsa|thailand|88|777)|max ?win|(bandar|agen|prediksi|bocoran) togel|togel (online|hongkong|singapore|sgp|hk|sdy)|agen (judi|slot|bola)|daftar slot|#(slot|togel|judibola|judislot|casino|betting|gambling|sportsbetting|bettingtips)|rtp (live|slot)|scatter hitam|pragmatic play|gates of olympus|mahjong ways|sweet bonanza|starlight princess|mix parlay|parlay (hari ini|of the day|picks?)|sbobet|sv388|1xbet|22bet|bet365|dafabet|melbet|betway|mostbet|parimatch|betmgm|draftkings|fanduel|roobet|rollbit|bc\.game|(^|[^a-z])stake\.com|polymarket|kalshi|online casino|casino bonus|sportsbook|bet ?slip|betting (tips|odds|picks)|free bets|spot ?bet|bonus (deposit|new member|member baru)|garansi kekalahan|(live|crypto|kasino|casino) (casino|online)|matchbook|bookmakers?|bookies|sports ?betting|betting (sites?|apps?|exchange|promos?|bonus)|bet ?builder|odds ?boost|(no )?deposit bonus|bovada|betonline|mybookie|betfair|paddy ?power|william ?hill|ladbrokes|betfred|unibet|betsson|betano|leovegas|pokerstars|888 ?(casino|sport)|prizepicks|duelbits|gamdom|rainbet|betwinner|megapari|188bet|maxbet|(^|[^a-z0-9])(bwin|1win|12bet|m88|w88|fun88|cmd368)([^a-z0-9]|$)|prediction markets?|event contracts?|predictit|limitless exchange|myriad markets|manifold markets|hedgehog markets|smarkets|novig|prophetx|sx ?bet|xo market|opinion labs|pasar prediksi/i],
      ['div[class="x1lliihq"]', /slot ?gacor|gacor hari ini|situs (slot|gacor|togel)|link (slot|gacor)|slot (online|deposit|dana|qris|pulsa|thailand|88|777)|max ?win|(bandar|agen|prediksi|bocoran) togel|togel (online|hongkong|singapore|sgp|hk|sdy)|agen (judi|slot|bola)|daftar slot|#(slot|togel|judibola|judislot|casino|betting|gambling|sportsbetting|bettingtips)|rtp (live|slot)|scatter hitam|pragmatic play|gates of olympus|mahjong ways|sweet bonanza|starlight princess|mix parlay|parlay (hari ini|of the day|picks?)|sbobet|sv388|1xbet|22bet|bet365|dafabet|melbet|betway|mostbet|parimatch|betmgm|draftkings|fanduel|roobet|rollbit|bc\.game|(^|[^a-z])stake\.com|polymarket|kalshi|online casino|casino bonus|sportsbook|bet ?slip|betting (tips|odds|picks)|free bets|spot ?bet|bonus (deposit|new member|member baru)|garansi kekalahan|(live|crypto|kasino|casino) (casino|online)|matchbook|bookmakers?|bookies|sports ?betting|betting (sites?|apps?|exchange|promos?|bonus)|bet ?builder|odds ?boost|(no )?deposit bonus|bovada|betonline|mybookie|betfair|paddy ?power|william ?hill|ladbrokes|betfred|unibet|betsson|betano|leovegas|pokerstars|888 ?(casino|sport)|prizepicks|duelbits|gamdom|rainbet|betwinner|megapari|188bet|maxbet|(^|[^a-z0-9])(bwin|1win|12bet|m88|w88|fun88|cmd368)([^a-z0-9]|$)|prediction markets?|event contracts?|predictit|limitless exchange|myriad markets|manifold markets|hedgehog markets|smarkets|novig|prophetx|sx ?bet|xo market|opinion labs|pasar prediksi/i],
      ['div[data-tracking-duration-id]', /slot ?gacor|gacor hari ini|situs (slot|gacor|togel)|link (slot|gacor)|slot (online|deposit|dana|qris|pulsa|thailand|88|777)|max ?win|(bandar|agen|prediksi|bocoran) togel|togel (online|hongkong|singapore|sgp|hk|sdy)|agen (judi|slot|bola)|daftar slot|#(slot|togel|judibola|judislot|casino|betting|gambling|sportsbetting|bettingtips)|rtp (live|slot)|scatter hitam|pragmatic play|gates of olympus|mahjong ways|sweet bonanza|starlight princess|mix parlay|parlay (hari ini|of the day|picks?)|sbobet|sv388|1xbet|22bet|bet365|dafabet|melbet|betway|mostbet|parimatch|betmgm|draftkings|fanduel|roobet|rollbit|bc\.game|(^|[^a-z])stake\.com|polymarket|kalshi|online casino|casino bonus|sportsbook|bet ?slip|betting (tips|odds|picks)|free bets|spot ?bet|bonus (deposit|new member|member baru)|garansi kekalahan|(live|crypto|kasino|casino) (casino|online)|matchbook|bookmakers?|bookies|sports ?betting|betting (sites?|apps?|exchange|promos?|bonus)|bet ?builder|odds ?boost|(no )?deposit bonus|bovada|betonline|mybookie|betfair|paddy ?power|william ?hill|ladbrokes|betfred|unibet|betsson|betano|leovegas|pokerstars|888 ?(casino|sport)|prizepicks|duelbits|gamdom|rainbet|betwinner|megapari|188bet|maxbet|(^|[^a-z0-9])(bwin|1win|12bet|m88|w88|fun88|cmd368)([^a-z0-9]|$)|prediction markets?|event contracts?|predictit|limitless exchange|myriad markets|manifold markets|hedgehog markets|smarkets|novig|prophetx|sx ?bet|xo market|opinion labs|pasar prediksi/i],
      ['div[role="article"][aria-label]', /slot ?gacor|gacor hari ini|situs (slot|gacor|togel)|link (slot|gacor)|slot (online|deposit|dana|qris|pulsa|thailand|88|777)|max ?win|(bandar|agen|prediksi|bocoran) togel|togel (online|hongkong|singapore|sgp|hk|sdy)|agen (judi|slot|bola)|daftar slot|#(slot|togel|judibola|judislot|casino|betting|gambling|sportsbetting|bettingtips)|rtp (live|slot)|scatter hitam|pragmatic play|gates of olympus|mahjong ways|sweet bonanza|starlight princess|mix parlay|parlay (hari ini|of the day|picks?)|sbobet|sv388|1xbet|22bet|bet365|dafabet|melbet|betway|mostbet|parimatch|betmgm|draftkings|fanduel|roobet|rollbit|bc\.game|(^|[^a-z])stake\.com|polymarket|kalshi|online casino|casino bonus|sportsbook|bet ?slip|betting (tips|odds|picks)|free bets|spot ?bet|bonus (deposit|new member|member baru)|garansi kekalahan|(live|crypto|kasino|casino) (casino|online)|matchbook|bookmakers?|bookies|sports ?betting|betting (sites?|apps?|exchange|promos?|bonus)|bet ?builder|odds ?boost|(no )?deposit bonus|bovada|betonline|mybookie|betfair|paddy ?power|william ?hill|ladbrokes|betfred|unibet|betsson|betano|leovegas|pokerstars|888 ?(casino|sport)|prizepicks|duelbits|gamdom|rainbet|betwinner|megapari|188bet|maxbet|(^|[^a-z0-9])(bwin|1win|12bet|m88|w88|fun88|cmd368)([^a-z0-9]|$)|prediction markets?|event contracts?|predictit|limitless exchange|myriad markets|manifold markets|hedgehog markets|smarkets|novig|prophetx|sx ?bet|xo market|opinion labs|pasar prediksi/i],
      ['div[aria-posinset]', /(paid partnership|kemitraan berbayar) (with|dengan) @?(stake|polymarket|kalshi|draftkings|fanduel|bet365|betmgm|prizepicks|roobet|rollbit|rainbet|betway|unibet|1xbet|1win|sbobet|dafabet)/i],
      ['div[data-tracking-duration-id]', /(paid partnership|kemitraan berbayar) (with|dengan) @?(stake|polymarket|kalshi|draftkings|fanduel|bet365|betmgm|prizepicks|roobet|rollbit|rainbet|betway|unibet|1xbet|1win|sbobet|dafabet)/i],
      ['div[aria-posinset]', /(^|[^a-z])(crypto(?!graph|gram|nomic|nym|sporid|zo|log)|kripto(?!graf|gram|log|n))|(^|[^a-z0-9])(bitcoins?|btc|ethereum|solana|dogecoin|litecoin|xrp|usdt|usdc|nfts?|defi|web3|okx|mexc|hodl)([^a-z0-9]|$)|[$](btc|eth|sol|bnb|doge|pepe|shib|ada)([^a-z0-9]|$)|(meme|alt|shit|stable) ?coins?([^a-z]|$)|(koin|coin) micin|blockchain|(token|coin) (presale|launch|airdrop)|airdrop (token|koin|claim|gratis)|(claim|klaim) (your |the )?airdrop|binance|coinbase|bybit|kucoin|bitget|bitfinex|indodax|tokocrypto|gate\.io|kraken\.com|metamask|(trust|phantom) wallet|hyperliquid|pump\.fun|uniswap|coinmarketcap|coingecko|(bitcoin|btc) mining|#(eth|bnb|altseason)([^a-z0-9]|$)/i],
      ['div[class="x1lliihq"]', /(^|[^a-z])(crypto(?!graph|gram|nomic|nym|sporid|zo|log)|kripto(?!graf|gram|log|n))|(^|[^a-z0-9])(bitcoins?|btc|ethereum|solana|dogecoin|litecoin|xrp|usdt|usdc|nfts?|defi|web3|okx|mexc|hodl)([^a-z0-9]|$)|[$](btc|eth|sol|bnb|doge|pepe|shib|ada)([^a-z0-9]|$)|(meme|alt|shit|stable) ?coins?([^a-z]|$)|(koin|coin) micin|blockchain|(token|coin) (presale|launch|airdrop)|airdrop (token|koin|claim|gratis)|(claim|klaim) (your |the )?airdrop|binance|coinbase|bybit|kucoin|bitget|bitfinex|indodax|tokocrypto|gate\.io|kraken\.com|metamask|(trust|phantom) wallet|hyperliquid|pump\.fun|uniswap|coinmarketcap|coingecko|(bitcoin|btc) mining|#(eth|bnb|altseason)([^a-z0-9]|$)/i],
      ['div[data-tracking-duration-id]', /(^|[^a-z])(crypto(?!graph|gram|nomic|nym|sporid|zo|log)|kripto(?!graf|gram|log|n))|(^|[^a-z0-9])(bitcoins?|btc|ethereum|solana|dogecoin|litecoin|xrp|usdt|usdc|nfts?|defi|web3|okx|mexc|hodl)([^a-z0-9]|$)|[$](btc|eth|sol|bnb|doge|pepe|shib|ada)([^a-z0-9]|$)|(meme|alt|shit|stable) ?coins?([^a-z]|$)|(koin|coin) micin|blockchain|(token|coin) (presale|launch|airdrop)|airdrop (token|koin|claim|gratis)|(claim|klaim) (your |the )?airdrop|binance|coinbase|bybit|kucoin|bitget|bitfinex|indodax|tokocrypto|gate\.io|kraken\.com|metamask|(trust|phantom) wallet|hyperliquid|pump\.fun|uniswap|coinmarketcap|coingecko|(bitcoin|btc) mining|#(eth|bnb|altseason)([^a-z0-9]|$)/i],
      ['div[role="article"][aria-label]', /(^|[^a-z])(crypto(?!graph|gram|nomic|nym|sporid|zo|log)|kripto(?!graf|gram|log|n))|(^|[^a-z0-9])(bitcoins?|btc|ethereum|solana|dogecoin|litecoin|xrp|usdt|usdc|nfts?|defi|web3|okx|mexc|hodl)([^a-z0-9]|$)|[$](btc|eth|sol|bnb|doge|pepe|shib|ada)([^a-z0-9]|$)|(meme|alt|shit|stable) ?coins?([^a-z]|$)|(koin|coin) micin|blockchain|(token|coin) (presale|launch|airdrop)|airdrop (token|koin|claim|gratis)|(claim|klaim) (your |the )?airdrop|binance|coinbase|bybit|kucoin|bitget|bitfinex|indodax|tokocrypto|gate\.io|kraken\.com|metamask|(trust|phantom) wallet|hyperliquid|pump\.fun|uniswap|coinmarketcap|coingecko|(bitcoin|btc) mining|#(eth|bnb|altseason)([^a-z0-9]|$)/i],
    ]],
    [['instagram.com'], [
      'article:has(a[href^="https://www.facebook.com/ads/"]) {height: 0 !important; overflow: hidden !important;}',
      '[data-slot-key] ~ [data-slot-key]',
      'div:has(> [data-slot-key]) ~ div:has(> [data-slot-key])',
      '.x168l2et:has([data-slot-key]) {overflow: hidden !important;}',
      'a[href="/reels/"]',
      'div[class]:has(> div[class]:first-child > a[href="/explore/people/"])',
      'main a[href$="/reels/"]',
      'main a[href*="/reel/"]:has(img):not(article a)',
      'article > div:has(a[href*="/explore/tags/aiart" i], a[href*="/explore/tags/aigenerated" i], a[href*="/explore/tags/aigenerative" i], a[href*="/explore/tags/aiimage" i], a[href*="/explore/tags/aivideo" i], a[href*="/explore/tags/aianimation" i], a[href*="/explore/tags/aigirl" i], a[href*="/explore/tags/aiphoto" i], a[href*="/explore/tags/aiinfluencer" i], a[href*="/explore/tags/aifilm" i], a[href*="/explore/tags/aislop" i], a[href*="/explore/tags/midjourney" i], a[href*="/explore/tags/stablediffusion" i], a[href*="/explore/tags/soraai" i], a[href*="/explore/tags/sora2" i], a[href*="/explore/tags/veo3" i], a[href*="/explore/tags/klingai" i], a[href*="/explore/tags/nanobanana" i], a[href*="/explore/tags/grokimagine" i], a[href*="/explore/tags/higgsfield" i], a[href*="/explore/tags/texttovideo" i], a[href*="/explore/tags/imagetovideo" i], a[href*="/explore/tags/comfyui" i])',
      'article > div:has(a[href="/stake/" i], a[href="/polymarket/" i], a[href="/kalshi/" i], a[href="/draftkings/" i], a[href="/fanduel/" i], a[href="/bet365/" i], a[href="/betmgm/" i], a[href="/prizepicks/" i], a[href="/roobet/" i], a[href="/rollbitcom/" i], a[href="/rainbetcom/" i], a[href="/duelbits/" i], a[href="/gamdom/" i], a[href="/betway/" i], a[href="/betfair/" i], a[href="/paddypower/" i], a[href="/williamhill/" i], a[href="/skybet/" i], a[href="/unibet/" i], a[href="/1xbet/" i], a[href="/sbobet/" i], a[href="/dafabet/" i])',
    ], [
      ['article span', /^(Sponsored|Bersponsor|Ad|Iklan)$/, 'article > div'],
      ['article span', /^(Suggested for you|Disarankan untuk Anda)$/, 'article > div'],
      ['article span', /^(AI info|Info AI)$/, 'article > div'],
      ['article > div', /slot ?gacor|gacor hari ini|situs (slot|gacor|togel)|link (slot|gacor)|slot (online|deposit|dana|qris|pulsa|thailand|88|777)|max ?win|(bandar|agen|prediksi|bocoran) togel|togel (online|hongkong|singapore|sgp|hk|sdy)|agen (judi|slot|bola)|daftar slot|#(slot|togel|judibola|judislot|casino|betting|gambling|sportsbetting|bettingtips)|rtp (live|slot)|scatter hitam|pragmatic play|gates of olympus|mahjong ways|sweet bonanza|starlight princess|mix parlay|parlay (hari ini|of the day|picks?)|sbobet|sv388|1xbet|22bet|bet365|dafabet|melbet|betway|mostbet|parimatch|betmgm|draftkings|fanduel|roobet|rollbit|bc\.game|(^|[^a-z])stake\.com|polymarket|kalshi|online casino|casino bonus|sportsbook|bet ?slip|betting (tips|odds|picks)|free bets|spot ?bet|bonus (deposit|new member|member baru)|garansi kekalahan|(live|crypto|kasino|casino) (casino|online)|matchbook|bookmakers?|bookies|sports ?betting|betting (sites?|apps?|exchange|promos?|bonus)|bet ?builder|odds ?boost|(no )?deposit bonus|bovada|betonline|mybookie|betfair|paddy ?power|william ?hill|ladbrokes|betfred|unibet|betsson|betano|leovegas|pokerstars|888 ?(casino|sport)|prizepicks|duelbits|gamdom|rainbet|betwinner|megapari|188bet|maxbet|(^|[^a-z0-9])(bwin|1win|12bet|m88|w88|fun88|cmd368)([^a-z0-9]|$)|prediction markets?|event contracts?|predictit|limitless exchange|myriad markets|manifold markets|hedgehog markets|smarkets|novig|prophetx|sx ?bet|xo market|opinion labs|pasar prediksi/i],
      ['article > div', /(paid partnership|kemitraan berbayar) (with|dengan) @?(stake|polymarket|kalshi|draftkings|fanduel|bet365|betmgm|prizepicks|roobet|rollbit|rainbet|betway|unibet|1xbet|1win|sbobet|dafabet)/i],
      ['article > div', /(^|[^a-z])(crypto(?!graph|gram|nomic|nym|sporid|zo|log)|kripto(?!graf|gram|log|n))|(^|[^a-z0-9])(bitcoins?|btc|ethereum|solana|dogecoin|litecoin|xrp|usdt|usdc|nfts?|defi|web3|okx|mexc|hodl)([^a-z0-9]|$)|[$](btc|eth|sol|bnb|doge|pepe|shib|ada)([^a-z0-9]|$)|(meme|alt|shit|stable) ?coins?([^a-z]|$)|(koin|coin) micin|blockchain|(token|coin) (presale|launch|airdrop)|airdrop (token|koin|claim|gratis)|(claim|klaim) (your |the )?airdrop|binance|coinbase|bybit|kucoin|bitget|bitfinex|indodax|tokocrypto|gate\.io|kraken\.com|metamask|(trust|phantom) wallet|hyperliquid|pump\.fun|uniswap|coinmarketcap|coingecko|(bitcoin|btc) mining|#(eth|bnb|altseason)([^a-z0-9]|$)/i],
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
      'article:has(a[href^="/r/aiArt/" i], a[href^="/r/AIGeneratedArt/" i], a[href^="/r/aivideo/" i], a[href^="/r/midjourney/" i], a[href^="/r/StableDiffusion/" i], a[href^="/r/SoraAi/" i], a[href^="/r/dalle2/" i], a[href^="/r/comfyui/" i])',
      'article:has(a[href^="/r/sportsbook/" i], a[href^="/r/sportsbetting/" i], a[href^="/r/gambling/" i], a[href^="/r/onlinegambling/" i], a[href^="/r/Polymarket/" i], a[href^="/r/Kalshi/" i], a[href^="/r/PrizePicks/" i], a[href^="/r/dfsports/" i])',
      'article:has(a[href^="/r/CryptoCurrency/" i], a[href^="/r/Bitcoin/" i], a[href^="/r/ethereum/" i], a[href^="/r/ethtrader/" i], a[href^="/r/solana/" i], a[href^="/r/dogecoin/" i], a[href^="/r/CryptoMarkets/" i], a[href^="/r/CryptoMoonShots/" i], a[href^="/r/SatoshiStreetBets/" i], a[href^="/r/defi/" i], a[href^="/r/NFT/" i], a[href^="/r/altcoin/" i], a[href^="/r/binance/" i], a[href^="/r/CoinBase/" i], a[href^="/r/btc/" i], a[href^="/r/Ripple/" i], a[href^="/r/cardano/" i], a[href^="/r/memecoins/" i])',
    ], [
      ['article [slot="credit-bar"] span', /^\s*(Suggested for you|Because you|Similar to r\/|Popular (near|on) )/, 'article'],
      ['article', /slot ?gacor|gacor hari ini|situs (slot|gacor|togel)|link (slot|gacor)|slot (online|deposit|dana|qris|pulsa|thailand|88|777)|max ?win|(bandar|agen|prediksi|bocoran) togel|togel (online|hongkong|singapore|sgp|hk|sdy)|agen (judi|slot|bola)|daftar slot|#(slot|togel|judibola|judislot|casino|betting|gambling|sportsbetting|bettingtips)|rtp (live|slot)|scatter hitam|pragmatic play|gates of olympus|mahjong ways|sweet bonanza|starlight princess|mix parlay|parlay (hari ini|of the day|picks?)|sbobet|sv388|1xbet|22bet|bet365|dafabet|melbet|betway|mostbet|parimatch|betmgm|draftkings|fanduel|roobet|rollbit|bc\.game|(^|[^a-z])stake\.com|polymarket|kalshi|online casino|casino bonus|sportsbook|bet ?slip|betting (tips|odds|picks)|free bets|spot ?bet|bonus (deposit|new member|member baru)|garansi kekalahan|(live|crypto|kasino|casino) (casino|online)|matchbook|bookmakers?|bookies|sports ?betting|betting (sites?|apps?|exchange|promos?|bonus)|bet ?builder|odds ?boost|(no )?deposit bonus|bovada|betonline|mybookie|betfair|paddy ?power|william ?hill|ladbrokes|betfred|unibet|betsson|betano|leovegas|pokerstars|888 ?(casino|sport)|prizepicks|duelbits|gamdom|rainbet|betwinner|megapari|188bet|maxbet|(^|[^a-z0-9])(bwin|1win|12bet|m88|w88|fun88|cmd368)([^a-z0-9]|$)|prediction markets?|event contracts?|predictit|limitless exchange|myriad markets|manifold markets|hedgehog markets|smarkets|novig|prophetx|sx ?bet|xo market|opinion labs|pasar prediksi/i],
      ['article', /(^|[^a-z])(crypto(?!graph|gram|nomic|nym|sporid|zo|log)|kripto(?!graf|gram|log|n))|(^|[^a-z0-9])(bitcoins?|btc|ethereum|solana|dogecoin|litecoin|xrp|usdt|usdc|nfts?|defi|web3|okx|mexc|hodl)([^a-z0-9]|$)|[$](btc|eth|sol|bnb|doge|pepe|shib|ada)([^a-z0-9]|$)|(meme|alt|shit|stable) ?coins?([^a-z]|$)|(koin|coin) micin|blockchain|(token|coin) (presale|launch|airdrop)|airdrop (token|koin|claim|gratis)|(claim|klaim) (your |the )?airdrop|binance|coinbase|bybit|kucoin|bitget|bitfinex|indodax|tokocrypto|gate\.io|kraken\.com|metamask|(trust|phantom) wallet|hyperliquid|pump\.fun|uniswap|coinmarketcap|coingecko|(bitcoin|btc) mining|#(eth|bnb|altseason)([^a-z0-9]|$)/i],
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
      ['ytd-rich-item-renderer :is(h3, h4)', /#(aiart|aigenerated|aigenerative|aiimage|aivideo|aianimation|aigirl|aiphoto|aiinfluencer|aifilm|aislop|midjourney|stablediffusion|soraai|sora2|veo3|klingai|nanobanana|grokimagine|higgsfield|texttovideo|imagetovideo|comfyui)/i, 'ytd-rich-item-renderer'],
      ['ytd-video-renderer :is(h3, h4)', /#(aiart|aigenerated|aigenerative|aiimage|aivideo|aianimation|aigirl|aiphoto|aiinfluencer|aifilm|aislop|midjourney|stablediffusion|soraai|sora2|veo3|klingai|nanobanana|grokimagine|higgsfield|texttovideo|imagetovideo|comfyui)/i, 'ytd-video-renderer'],
      ['yt-lockup-view-model :is(h3, h4)', /#(aiart|aigenerated|aigenerative|aiimage|aivideo|aianimation|aigirl|aiphoto|aiinfluencer|aifilm|aislop|midjourney|stablediffusion|soraai|sora2|veo3|klingai|nanobanana|grokimagine|higgsfield|texttovideo|imagetovideo|comfyui)/i, 'yt-lockup-view-model'],
      ['ytm-video-with-context-renderer :is(h3, h4)', /#(aiart|aigenerated|aigenerative|aiimage|aivideo|aianimation|aigirl|aiphoto|aiinfluencer|aifilm|aislop|midjourney|stablediffusion|soraai|sora2|veo3|klingai|nanobanana|grokimagine|higgsfield|texttovideo|imagetovideo|comfyui)/i, 'ytm-video-with-context-renderer'],
      ['ytd-rich-item-renderer', /slot ?gacor|gacor hari ini|situs (slot|gacor|togel)|link (slot|gacor)|slot (online|deposit|dana|qris|pulsa|thailand|88|777)|max ?win|(bandar|agen|prediksi|bocoran) togel|togel (online|hongkong|singapore|sgp|hk|sdy)|agen (judi|slot|bola)|daftar slot|#(slot|togel|judibola|judislot|casino|betting|gambling|sportsbetting|bettingtips)|rtp (live|slot)|scatter hitam|pragmatic play|gates of olympus|mahjong ways|sweet bonanza|starlight princess|mix parlay|parlay (hari ini|of the day|picks?)|sbobet|sv388|1xbet|22bet|bet365|dafabet|melbet|betway|mostbet|parimatch|betmgm|draftkings|fanduel|roobet|rollbit|bc\.game|(^|[^a-z])stake\.com|polymarket|kalshi|online casino|casino bonus|sportsbook|bet ?slip|betting (tips|odds|picks)|free bets|spot ?bet|bonus (deposit|new member|member baru)|garansi kekalahan|(live|crypto|kasino|casino) (casino|online)|matchbook|bookmakers?|bookies|sports ?betting|betting (sites?|apps?|exchange|promos?|bonus)|bet ?builder|odds ?boost|(no )?deposit bonus|bovada|betonline|mybookie|betfair|paddy ?power|william ?hill|ladbrokes|betfred|unibet|betsson|betano|leovegas|pokerstars|888 ?(casino|sport)|prizepicks|duelbits|gamdom|rainbet|betwinner|megapari|188bet|maxbet|(^|[^a-z0-9])(bwin|1win|12bet|m88|w88|fun88|cmd368)([^a-z0-9]|$)|prediction markets?|event contracts?|predictit|limitless exchange|myriad markets|manifold markets|hedgehog markets|smarkets|novig|prophetx|sx ?bet|xo market|opinion labs|pasar prediksi/i],
      ['ytd-video-renderer', /slot ?gacor|gacor hari ini|situs (slot|gacor|togel)|link (slot|gacor)|slot (online|deposit|dana|qris|pulsa|thailand|88|777)|max ?win|(bandar|agen|prediksi|bocoran) togel|togel (online|hongkong|singapore|sgp|hk|sdy)|agen (judi|slot|bola)|daftar slot|#(slot|togel|judibola|judislot|casino|betting|gambling|sportsbetting|bettingtips)|rtp (live|slot)|scatter hitam|pragmatic play|gates of olympus|mahjong ways|sweet bonanza|starlight princess|mix parlay|parlay (hari ini|of the day|picks?)|sbobet|sv388|1xbet|22bet|bet365|dafabet|melbet|betway|mostbet|parimatch|betmgm|draftkings|fanduel|roobet|rollbit|bc\.game|(^|[^a-z])stake\.com|polymarket|kalshi|online casino|casino bonus|sportsbook|bet ?slip|betting (tips|odds|picks)|free bets|spot ?bet|bonus (deposit|new member|member baru)|garansi kekalahan|(live|crypto|kasino|casino) (casino|online)|matchbook|bookmakers?|bookies|sports ?betting|betting (sites?|apps?|exchange|promos?|bonus)|bet ?builder|odds ?boost|(no )?deposit bonus|bovada|betonline|mybookie|betfair|paddy ?power|william ?hill|ladbrokes|betfred|unibet|betsson|betano|leovegas|pokerstars|888 ?(casino|sport)|prizepicks|duelbits|gamdom|rainbet|betwinner|megapari|188bet|maxbet|(^|[^a-z0-9])(bwin|1win|12bet|m88|w88|fun88|cmd368)([^a-z0-9]|$)|prediction markets?|event contracts?|predictit|limitless exchange|myriad markets|manifold markets|hedgehog markets|smarkets|novig|prophetx|sx ?bet|xo market|opinion labs|pasar prediksi/i],
      ['yt-lockup-view-model', /slot ?gacor|gacor hari ini|situs (slot|gacor|togel)|link (slot|gacor)|slot (online|deposit|dana|qris|pulsa|thailand|88|777)|max ?win|(bandar|agen|prediksi|bocoran) togel|togel (online|hongkong|singapore|sgp|hk|sdy)|agen (judi|slot|bola)|daftar slot|#(slot|togel|judibola|judislot|casino|betting|gambling|sportsbetting|bettingtips)|rtp (live|slot)|scatter hitam|pragmatic play|gates of olympus|mahjong ways|sweet bonanza|starlight princess|mix parlay|parlay (hari ini|of the day|picks?)|sbobet|sv388|1xbet|22bet|bet365|dafabet|melbet|betway|mostbet|parimatch|betmgm|draftkings|fanduel|roobet|rollbit|bc\.game|(^|[^a-z])stake\.com|polymarket|kalshi|online casino|casino bonus|sportsbook|bet ?slip|betting (tips|odds|picks)|free bets|spot ?bet|bonus (deposit|new member|member baru)|garansi kekalahan|(live|crypto|kasino|casino) (casino|online)|matchbook|bookmakers?|bookies|sports ?betting|betting (sites?|apps?|exchange|promos?|bonus)|bet ?builder|odds ?boost|(no )?deposit bonus|bovada|betonline|mybookie|betfair|paddy ?power|william ?hill|ladbrokes|betfred|unibet|betsson|betano|leovegas|pokerstars|888 ?(casino|sport)|prizepicks|duelbits|gamdom|rainbet|betwinner|megapari|188bet|maxbet|(^|[^a-z0-9])(bwin|1win|12bet|m88|w88|fun88|cmd368)([^a-z0-9]|$)|prediction markets?|event contracts?|predictit|limitless exchange|myriad markets|manifold markets|hedgehog markets|smarkets|novig|prophetx|sx ?bet|xo market|opinion labs|pasar prediksi/i],
      ['ytm-video-with-context-renderer', /slot ?gacor|gacor hari ini|situs (slot|gacor|togel)|link (slot|gacor)|slot (online|deposit|dana|qris|pulsa|thailand|88|777)|max ?win|(bandar|agen|prediksi|bocoran) togel|togel (online|hongkong|singapore|sgp|hk|sdy)|agen (judi|slot|bola)|daftar slot|#(slot|togel|judibola|judislot|casino|betting|gambling|sportsbetting|bettingtips)|rtp (live|slot)|scatter hitam|pragmatic play|gates of olympus|mahjong ways|sweet bonanza|starlight princess|mix parlay|parlay (hari ini|of the day|picks?)|sbobet|sv388|1xbet|22bet|bet365|dafabet|melbet|betway|mostbet|parimatch|betmgm|draftkings|fanduel|roobet|rollbit|bc\.game|(^|[^a-z])stake\.com|polymarket|kalshi|online casino|casino bonus|sportsbook|bet ?slip|betting (tips|odds|picks)|free bets|spot ?bet|bonus (deposit|new member|member baru)|garansi kekalahan|(live|crypto|kasino|casino) (casino|online)|matchbook|bookmakers?|bookies|sports ?betting|betting (sites?|apps?|exchange|promos?|bonus)|bet ?builder|odds ?boost|(no )?deposit bonus|bovada|betonline|mybookie|betfair|paddy ?power|william ?hill|ladbrokes|betfred|unibet|betsson|betano|leovegas|pokerstars|888 ?(casino|sport)|prizepicks|duelbits|gamdom|rainbet|betwinner|megapari|188bet|maxbet|(^|[^a-z0-9])(bwin|1win|12bet|m88|w88|fun88|cmd368)([^a-z0-9]|$)|prediction markets?|event contracts?|predictit|limitless exchange|myriad markets|manifold markets|hedgehog markets|smarkets|novig|prophetx|sx ?bet|xo market|opinion labs|pasar prediksi/i],
      ['ytd-comment-view-model', /slot ?gacor|gacor hari ini|situs (slot|gacor|togel)|link (slot|gacor)|slot (online|deposit|dana|qris|pulsa|thailand|88|777)|max ?win|(bandar|agen|prediksi|bocoran) togel|togel (online|hongkong|singapore|sgp|hk|sdy)|agen (judi|slot|bola)|daftar slot|#(slot|togel|judibola|judislot|casino|betting|gambling|sportsbetting|bettingtips)|rtp (live|slot)|scatter hitam|pragmatic play|gates of olympus|mahjong ways|sweet bonanza|starlight princess|mix parlay|parlay (hari ini|of the day|picks?)|sbobet|sv388|1xbet|22bet|bet365|dafabet|melbet|betway|mostbet|parimatch|betmgm|draftkings|fanduel|roobet|rollbit|bc\.game|(^|[^a-z])stake\.com|polymarket|kalshi|online casino|casino bonus|sportsbook|bet ?slip|betting (tips|odds|picks)|free bets|spot ?bet|bonus (deposit|new member|member baru)|garansi kekalahan|(live|crypto|kasino|casino) (casino|online)|matchbook|bookmakers?|bookies|sports ?betting|betting (sites?|apps?|exchange|promos?|bonus)|bet ?builder|odds ?boost|(no )?deposit bonus|bovada|betonline|mybookie|betfair|paddy ?power|william ?hill|ladbrokes|betfred|unibet|betsson|betano|leovegas|pokerstars|888 ?(casino|sport)|prizepicks|duelbits|gamdom|rainbet|betwinner|megapari|188bet|maxbet|(^|[^a-z0-9])(bwin|1win|12bet|m88|w88|fun88|cmd368)([^a-z0-9]|$)|prediction markets?|event contracts?|predictit|limitless exchange|myriad markets|manifold markets|hedgehog markets|smarkets|novig|prophetx|sx ?bet|xo market|opinion labs|pasar prediksi/i],
      ['ytm-comment-renderer', /slot ?gacor|gacor hari ini|situs (slot|gacor|togel)|link (slot|gacor)|slot (online|deposit|dana|qris|pulsa|thailand|88|777)|max ?win|(bandar|agen|prediksi|bocoran) togel|togel (online|hongkong|singapore|sgp|hk|sdy)|agen (judi|slot|bola)|daftar slot|#(slot|togel|judibola|judislot|casino|betting|gambling|sportsbetting|bettingtips)|rtp (live|slot)|scatter hitam|pragmatic play|gates of olympus|mahjong ways|sweet bonanza|starlight princess|mix parlay|parlay (hari ini|of the day|picks?)|sbobet|sv388|1xbet|22bet|bet365|dafabet|melbet|betway|mostbet|parimatch|betmgm|draftkings|fanduel|roobet|rollbit|bc\.game|(^|[^a-z])stake\.com|polymarket|kalshi|online casino|casino bonus|sportsbook|bet ?slip|betting (tips|odds|picks)|free bets|spot ?bet|bonus (deposit|new member|member baru)|garansi kekalahan|(live|crypto|kasino|casino) (casino|online)|matchbook|bookmakers?|bookies|sports ?betting|betting (sites?|apps?|exchange|promos?|bonus)|bet ?builder|odds ?boost|(no )?deposit bonus|bovada|betonline|mybookie|betfair|paddy ?power|william ?hill|ladbrokes|betfred|unibet|betsson|betano|leovegas|pokerstars|888 ?(casino|sport)|prizepicks|duelbits|gamdom|rainbet|betwinner|megapari|188bet|maxbet|(^|[^a-z0-9])(bwin|1win|12bet|m88|w88|fun88|cmd368)([^a-z0-9]|$)|prediction markets?|event contracts?|predictit|limitless exchange|myriad markets|manifold markets|hedgehog markets|smarkets|novig|prophetx|sx ?bet|xo market|opinion labs|pasar prediksi/i],
      ['ytd-comment-view-model', /(\uD835[\uDC00-\uDFFF]){4}/],
      ['ytm-comment-renderer', /(\uD835[\uDC00-\uDFFF]){4}/],
      ['ytd-rich-item-renderer', /(^|[^a-z])(crypto(?!graph|gram|nomic|nym|sporid|zo|log)|kripto(?!graf|gram|log|n))|(^|[^a-z0-9])(bitcoins?|btc|ethereum|solana|dogecoin|litecoin|xrp|usdt|usdc|nfts?|defi|web3|okx|mexc|hodl)([^a-z0-9]|$)|[$](btc|eth|sol|bnb|doge|pepe|shib|ada)([^a-z0-9]|$)|(meme|alt|shit|stable) ?coins?([^a-z]|$)|(koin|coin) micin|blockchain|(token|coin) (presale|launch|airdrop)|airdrop (token|koin|claim|gratis)|(claim|klaim) (your |the )?airdrop|binance|coinbase|bybit|kucoin|bitget|bitfinex|indodax|tokocrypto|gate\.io|kraken\.com|metamask|(trust|phantom) wallet|hyperliquid|pump\.fun|uniswap|coinmarketcap|coingecko|(bitcoin|btc) mining|#(eth|bnb|altseason)([^a-z0-9]|$)/i],
      ['ytd-video-renderer', /(^|[^a-z])(crypto(?!graph|gram|nomic|nym|sporid|zo|log)|kripto(?!graf|gram|log|n))|(^|[^a-z0-9])(bitcoins?|btc|ethereum|solana|dogecoin|litecoin|xrp|usdt|usdc|nfts?|defi|web3|okx|mexc|hodl)([^a-z0-9]|$)|[$](btc|eth|sol|bnb|doge|pepe|shib|ada)([^a-z0-9]|$)|(meme|alt|shit|stable) ?coins?([^a-z]|$)|(koin|coin) micin|blockchain|(token|coin) (presale|launch|airdrop)|airdrop (token|koin|claim|gratis)|(claim|klaim) (your |the )?airdrop|binance|coinbase|bybit|kucoin|bitget|bitfinex|indodax|tokocrypto|gate\.io|kraken\.com|metamask|(trust|phantom) wallet|hyperliquid|pump\.fun|uniswap|coinmarketcap|coingecko|(bitcoin|btc) mining|#(eth|bnb|altseason)([^a-z0-9]|$)/i],
      ['yt-lockup-view-model', /(^|[^a-z])(crypto(?!graph|gram|nomic|nym|sporid|zo|log)|kripto(?!graf|gram|log|n))|(^|[^a-z0-9])(bitcoins?|btc|ethereum|solana|dogecoin|litecoin|xrp|usdt|usdc|nfts?|defi|web3|okx|mexc|hodl)([^a-z0-9]|$)|[$](btc|eth|sol|bnb|doge|pepe|shib|ada)([^a-z0-9]|$)|(meme|alt|shit|stable) ?coins?([^a-z]|$)|(koin|coin) micin|blockchain|(token|coin) (presale|launch|airdrop)|airdrop (token|koin|claim|gratis)|(claim|klaim) (your |the )?airdrop|binance|coinbase|bybit|kucoin|bitget|bitfinex|indodax|tokocrypto|gate\.io|kraken\.com|metamask|(trust|phantom) wallet|hyperliquid|pump\.fun|uniswap|coinmarketcap|coingecko|(bitcoin|btc) mining|#(eth|bnb|altseason)([^a-z0-9]|$)/i],
      ['ytm-video-with-context-renderer', /(^|[^a-z])(crypto(?!graph|gram|nomic|nym|sporid|zo|log)|kripto(?!graf|gram|log|n))|(^|[^a-z0-9])(bitcoins?|btc|ethereum|solana|dogecoin|litecoin|xrp|usdt|usdc|nfts?|defi|web3|okx|mexc|hodl)([^a-z0-9]|$)|[$](btc|eth|sol|bnb|doge|pepe|shib|ada)([^a-z0-9]|$)|(meme|alt|shit|stable) ?coins?([^a-z]|$)|(koin|coin) micin|blockchain|(token|coin) (presale|launch|airdrop)|airdrop (token|koin|claim|gratis)|(claim|klaim) (your |the )?airdrop|binance|coinbase|bybit|kucoin|bitget|bitfinex|indodax|tokocrypto|gate\.io|kraken\.com|metamask|(trust|phantom) wallet|hyperliquid|pump\.fun|uniswap|coinmarketcap|coingecko|(bitcoin|btc) mining|#(eth|bnb|altseason)([^a-z0-9]|$)/i],
      ['ytd-comment-view-model', /(^|[^a-z])(crypto(?!graph|gram|nomic|nym|sporid|zo|log)|kripto(?!graf|gram|log|n))|(^|[^a-z0-9])(bitcoins?|btc|ethereum|solana|dogecoin|litecoin|xrp|usdt|usdc|nfts?|defi|web3|okx|mexc|hodl)([^a-z0-9]|$)|[$](btc|eth|sol|bnb|doge|pepe|shib|ada)([^a-z0-9]|$)|(meme|alt|shit|stable) ?coins?([^a-z]|$)|(koin|coin) micin|blockchain|(token|coin) (presale|launch|airdrop)|airdrop (token|koin|claim|gratis)|(claim|klaim) (your |the )?airdrop|binance|coinbase|bybit|kucoin|bitget|bitfinex|indodax|tokocrypto|gate\.io|kraken\.com|metamask|(trust|phantom) wallet|hyperliquid|pump\.fun|uniswap|coinmarketcap|coingecko|(bitcoin|btc) mining|#(eth|bnb|altseason)([^a-z0-9]|$)/i],
      ['ytm-comment-renderer', /(^|[^a-z])(crypto(?!graph|gram|nomic|nym|sporid|zo|log)|kripto(?!graf|gram|log|n))|(^|[^a-z0-9])(bitcoins?|btc|ethereum|solana|dogecoin|litecoin|xrp|usdt|usdc|nfts?|defi|web3|okx|mexc|hodl)([^a-z0-9]|$)|[$](btc|eth|sol|bnb|doge|pepe|shib|ada)([^a-z0-9]|$)|(meme|alt|shit|stable) ?coins?([^a-z]|$)|(koin|coin) micin|blockchain|(token|coin) (presale|launch|airdrop)|airdrop (token|koin|claim|gratis)|(claim|klaim) (your |the )?airdrop|binance|coinbase|bybit|kucoin|bitget|bitfinex|indodax|tokocrypto|gate\.io|kraken\.com|metamask|(trust|phantom) wallet|hyperliquid|pump\.fun|uniswap|coinmarketcap|coingecko|(bitcoin|btc) mining|#(eth|bnb|altseason)([^a-z0-9]|$)/i],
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
    [['~ikiru'], [
      '.header-showcase',
      '.showcase-slot',
      'aside:has(.sticky-showcase-close)',
    ], [
    ]],
    [['~ikiru', '~komikstation', '~mgkomik', '~kiryuu', '~komikcast', '~komikindo', '~komiku', '~bacakomik', '~manhwaindo', '~westmanga', '~komikav', '~lumoskomik', '~kombatch', '~soulscans', '~noromax', '~ainzscans', '~cosmicscans', '~mangaku', '~shinigami', '~manhwalist', '~mangatale', '~doujindesu', '~manhwadesu', '~sektedoujin'], [
      'a[href^="http"]:not([href*="discord"]):not([href*="t.me/"]):not([href*="telegram"]):not([href*="trakteer"]):not([href*="saweria"]):not([href*="facebook.com"]):not([href*="whatsapp"]):not([href*="wa.me"]):not([href*="ko-fi"]):not([href*="fansku"]):not([href*="/donat"]):has(img[src*=".gif" i])',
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
  const HIDDEN = M_TEXT;
  // Instagram measures its posts while scrolling. Hiding a whole post makes the page jump, so hide what is inside it.
  const css = ['[' + HIDDEN + '],[' + M_AD + '],[' + M_REST + '],' + (ON.ig ? '[' + M_BET + '] > div' : '[' + M_BET + ']') + '{display:none!important}'].concat(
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

  // ---------------------------------------------------------------- anti-adblock (comic and streaming sites)
  const GUARD = CONFIG.fightAntiAdblock && (ON.comic || ON.stream);
  const WALL = /ad ?-?block|pemblokir iklan|(matikan|nonaktifkan).{0,40}(iklan|blocker)|(disable|turn off|pause).{0,40}(ad ?-?block|blocker)/i;

  // Cloudflare's "verify you are human" page must see an untouched browser, or it never lets you through.
  function isHumanCheck() {
    return /[?&]__cf_chl/.test(location.search) || /^just a moment/i.test(document.title) ||
      [...document.scripts].some((x) => /\/challenge-platform\/.*orchestrate/.test(x.src) || /_cf_chl_opt/.test(x.textContent));
  }
  // Runs before the page's own scripts, but only once it is clear which kind of page this is.
  function onRealPage(start) {
    const ready = () => document.body || document.querySelector('script, title');
    if (ready()) { if (!isHumanCheck()) start(); return; }
    const watch = new MutationObserver(() => {
      if (!ready()) return;
      watch.disconnect();
      if (!isHumanCheck()) start();
    });
    watch.observe(document, { childList: true, subtree: true });
  }

  if (GUARD) onRealPage(() => {
    // The Blank: stop the small inline script that loads its pop-up ads (same method as AdGuard's list).
    if (isHost('theblank.net')) {
      const create = document.createElement;
      document.createElement = function () {
        const from = document.currentScript;
        if (from && !from.src && from.textContent.includes('l.parentNode.insertBefore(s')) throw new ReferenceError('blocked ad loader');
        return create.apply(this, arguments);
      };
    }

    // Answer the well-known checks with "no ad blocker here".
    const fixed = (name, value) => {
      try { Object.defineProperty(window, name, { configurable: true, get: () => value, set() {} }); } catch (e) { /* already taken */ }
    };
    fixed('canRunAds', true);
    fixed('isAdBlockActive', false);
    function NoBlocker() {}
    Object.assign(NoBlocker.prototype, {
      onDetected() { return this; },
      onNotDetected(fn) { if (typeof fn === 'function') setTimeout(fn, 1); return this; },
      on(found, fn) { if (!found && typeof fn === 'function') setTimeout(fn, 1); return this; },
      setOption() { return this; }, check() { return true; }, clearEvent() {}, emitEvent() { return this; },
    });
    for (const n of ['FuckAdBlock', 'BlockAdBlock', 'SniffAdBlock']) fixed(n, NoBlocker);
    for (const n of ['fuckAdBlock', 'blockAdBlock', 'sniffAdBlock']) fixed(n, new NoBlocker());

    // Ads inside a sealed box (shadow DOM) are out of reach of normal rules, so put the rules inside it too.
    const attach = Element.prototype.attachShadow;
    if (attach) Element.prototype.attachShadow = function () {
      const root = attach.apply(this, arguments);
      try { applyStyles(); if (sheet) root.adoptedStyleSheets = [...root.adoptedStyleSheets, sheet]; } catch (e) { /* leave it */ }
      return root;
    };

    // Right-click and F12 keep working, so you can always inspect an ad.
    window.addEventListener('contextmenu', (e) => e.stopImmediatePropagation(), true);
    window.addEventListener('keydown', (e) => {
      if (e.key === 'F12' || (e.ctrlKey && e.shiftKey && /^[ijc]$/i.test(e.key))) e.stopImmediatePropagation();
    }, true);
    // Some sites remove the hiding rules again. Put them back.
    setInterval(applyStyles, 2000);
  });

  // Hides a "turn off your ad blocker" layer that covers the page. Never touches one with a player or a login box.
  function removeWalls() {
    if (!GUARD || !document.body) return;
    let found = false;
    for (const el of document.querySelectorAll('body > *, body > * > *')) {
      if (el.hasAttribute(M_AD) || !el.textContent || el.textContent.length > 1500 || !WALL.test(el.textContent)) continue;
      if (getComputedStyle(el).position !== 'fixed' || el.querySelector('video, iframe, input[type="password"]')) continue;
      const box = el.getBoundingClientRect();
      if (box.width * box.height < innerWidth * innerHeight * 0.3) continue;
      el.setAttribute(M_AD, '');
      found = true;
    }
    if (found) for (const el of [document.documentElement, document.body]) el.style.setProperty('overflow', 'auto', 'important');
  }

  // ---------------------------------------------------------------- hiding by text
  function applyTextRules() {
    if (!CONFIG.hideElements || !textRules.length) return;
    const found = new Set();
    for (const [selector, text, ancestor] of textRules) {
      for (const el of document.querySelectorAll(selector)) {
        const content = el.textContent;
        // Spam often uses look-alike letters, so test the plain version of the text too.
        if (!(text instanceof RegExp ? text.test(content) || text.test(content.normalize('NFKC')) : content.includes(text))) continue;
        const target = ancestor ? el.closest(ancestor) : el;
        if (target) found.add(target);
      }
    }
    // Sites reuse elements while scrolling, so show them again once the text is gone.
    for (const el of document.querySelectorAll('[' + HIDDEN + ']')) {
      // Instagram empties posts that are off screen. Showing those again would make the page jump.
      if (!found.has(el) && !(ON.ig && !el.textContent.trim())) el.removeAttribute(HIDDEN);
    }
    for (const el of found) if (!el.hasAttribute(HIDDEN)) el.setAttribute(HIDDEN, '');
  }

  // ---------------------------------------------------------------- removing ads from data
  const AD_HINT = /sponsored_data|SponsoredData|MarketplaceFeedAdStory|instream_video_ads|xdt_injected_|"ad_id"|promoted_?[mM]etadata|"promoted-|tweetdetailrelatedtweets-|who-to-follow-|"has_ai_generated_media":true|"grok_post_id":"|gen_ai_detection_method|attribution_label_text|highlighted_label|profile_bio|brand_partner|sponsor_tags|"biography"|#ai|#midjourney|#stablediffusion|#sora|#veo3|#kling|#nanobanana|#grokimagine|#higgsfield|#texttovideo|#imagetovideo|#comfyui/i;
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

  const AI_TAG = /#(aiart|aigenerated|aigenerative|aiimage|aivideo|aianimation|aigirl|aiphoto|aiinfluencer|aifilm|aislop|midjourney|stablediffusion|soraai|sora2|veo3|klingai|nanobanana|grokimagine|higgsfield|texttovideo|imagetovideo|comfyui)/i;

  function isAiMedia(node) {
    if (!CONFIG.hideAiMedia || !ON.ig || !isObject(node)) return false;
    const media = node.media || (node.explore_story && node.explore_story.media) || node;
    const found = media.gen_ai_detection_method;
    const method = isObject(found) ? found.detection_method : found;
    if (media.caption && typeof media.caption.text === 'string' && AI_TAG.test(media.caption.text)) return true;
    return (typeof method === 'string' && method !== '' && method !== 'NONE') ||
      !!(media.ai_label_info && media.ai_label_info.attribution_label_text);
  }

  // ---------------------------------------------------------------- accounts tied to betting companies
  const BET = /slot ?gacor|gacor hari ini|situs (slot|gacor|togel)|link (slot|gacor)|slot (online|deposit|dana|qris|pulsa|thailand|88|777)|max ?win|(bandar|agen|prediksi|bocoran) togel|togel (online|hongkong|singapore|sgp|hk|sdy)|agen (judi|slot|bola)|daftar slot|#(slot|togel|judibola|judislot|casino|betting|gambling|sportsbetting|bettingtips)|rtp (live|slot)|scatter hitam|pragmatic play|gates of olympus|mahjong ways|sweet bonanza|starlight princess|mix parlay|parlay (hari ini|of the day|picks?)|sbobet|sv388|1xbet|22bet|bet365|dafabet|melbet|betway|mostbet|parimatch|betmgm|draftkings|fanduel|roobet|rollbit|bc\.game|(^|[^a-z])stake\.com|polymarket|kalshi|online casino|casino bonus|sportsbook|bet ?slip|betting (tips|odds|picks)|free bets|spot ?bet|bonus (deposit|new member|member baru)|garansi kekalahan|(live|crypto|kasino|casino) (casino|online)|matchbook|bookmakers?|bookies|sports ?betting|betting (sites?|apps?|exchange|promos?|bonus)|bet ?builder|odds ?boost|(no )?deposit bonus|bovada|betonline|mybookie|betfair|paddy ?power|william ?hill|ladbrokes|betfred|unibet|betsson|betano|leovegas|pokerstars|888 ?(casino|sport)|prizepicks|duelbits|gamdom|rainbet|betwinner|megapari|188bet|maxbet|(^|[^a-z0-9])(bwin|1win|12bet|m88|w88|fun88|cmd368)([^a-z0-9]|$)|prediction markets?|event contracts?|predictit|limitless exchange|myriad markets|manifold markets|hedgehog markets|smarkets|novig|prophetx|sx ?bet|xo market|opinion labs|pasar prediksi/i;
  const BET_ORG = /(^|[^a-z0-9])(stake|stakecom|polymarket|kalshi|draftkings|dksportsbook|fanduel|fdsportsbook|bet365|betmgm|prizepicks|roobet|rollbit|rollbitcom|rainbet|rainbetcom|duelbits|gamdom|bc\.?game|betway|betfair|paddypower|william ?hill|sky ?bet|unibet|1xbet|1win|22bet|melbet|mostbet|parimatch|sbobet|dafabet|matchbook|ladbrokes|betfred|bwin|betano|betsson|bovada|spotbet|predictit|limitlessxyz|limitless exchange|myriad ?markets|smarkets|novig|prophetx|sx ?bet)([^a-z0-9]|$)/i;
  const BET_KEY = 'upb-betting-accounts';
  let bettors = new Set();
  try { bettors = new Set(JSON.parse(localStorage.getItem(BET_KEY) || '[]')); } catch (e) { /* start empty */ }

  function handleOf(u) {
    const h = (u.core && u.core.screen_name) || (u.legacy && u.legacy.screen_name) || u.screen_name || u.username;
    return typeof h === 'string' ? h.toLowerCase() : '';
  }
  const textOf = (v) => (v ? JSON.stringify(v).normalize('NFKC') : '');

  // Remembers accounts by badge or bio, and forgets them once a new bio is clean.
  function learnBettors(root) {
    let changed = false;
    const stack = [root];
    while (stack.length) {
      const o = stack.pop();
      if (!isObject(o)) continue;
      const handle = Array.isArray(o) ? '' : handleOf(o);
      if (handle) {
        const badge = textOf(o.identity_profile_labels_highlighted_label) + textOf(o.affiliates_highlighted_label);
        const bio = textOf(o.profile_bio) + textOf(o.legacy && o.legacy.description) + textOf(o.biography) + textOf(o.bio_links);
        if (BET_ORG.test(badge) || BET.test(bio)) {
          if (!bettors.has(handle)) { bettors.add(handle); changed = true; }
        } else if (badge && bio && bettors.delete(handle)) changed = true;
      }
      for (const key in o) if (isObject(o[key])) stack.push(o[key]);
    }
    if (!changed) return;
    try { localStorage.setItem(BET_KEY, JSON.stringify([...bettors].slice(-3000))); } catch (e) { /* not saved */ }
  }

  // True if the post, or a post it quotes or reposts, is by such an account or paid for by a betting company.
  function isBetting(node) {
    if (!CONFIG.hideBettingAccounts) return false;
    const stack = [node];
    while (stack.length) {
      const o = stack.pop();
      if (!isObject(o)) continue;
      if (!Array.isArray(o)) {
        const handle = handleOf(o);
        if (handle && bettors.has(handle)) return true;
        if (BET_ORG.test(textOf(o.brand_partner) + textOf(o.brand_user_results) + textOf(o.sponsor_tags))) return true;
      }
      for (const key in o) if (isObject(o[key])) stack.push(o[key]);
    }
    return false;
  }

  function isBettingEntry(e) {
    const id = isObject(e) && (e.entry_id || e.entryId);
    return typeof id === 'string' && !(e.content && e.content.items) && isBetting(e);
  }

  // Posts already on the page, or loaded in a way the data step did not see.
  function hideBettors() {
    if (!CONFIG.hideBettingAccounts || !(ON.x || ON.ig)) return;
    for (const post of document.querySelectorAll('article')) {
      if (ON.ig && !post.textContent.trim()) continue;
      const hide = [...post.querySelectorAll('a[href]')].some((a) => {
        const name = a.getAttribute('href').match(/^(?:https:\/\/(?:www\.)?(?:x|instagram)\.com)?\/([\w.]+)\/?$/);
        return name && bettors.has(name[1].toLowerCase()) && !!a.querySelector('img');
      });
      if (hide !== post.hasAttribute(M_BET)) post.toggleAttribute(M_BET, hide);
    }
  }

  const dropEntry = (e) => isBettingEntry(e) || isPromotedEntry(e) || isAiEntry(e);
  const dropEdge = (e) => isObject(e) && (isAdNode(e.node) || isAiMedia(e.node) || (ON.ig && isBetting(e.node)));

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
    try {
      if (CONFIG.hideBettingAccounts && (ON.x || ON.ig)) learnBettors(data);
      return removeAds(data);
    } catch (e) { return data; }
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
  const REST = M_REST;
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
  let firstCheck = true;
  function leaveShorts() {
    if (!CONFIG.noShorts) return;
    const path = location.pathname;
    let to = '';
    // Facebook and Instagram: only when the page is first opened, never while you are browsing.
    const first = firstCheck;
    firstCheck = false;
    if (ON.yt && /^\/shorts(\/|$)/.test(path)) {
      const id = path.split('/')[2];
      to = id ? '/watch?v=' + encodeURIComponent(id) : '/';
    } else if (first && ON.ig && /^\/reels\/?$/.test(path)) to = '/';
    else if (first && ON.fb && /^\/reel\/?$/.test(path)) to = '/';
    if (to) location.replace(to);
  }

  // ---------------------------------------------------------------- streaming sites
  // Hiding a pop-up on JalaLive can leave the page locked behind it.
  if (CONFIG.hideElements && ON.stream) {
    const unlock = document.createElement('style');
    unlock.textContent = 'body.el-popup-parent--hidden, body.van-overflow-hidden { overflow: auto !important; width: auto !important; }';
    (document.head || document.documentElement).append(unlock);
  }
  if (CONFIG.blockStreamPopups && ON.stream) {
    // The sites open their own match pages this way too, so those still work.
    const openWindow = window.open;
    window.open = function (url) {
      let own = false;
      try { const h = new URL(url, location.href).hostname; own = !!url && (h === host || STREAM.test(h)); } catch (e) { /* not a link */ }
      return own ? openWindow.apply(this, arguments) : null;
    };
  }

  // ---------------------------------------------------------------- comic sites
  // Recognises betting ads by how they look, not by address: a banner that leads to another site.
  const SAFE_LINK = /(^|\.)(discord\.(gg|com)|discordapp\.com|t\.me|telegram\.(me|org)|facebook\.com|instagram\.com|x\.com|twitter\.com|tiktok\.com|youtube\.com|youtu\.be|whatsapp\.com|wa\.me|trakteer\.id|saweria\.co|ko-fi\.com|patreon\.com|paypal\.com|google\.com|apple\.com|mangadex\.org|myanimelist\.net|anilist\.co|mangaupdates\.com)$/;
  const BET_BANNER = /gacor|slot|togel|maxwin|casino|judi|jackpot|sponsor|zeus|[a-z]{3,}(69|77|88|99|138|168|188|189|303|777)(?!\d)/i;
  // kiryuu.io and v8.kiryuu.to count as the same site.
  const siteName = (h) => h.split('.').slice(0, -1).map((p) => p.replace(/\d+/g, '')).sort((a, b) => b.length - a.length)[0] || h;

  const siteLabel = (h) => h.split('.').slice(0, -1).sort((a, b) => b.length - a.length)[0] || h;

  function leavesSite(url) {
    try {
      const u = new URL(url, location.href);
      return /^https?:$/.test(u.protocol) && siteName(u.hostname) !== siteName(host) && !SAFE_LINK.test(u.hostname);
    } catch (e) { return false; }
  }

  // An address the page links to 10 times or more is the site's own old or new address.
  let ownHosts = new Set();
  function findOwnHosts() {
    const count = {};
    for (const a of document.querySelectorAll('a[href]')) count[a.hostname] = (count[a.hostname] || 0) + 1;
    ownHosts = new Set(Object.keys(count).filter((h) => count[h] >= 10));
  }

  // Betting sites already known, plus every site a banner on this comic site has led to.
  const BAD_KEY = 'upb-ad-sites';
  const SHORTENER = /(^|\.)(cutt\.ly|bit\.ly|s\.id|tinyurl\.com|t\.ly|rebrand\.ly|shorturl\.at|linktr\.ee|heylink\.me|is\.gd)$/;
  const badHosts = new Set(['100prod.com', 'akseskaiko.cam', 'bergurukecina.fun', 'akseskdslot.net', 'kdslot2226.online', 'goid.space', 'goratu.site', 'injd.site', 'kegz.site', 'menujupenta.site', 'orangarab.fun', 'terbangrusia.site', 'wolfgacor.org', 'dash26526.site', 'spb342.vip', 'spb126.com', 'nawala.my', 'joiboy.ink', 'ketuaslotautohepi.xyz', 'menujupenta.site', 'terbangrusia.site', 'goratu.site', 'injd.site', 'seroja189.org', 'junimedclk.com', 'survey-twist.com', 'polymarket.com', 'kalshi.com', 'predictit.org', 'limitless.exchange', 'myriad.markets', 'manifold.markets', 'opinion.trade', 'predict.fun', 'sx.bet', 'augur.net', 'smarkets.com', 'matchbook.com', 'hedgehog.markets', 'novig.us', 'novig.com', 'prophetx.co', 'zeitgeist.pm', 'probable.markets', 'xo.market']);
  try { for (const h of JSON.parse(localStorage.getItem(BAD_KEY) || '[]')) badHosts.add(h); } catch (e) { /* start with the known ones */ }

  const hostOf = (url) => { try { return new URL(url, location.href).hostname; } catch (e) { return ''; } };
  function isBadHost(h) {
    for (let p = h; p.includes('.'); p = p.slice(p.indexOf('.') + 1)) if (badHosts.has(p)) return true;
    return false;
  }
  function learnBadHost(url) {
    const h = hostOf(url);
    if (!h || isBadHost(h) || ownHosts.has(h) || SHORTENER.test(h) || COMIC.test(h) || !leavesSite(url)) return;
    badHosts.add(h);
    try { localStorage.setItem(BAD_KEY, JSON.stringify([...badHosts].slice(-500))); } catch (e) { /* not saved */ }
  }

  // Follows links like /go?url=https://betting.site to the address inside them.
  function realTarget(url) {
    try {
      for (const v of new URL(url, location.href).searchParams.values()) if (/^https?:\/\//i.test(v) && leavesSite(v)) return v;
    } catch (e) { /* not a normal link */ }
    return url;
  }

  // Text links: only a known betting site, or a name that is clearly one.
  const BET_NAME = /gacor|togel|maxwin|slot|casino|judi|[a-z]{3,}(77|88|99|138|168|188|189|303|777)$/i;
  function isBetLink(url) {
    const to = realTarget(url);
    if (!leavesSite(to)) return false;
    const h = hostOf(to);
    return isBadHost(h) || (!ownHosts.has(h) && !COMIC.test(h) && BET_NAME.test(siteLabel(h)));
  }

  function isComicAd(a) {
    if (isBetLink(a.href)) return true;
    if (!leavesSite(a.href)) return /\bsponsored\b/.test(a.rel) && !!a.querySelector('img, video');
    const pics = [...a.querySelectorAll('img, video')];
    if (!pics.length) return !a.textContent.trim() && getComputedStyle(a).position === 'fixed';   // invisible click trap
    if (/\bsponsored\b/.test(a.rel) || a.querySelector('video')) return true;
    return pics.some((p) => {
      const info = [...p.attributes].filter((x) => /^(alt|title|src|data-.*src)$/.test(x.name)).map((x) => x.value).join(' ');
      const w = Number(p.getAttribute('width')) || p.naturalWidth, h = Number(p.getAttribute('height')) || p.naturalHeight;
      if (BET_BANNER.test(info + ' ' + a.hostname)) return true;
      return !ownHosts.has(a.hostname) && (/\.gif\b/i.test(info) || BET_BANNER.test(a.href) || (h > 0 && w / h >= 4));
    });
  }

  function hideComicAds() {
    if (!ON.comic || !CONFIG.blockComicAds) return;
    findOwnHosts();
    for (const a of document.querySelectorAll('a[href]:not([' + M_AD + '])')) {
      if (!isComicAd(a)) continue;
      a.setAttribute(M_AD, '');
      learnBadHost(realTarget(a.href));
      // Take the floating box around it too, with its close button, unless it holds real content.
      for (let el = a.parentElement; el && el !== document.body; el = el.parentElement) {
        if (getComputedStyle(el).position !== 'fixed') continue;
        if (![...el.querySelectorAll('a[href]')].some((x) => !x.hasAttribute(M_AD) && x.querySelector('img') && !isComicAd(x))) el.setAttribute(M_AD, '');
        break;
      }
    }
  }

  if (ON.comic && CONFIG.blockComicAds) {
    const open = window.open;
    window.open = function (url) { return url && !leavesSite(url) ? open.apply(this, arguments) : null; };
    // Clicks on an advert do nothing, even if it was added a moment ago.
    let clicked = '', clickedAt = 0;
    for (const type of ['click', 'auxclick']) {
      window.addEventListener(type, (e) => {
        const a = e.target.closest && e.target.closest('a[href]');
        if (!a) return;
        if (isComicAd(a)) { stop(e); return; }
        clicked = hostOf(a.href); clickedAt = Date.now();
      }, true);
    }
    // Stops the page from sending this tab somewhere you did not click (Brave and Chrome).
    if (window.navigation && window.navigation.addEventListener) {
      window.navigation.addEventListener('navigate', (e) => {
        const url = e.destination && e.destination.url;
        if (!e.cancelable || !url || !leavesSite(url)) return;
        const h = hostOf(url);
        const wanted = h === clicked && Date.now() - clickedAt < 5000;
        if (isBetLink(url) || (!wanted && !e.formData && !COMIC.test(h) && !ownHosts.has(h))) e.preventDefault();
      });
    }
    // Scripts that "click" a hidden link to get around pop-up blockers.
    const click = HTMLAnchorElement.prototype.click;
    HTMLAnchorElement.prototype.click = function () { if (!leavesSite(this.href)) click.call(this); };
  }

  // ---------------------------------------------------------------- Reddit scroll locks
  function unlockReddit() {
    if (ON.reddit && document.body) document.body.classList.remove('scroll-disabled', 'rpl-scroll-lock', 'scroll-is-blocked');
  }

  // ---------------------------------------------------------------- run
  let timer = 0;
  function run() {
    timer = 0;
    for (const step of [leaveShorts, applyStyles, applyTextRules, closeXPromos, sportsOnly, hideDiscoverMore, hideBettors, hideComicAds, removeWalls, unlockReddit]) {
      try { step(); } catch (e) { console.debug('[Ultimate Personal Blocker]', e); }
    }
  }
  run();
  new MutationObserver(() => { if (!timer) timer = setTimeout(run, 200); })
    .observe(document, { childList: true, subtree: true, characterData: true });
})();
