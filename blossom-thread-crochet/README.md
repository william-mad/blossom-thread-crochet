# Blossom & Thread Crochet

A warm, mobile-first static website for Blossom & Thread Crochet. It showcases handmade work, sends shoppers to Etsy, accepts custom-order interest through a Google Form link, estimates prices, creates care notes, and includes a simple local-only order helper.

Everything runs with plain HTML, CSS, and JavaScript. There is no build step, backend, database, package manager, paid service, external font, or third-party dependency.

## Open it locally

1. Open the `blossom-thread-crochet` folder.
2. Double-click `index.html`.

The page works directly from your computer and does not need a local server. For the best test of clipboard features, you can also publish it with GitHub Pages as described below.

## What to customize

Search the files for `TODO` and `REPLACE_ME` to find the main placeholders.

### Brand name and text

Open `index.html` in a text editor. Search for `Blossom & Thread` and update any wording you want. The page title and search description are near the top.

### Colors

Open `styles.css`. The color palette is collected at the very top under `:root`. Change values such as `--rose`, `--sage`, `--cream`, and `--brown` to restyle the whole site.

### Products and prices

Open `script.js`. Product information is in the `products` array at the top. Each product has:

- `name`
- `category`
- `price` (use a number, or use `"Quote"`)
- `status`
- `description`
- `processing`
- `colors`
- `etsyUrl`
- `visualTheme`

The estimator prices are in the `<option>` elements inside the Price Estimator section of `index.html`. The number in `value="40"` is what the calculator uses.

### Etsy and social links

- Etsy: change `ETSY_SHOP` near the top of `script.js`, then search `index.html` for the current Etsy URL and replace every occurrence.
- Instagram: search `index.html` for `blossomthreadcrochet`.
- TikTok: search `index.html` for `https://tiktok.com/@REPLACE_ME`.
- Email: search `index.html` for `hello@example.com` and replace both the visible text and the `mailto:` address.
- Google Form: create a form, then replace every `https://forms.gle/REPLACE_ME` in `index.html` with its public link.
- Gift credit: search `index.html` for `[Your Name]`.

### Product photos

The supplied shop photos and selected short videos are already stored in `assets/` and integrated into the hero, product cards, and studio lookbook.

To add or change a product photo:

1. Put the compressed photo file inside `assets/`.
2. Give it a clear name such as `baby-blanket-pink.jpg`.
3. Add or update the `image` and `imageAlt` values on the matching product in `script.js`, for example:

   ```js
   image: "assets/baby-blanket-pink.jpg",
   imageAlt: "Pink and cream handmade baby blanket"
   ```

Products with no `image` value automatically use their themed graphic placeholder.

To change the lookbook photos or videos, edit the **Fresh from the studio** section in `index.html`. Each video uses a `poster` image that appears before playback begins.

See `assets/README.md` for recommended sizes.

## Host it free on GitHub Pages

1. Create a free GitHub account if needed.
2. Create a new repository, for example `blossom-thread-crochet`.
3. Upload the contents of this folder. `index.html` must be at the top level of the repository.
4. Open the repository’s **Settings**.
5. Choose **Pages** in the sidebar.
6. Under **Build and deployment**, select **Deploy from a branch**.
7. Choose the `main` branch and `/ (root)`, then save.
8. GitHub will show the public website address after deployment finishes.

Relative file links are used throughout, so the site works both in a GitHub Pages project subfolder and when opened directly.

## Privacy and local order data

This is a static website. It has no real login, and the Studio Tools area is not an online account. Its order list uses `localStorage`, which is browser convenience storage—not secure storage.

Do not store customer addresses, payment information, full names, private contact details, or other sensitive information. Use nicknames and simple project reminders only. Data remains in that browser until it is deleted or browser storage is cleared. It does not sync between devices and is not backed up automatically.

## Good next upgrades

- Connect a real custom-order Google Form.
- Add real, well-lit product photos.
- Buy a custom domain and connect it to GitHub Pages.
- Link every product directly to its Etsy listing.
- Add Square or Big Cartel later if an independent shop becomes useful.

## Files at a glance

- `index.html` — page content and sections
- `styles.css` — colors, layout, responsive design, and decorative details
- `script.js` — products, filters, calculator, care generator, and local order tracker
- `assets/` — future photos and visual files
