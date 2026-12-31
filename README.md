# Cellio static websites

For the individual site, open index.html. In the combined download, open START-HERE.html to review all three sites without a server. Keep the three domain folders next to each other. Each individual ZIP has an index.html at its root. When previewing an individual ZIP, links to the other two sites target the live domains. Browser storage on file URLs varies by browser. Test persistence on the actual hosting origin.

## Deployment

1. Back up the existing branch. Copy only the contents of the matching domain folder into the existing publishing directory for that domain. Do not upload the ZIP or the entire combined folder. If your repo publishes from docs, place index.html and its siblings inside docs. If it publishes from root, put them at the root. Preserve existing domain verification files, mail settings, DNS and unrelated repository content. The older Cellio AI download used docs.
2. No build or dependency install is needed. Keep the assets folder, settings.js, catalog.js, style.css, impact.css, brand.css, ui.js and Studio’s workspace.js alongside the HTML. Commit the hidden .nojekyll file too. Each CNAME contains one production domain. Remove CNAME from temporary GitHub Pages previews on a different domain. In the GitHub Pages settings, check the configured custom domain and HTTPS status. Never point a test site at another live project's domain.
3. GitHub Pages is restricted to eligible uses. It prohibits using the service to run an online business, e-commerce or sites primarily intended to facilitate commercial transactions. This restriction can apply to quote-based sites. Use a static host permitting business use for the production store and other commercial pages. GitHub can still be your source repository. An example is a Cloudflare Pages project per repository with no framework, build command exit 0 and the output directory set to the directory containing index.html. Add the custom domain in the host dashboard and use its required DNS configuration. The CNAME file alone will not configure a third-party host. Check the host terms and test its preview address before switching live traffic.
4. Check the three HTTPS domains, mobile menu, direct links, images, forms, colour variants and downloaded lists. Send yourself a test request. Email drafts require a configured email client. A download and a copy option are available. Cross-site preview links on hosted test domains use the production URLs by default. Change settings.js on a staging copy if required.
5. Publish all three revisions together for compatibility with the new URL fragments. Roll back by reverting the deployment commit in each repository if necessary.

## Support edition

- Read the Cellio story at celliolab.com/#about and service terms at #promise. The service promise covers fit advice before an order, help with first use and ongoing operational troubleshooting for the quoted build. Confirm staffing, supported products, scope, duration, the appointment process, response expectations and any special engineering fees before launch. Write these terms into each quote. Set up an owner for follow-ups. Email requests are prepared locally. A live appointment needs an explicit reply and scheduling.
- Check the new routes in Studio — #workspace/E01, #support, #login, #signup and #community. Guest workspace, debug log, next steps and email preparation work without online services. To enable accounts, saved cloud copies, support chat, staff inbox and shared discussions see cellio.ai/STUDIO-SETUP.md and supabase-setup.sql. The two optional hosted files are included in the Studio archive only and do not have to be served. No account service is configured in the download.
- Before uploading to a public repository, review PHOTO-SOURCES.html in the Store or Studio folder. The 85 third-party thumbnails in assets/photos are preview references. Exact model, bundle contents and commercial use rights need review. Attribution does not grant permission. Replace these with authorized photos in BOTH folders, update the corresponding source links in catalog.js and revise the register. If rights are pending, set showReferencePhotos to false in BOTH settings.js files and exclude both assets/photos folders and PHOTO-SOURCES.html from public uploads. The store then uses the existing schematic artwork and the finder lists board names. This switch only hides images, it does not remove files.
- In the new workspace, record a blocked test using an example observation. Select Get help for this build and check your observation appears in the editable email draft. Verify the sender email app opens and the support inbox can receive test requests. Review staff procedures for following up and sharing lessons only with permission.

## Before launch

- Verify sales@celliolab.com receives mail. To change it, replace it in settings.js and index.html on each site. Domain changes also require adjusting the canonical URLs, links, sitemap, robots.txt, 404 and CNAME.
- Confirm trial prices, units, kit contents, safety, supplier permission and product photos. These are proposed catalogue entries, not verified stock or tested commercial products. The two hero images are AI illustrations. Cellio project visuals are CAD renders and concepts. Catalogue thumbnails include third-party reference photos, some showing a related version or one part in a pack. The two-wheel rover hero shows an assembled concept. R03 is only the mechanical frame kit.
- Studio includes 20 prototype plans, 10 concept examples, 5 student worksheets and 65 boards or modules. Store includes the 20 prototype entries, 65 board references including modules and kits, 20 other items and 9 existing print supply listings. The store Boards filter also includes the separately listed UNO R3. IDs are used for links, favourites and quote items. Keep them stable.
- Edit public details in catalog.js. Store and Studio share product records, and the Lab has the five material records. Update all relevant copies when you change a price or SKU. Omit price for request-only items. Keep sensitive costs, private CAD, customer lists and secret keys out of these files. Keep proof of rights and physical test results privately.
- Local matching and next-step suggestions use rules. There is no connected AI model, live inventory, checkout, automatic email delivery, hardware telemetry, file upload or creator payout. Local drafts, quote lists and workspaces depend on browser storage. Read the Studio setup guide for hosted features and privacy requirements.
- To compare demand, save incoming quote IDs and SKU quantities in your own private records. Track conversion to paid orders by division, not just page views.

## Quick checks

- Lab school preset with 24 prints of 65 g, 10% allowance, two printers and 90 minutes per print should show 1.716 kg, 2 spools and 18.0 hours.
- Studio #project/E01 opens the gear experiment. A 360 degree small-gear turn corresponds to a 180 degree turn in the opposite direction. The model is an illustration of the ratio, not a tooth manufacturing profile.
- Store #item/pla/3 opens three spools. Three PLA Core spools and one five-spool pack total an estimated C$149.96. Adding a quote-only board should keep the priced subtotal and show one unpriced line.
- Open the Studio board finder, search for AMOLED-1.64 and open the Store item. A new project mentioning a rover shows related component examples.

## Hosting references

- https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits
- https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
- https://developers.cloudflare.com/pages/framework-guides/deploy-anything/
