# Weather and Climate Drag-and-Drop Activity

This folder contains a standalone HTML/CSS/JavaScript learning activity rebuilt from an H5P drag-and-drop interaction.

## Preview locally

Open `index.html` in a browser. For the most reliable preview, serve the folder through a local web server.

## Publish with GitHub Pages

1. Create a new GitHub repository.
2. Upload `index.html`, `styles.css`, `script.js`, and the `assets` folder to the repository root.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the `main` branch and `/ (root)`, then save.
6. GitHub will provide the public Pages URL.

## Embed in Canvas

In the Canvas HTML editor, use an iframe like this, replacing the example URL:

```html
<iframe
  src="https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/"
  title="Weather and climate: strong and weak indicators sorting activity"
  width="100%"
  height="1100"
  style="border:0;"
  loading="lazy"
  allowfullscreen>
</iframe>
```

Canvas may strip iframe code unless the Pages domain is permitted by your institution. The activity can also be linked directly.

## Accessibility features

- Every draggable card also has a category menu, so dragging is optional.
- Keyboard-visible focus indicators.
- Screen-reader status announcements.
- Responsive single-column layout on narrow screens.
- Text feedback does not rely on color alone.
- Reduced-motion preference is respected.
