# cellio.ai

# Cellio static websites

Open START-HERE.html in the unzipped combined folder to review all three sites without a server. Keep the three domain folders next to each other. Each individual ZIP has an index.html at its root. When previewing an individual ZIP, links to the other two sites target the live domains. Browser storage on file URLs varies by browser. Test persistence on the actual hosting origin.

## Deployment

1. Back up the existing branch. Copy only the contents of the matching domain folder into the existing publishing directory for that domain. Do not upload the ZIP or the entire combined folder. If your repo publishes from docs, place index.html and its siblings inside docs. If it publishes from root, put them at the root. Preserve existing domain verification files, mail settings, DNS and unrelated repository content. The older Cellio AI download used docs.
2. No build or dependency install is needed. Keep the assets folder, settings.js, catalog.js, style.css and ui.js alongside the HTML. Commit the hidden .nojekyll file too. Each CNAME contains one production domain. Remove CNAME from temporary GitHub Pages previews on a different domain. In the GitHub Pages settings, check the configured custom domain and HTTPS status. Never point a test site at another live project's domain.
3. GitHub Pages is restricted to eligible uses. It prohibits using the service to run an online business, e-commerce or sites primarily intended to facilitate commercial transactions. This restriction can apply to quote-based sites. Use a static host permitting business use for the production store and other commercial pages. GitHub can still be your source repository. An example is a Cloudflare Pages project per repository with no framework, build command exit 0 and the output directory set to the directory containing index.html. Add the custom domain in the host dashboard and use its required DNS configuration. The CNAME file alone will not configure a third-party host. Check the host terms and test its preview address before switching live traffic.
4. Check the three HTTPS domains, mobile menu, direct links, images, forms, colour variants and downloaded lists. Send yourself a test request. Email drafts require a configured email client. A download and a copy option are available. Cross-site preview links on hosted test domains use the production URLs by default. Change settings.js on a staging copy if required.
5. Publish all three revisions together for compatibility with the new URL fragments. Roll back by reverting the deployment commit in each repository if necessary.

## Before launch

- Verify sales@celliolab.com receives mail. To change it, replace it in settings.js and index.html on each site. Domain changes also require adjusting the canonical URLs, links, sitemap, robots.txt, 404 and CNAME.
- Confirm trial prices, units, kit contents, safety, supplier permission and product photos. These are proposed catalogue entries, not verified stock or tested commercial products. The two new hero photographs are AI illustrations. The remaining artwork includes earlier concept images, CAD renders and schematic family icons. The two-wheel rover hero shows an assembled concept. R03 is only the mechanical frame kit.
- Studio includes 20 prototype plans, 10 concept examples, 5 student worksheets and 65 boards or modules. Store includes the 20 prototype entries, 65 board references including modules and kits, 20 other items and 9 existing print supply listings. The store Boards filter also includes the separately listed UNO R3. IDs are used for links, favourites and quote items. Keep them stable.
- Edit public details in catalog.js. Store and Studio share product records, and the Lab has the five material records. Update all relevant copies when you change a price or SKU. Omit price for request-only items. Keep sensitive costs, private CAD, customer lists and secret keys out of these files. Keep proof of rights and physical test results privately.
- The studio makes keyword-based suggestions. It does not call an AI service. Saved projects and drafts use browser storage on the current origin, without an account. Clearing site data erases them. It does not migrate older browser records. Quote notes are temporary. No payments, live inventory, automatic email delivery, file uploads, accounts, public posting, creator credits, analytics or cross-device sync are connected. Suppliers, controls and electronics require confirmation. Review your privacy notice before adding external services.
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
