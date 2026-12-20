# Cellio.ai community build studio

Open `docs/index.html` for a quick look. For a consistent local origin and shareable project URLs, run `python -m http.server 8000 --directory docs` from this folder, then visit http://localhost:8000/. The site runs without a build process, external fonts, analytics, logins, or API keys.

## Decide where to launch

[GitHub Pages usage limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits) prohibit running an online business, e-commerce site or site primarily for facilitating commercial transactions on Pages. Use Pages only for an eligible project showcase or prototype. For the commercial Cellio.ai experience, use a host that permits your business use. Connect the same GitHub repository, set the publish directory to `docs`, leave the build command empty and configure the domain at that host. Keep the live store on Cellio Lab. All site assets use relative paths.

### GitHub Pages setup for a project showcase

1. Create a new repository, for example `cellio-ai`. Extract this archive and commit its contents, with `docs/index.html` at that precise path. Avoid an extra top-level folder. Never commit customer or supplier records.
2. In **Settings → Pages → Build and deployment**, choose **Deploy from a branch**, select **main** and **/docs**, then save. Check the Pages deployment in Actions. Verify the default address shown by GitHub, usually `https://OWNER.github.io/cellio-ai/`.
3. For a custom domain, verify ownership in the account or organization Pages settings first. Set the custom domain to `cellio.ai` in the repository's Pages settings **before** changing DNS. GitHub adds the CNAME file for branch publishing. Pull that commit before the next edit. The archive omits a fixed domain so you can test on the default address first.
4. Only when ready to move traffic, point the apex at GitHub Pages using the A records below. Point `www` to `OWNER.github.io` with a CNAME. Replace OWNER with your actual GitHub username or organization. Preserve existing email, verification and unrelated records. Review conflicting web records before replacing any. For a different host, use its DNS values instead.
5. After the DNS check and certificate issuance, enable **Enforce HTTPS**. Verify both hostnames, a direct project link ending in `#project/arm`, and mobile navigation.

| Type | Name | Destination |
| --- | --- | --- |
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | OWNER.github.io |

See GitHub's [publishing settings](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) and [domain instructions](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site).

## Try these workflows

- Choose **Atlas Robotic Arm → View project**. Switch to PETG Tough, request printing, and set quantity to three. The example estimate is C$699 before tax and shipping. Unchecking the six servos reduces it by C$270. The tool quote is separate.
- Choose **Remix project** to start a new listing from the selected parts, attribution and notes. Add a creator, tool list and an HTTPS design link. Save and export the JSON. The new listing stays in that browser until deleted or browser data is cleared.
- Use **Print Farms** to estimate the printers and filament needed for a job. The defaults give 4 printers and 14 one-kilogram spools. Use actual slicer times before relying on the result. The profiles are planning presets, not a directory of verified service providers.
- Open **Printer Studio**, choose a brand and accent colour, volume, housing, toolhead, firmware and control interface. Set the quantity and export the design brief or add it to the kit list. It describes a concept. It does not generate CAD, firmware or a machine-ready file.
- Open the bag to review or download the request. Email buttons open a draft addressed to sales@celliolab.com. The visitor must send the draft. For large lists, attach the downloaded request. Test this handoff with your mailbox before launch.

## Manage the catalogue

- `docs/catalog.js` contains ten example projects, materials, CAD rates, store and email settings. Each component row gives the name, quantity per kit and unit cost. Keep IDs unique and URL-safe. Add compressed WebP artwork under `docs/assets`. The featured IDs, component callouts, printer pricing and print service estimate live in `docs/app.js`. Update the featured section when replacing the three featured examples.
- To import reviewed projects, ask the creator for their exported JSON and permission to publish their design and assets. Review links, names, attribution, rights, images, metadata, parts and prices. Keep the complete set of approved JSON files in a private folder outside the repository. Name each file with a stable slug such as `desk-organizer.json`. Do not include personal contact information. An image can be embedded by the form or supplied as `docs/assets/community-desk-organizer.webp`.
- With Node.js 18 or later installed, run `node tools/import.cjs ../approved` from the repository root. The tool regenerates `docs/community.js` from **all** JSON files in that folder. It extracts uploaded images into the public asset directory. Review changes and remove unused images before committing. It does not remove old images automatically. Test the exported link, for example `#project/community-desk-organizer`. Use stable filenames to preserve links.
- Cards are rendered twelve at a time, and images load lazily. Search still reads the full catalogue. For a much larger collection, split the catalogue and search index, store media separately, and monitor bandwidth.
- The supplied DM Sans font files use the licence in `docs/assets/OFL.txt`.

## Before inviting real orders

Replace AI-generated concept images, sample creators, engagement counts, times, prices and unvalidated components with reviewed listings. Check availability and store links, obtain build and safety reviews, and supply tested models, circuit diagrams, assembly instructions and licence terms. Confirm your support, privacy, tax, returns, shipping and fulfillment processes.

Local drafts, bookmarks, likes and kit lists are browser-specific. There is no shared database, inventory sync, account system, payment processor, slicer or automated printer dispatch. Quote and listing requests use email. For shared community publishing, add a moderated submission service, file storage, permission checks and a catalogue API. Keep all payment and printer credentials on a server. Validate production orders before queueing jobs.

