---
title: Must-Have Browser Plugins
date: 2026-12-05
tags: [setup]
---

I've recently ranted about user-hostile applications/companies in [[app_only]], where I mentioned browser plugins. I think this is a good point to go over some of my browser setup.

Base Browser: Firefox. Why? _Mostly_ doesn't matter. And yes, on Desktop, Laptop and Phone. It's one of the few phone browsers with installable extensions. Main benefit: [it still supports Manifest v2](https://adguard.com/en/blog/ublock-origin-disabled-chrome.html), and most ad blockers don't get their full block list in v3

Side-benefit/downside: it has more frontend issues (relevant if you frontend dev, i.e. a [long-standing gradient-rendering issue](https://bug627771.bmoattachments.org/attachment.cgi?id=9462113) only _mostly_ fixed now, [among others](https://wiki.mozilla.org/Compatibility/CommonIssues)) - as a dev that's good, because you can get ahead of user bugs, obviously it has downsides if your dev didn't test for it. They're not _super_ common, but frequently enough still.

However, most of the plugins I list have browser-independent builds anyway. I'm mostly linking their repositories where they link their different browser versions directly, otherwise their 'homepage' where they link their different browser versions.


## Absolute Essentials

These are the bare minimum I try to install before I can reasonably interact with the web, for the most part.

- [Consent-O-Matic](https://github.com/cavi-au/Consent-O-Matic) - automatically clicking through ~95% of cookie banners for me, based on my preferences
- [uBlock Origin](https://github.com/gorhill/uBlock) - my current adblocker of choice. The web has become very user-hostile, so I would recommend _any_ adblocker over none at all.
- [Vimium](https://github.com/philc/vimium) - vim-style browser navigation. if you don't know what vim is, it's not for you.

## Generally Helpful Quality of Life improvements
- [Auto Tab Discard](https://github.com/rNeomy/auto-tab-discard/) - I now have multiple browser profiles, and each of them still has too many open tabs. This causes them to at least not cost as much RAM while doing so.
- [Hover Zoom+](https://github.com/extesy/hoverzoom/) - Enlarge an image by hovering over it with your mouse.
- [UltraWideo](https://uw.wtf/) - Semi-smart video scaling adjustments. Kinda Meh and need adjustments when switching between platforms, but that way I can enjoy '21:9 in 16:9 with a black bar bottom and top' videos without the black bar, albeit in typically slightly lower resolution.
- [LanguageTool](https://languagetool.org/) - Often helped me write more grammatically correct emails etc. I've also used their API with a small python script to grammar-check some blog posts. I believe the public/free version mostly doesn't work anymore, haven't gotten around to fully self-hosting it.

## Privacy-Focused additions
- [Privacy Badger](https://privacybadger.org/) - Blocks all sorts of trackers in particular. Has substantial overlap with uBlock, but specializes in blocking trackeres, which adblockers only partially do (typically).
- [Decentraleyes](https://decentraleyes.org/) - Prevents certain invisible tracker type families with more local caching
- [Popup Blocker](https://github.com/schomery/popup-blocker/) - A little bit finnicky to set up right, sometimes interferes with payment process or login redirects.
- [Consumer Rights Wiki](https://github.com/FULU-Foundation/CRW-Extension) - Small popup informing you of the latest undisputed user-hostile activities of this company.

## Youtube-Specific

I spend more time on YouTube than I should, but regardless, I would recommend [SponsorBlock] and [DeArrow] to everyone watching youtube in general. At least try them.

For [Enhancer for YT] and [DeArrow] in particular, the goal is to reduce the existing gamification, and put back more reasonable choice in your hands.

- [SponsorBlock] - In-video AdBlock. Also allows custom & channel-based configuration to automatically skip (or not) sponsered, self-promotion, interaction reminder, recap, endcard, and other sections.
- [Enhancer for YT] - I'm using in particular the default speed control to set everything to x1.8 and controls to hide shorts entirely, as well as hiding i.e. follow-up/recommended videos.
- [DeArrow] - Crowdsourcing better titles and thumbnails on YouTube. No/much less clickbait thumbnails and more meaningful and descriptive titles.
- [Return YouTube Dislike](https://returnyoutubedislike.com/) - As it says. crowd-sourced dislike estimates, should be fairly accurate, in particular for channels/videos where substantial (>1%) parts of the community have it installed
- [YouTube Anti Translate](https://github.com/artisticfox8/yt-anti-translate) - YouTube started translating video titles, giving reduced indication of what language a video is actually in, recommending chinese, korean and other language videos, with no other dubbed audio track available, only subtitles. I believe there's an option to deactivate that now, but for a while this was not the case.

[SponsorBlock]: https://sponsor.ajay.app/
[Enhancer for YT]: https://www.mrfdev.com/enhancer-for-youtube
[DeArrow]: https://dearrow.ajay.app/

