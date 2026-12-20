# Samrat Magazine 2027

A responsive, static magazine website built with plain HTML, CSS and JavaScript.

## Folder structure

- `index.html` — website content and page structure
- `css/style.css` — design and responsive layout
- `js/main.js` — search, filters and mobile navigation
- `js/magazines.js` — monthly PDF links and publication status
- `assets/samrat-magazine-cover.webp` — your supplied magazine cover
- `pdfs/` — place your 2027 magazine PDFs here

## Add a monthly PDF

1. Put the PDF inside the `pdfs` folder. Example: `pdfs/january-2027.pdf`.
2. Open `js/magazines.js`.
3. Find January and update it like this:

```js
{ month: "January", number: "01", pdf: "pdfs/january-2027.pdf", available: true },
```

4. Save and upload the updated website. Repeat for each month.

The Read PDF and Download links become active when `available` is `true` and a PDF path is provided.

## Publish the website

Upload the complete `samrat-magazine-2027` folder contents to your hosting account's public web directory (often named `public_html`). Keep the folder structure unchanged.

You can also host this static site on GitHub Pages, Netlify or similar static hosting.

## Customize

- Change the contact email in `index.html` from `hello@samrattayade.com` to your preferred address.
- Update the About section and topics to match each magazine edition.
- Replace the cover image in `assets/` if you create a new cover.

No backend, database, framework, or build process is required.
