# Jacki Essig Personal Website

This is a static personal homepage designed for GitHub Pages.

## Files

- `index.html` - page content
- `styles.css` - visual styling
- `script.js` - small behavior helpers
- `assets/` - place images here
- `.nojekyll` - tells GitHub Pages to serve the files as-is

## What to update before publishing

### 1. Add your yoga photo

Add your photo here:

```text
assets/yoga.jpg
```

If your photo has a different filename, update this line in `index.html`:

```html
<img src="assets/yoga.jpg" alt="Jacki practicing yoga outdoors." loading="lazy" />
```

### 2. Add your YouTube video

Use the YouTube embed URL, not the normal watch URL.

Regular YouTube URL:

```text
https://www.youtube.com/watch?v=VIDEO_ID
```

Embed URL:

```text
https://www.youtube.com/embed/VIDEO_ID
```

Paste the embed URL into this line in `index.html`:

```html
data-youtube-embed=""
```

Example:

```html
data-youtube-embed="https://www.youtube.com/embed/VIDEO_ID"
```

### 3. Add your LinkedIn URL

In `index.html`, replace the LinkedIn button `href="#"` with your LinkedIn URL.

### 4. Curio Pieces link

The Curio Pieces links currently point to:

```text
https://curiopieces.com
```

Update the URL in `index.html` if needed.

## Publishing to GitHub Pages

1. Create a GitHub repository.
2. Upload all files and folders from this project into the repository root.
3. Go to repository Settings > Pages.
4. Under Build and deployment, choose Deploy from a branch.
5. Choose the `main` branch and `/root` folder.
6. Save.
7. GitHub will publish the site and provide the live URL.
