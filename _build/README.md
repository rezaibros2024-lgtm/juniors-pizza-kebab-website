# Looking after the website

This folder is not published. GitHub Pages skips folders that start with an underscore.

## Change a price or menu item
1. Edit the menu in `index.html`. It is the only menu.
2. Run `node _build/build.mjs` to update the other pages.
3. Commit and push. If step 2 is missed, the pages still correct their prices on screen when they load.
   A renamed item needs its new name in `_build/pages.mjs` too; the build stops and says which one.

DoorDash, Uber Eats and Epos prices are separate and need changing there.

## Change the wording on a page
Edit `_build/pages.mjs`, then run the build. Do not edit `pizza-cheltenham/index.html` and the others directly.

## Google Search Console (free)
1. Go to search.google.com/search-console and add `https://juniorspizzakebab.com.au/` as a "URL prefix" property.
2. Choose "HTML tag" and paste the tag into `index.html` under the "Google Search Console" comment. Push, then press Verify.
3. Open Sitemaps and submit `sitemap.xml`.

## Google Analytics 4 (free, optional)
1. Create a web data stream at analytics.google.com and copy the Measurement ID (starts with `G-`).
2. Paste it between the quotes of `GA4_ID` at the top of `site.js` and push.
3. Google requires a privacy notice on sites that use Analytics, so add one first.

Events: call_click, pickup_order_click, delivery_click, directions_click, loyalty_click, view_menu_click,
menu_view, menu_category_click, menu_item_open, basket_open, message_order_click.
Each records the click, not whether the call, order or signup was finished.

## Undo
`git revert <commit>` and push, or use Revert on GitHub.
