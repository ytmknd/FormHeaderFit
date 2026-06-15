# Google Form Header Fit

Google Form Header Fit is a small browser-based tool for resizing and adjusting images for Google Forms header banners.

It lets you upload an image, fit it to a Google Forms-friendly `1600 x 400` canvas, fine-tune the crop or distortion, and export the result as PNG or JPEG.

## Features

- Upload an image from your computer
- Use the Google Forms header preset: `1600 x 400`
- Choose from `Crop`, `Fit`, `Stretch`, and `Manual` modes
- Adjust zoom, horizontal scale, vertical scale, and position
- Drag directly on the preview to reposition the image
- Export as PNG or JPEG
- Loads `Google Form Header.png` as the initial sample image
- Automatically shows Japanese when the browser's primary language is Japanese; otherwise shows English

## How to Use

1. Open `index.html` in a browser.
2. Click `Choose image` and select the image you want to use as a header.
3. Choose a fitting mode and adjust the preview.
4. Click `Save PNG` or `Save JPEG` to download the final header image.

No development server is required for local use. You can open `index.html` directly in your browser.

## Try It on GitHub Pages

This project is a static web app made with HTML, CSS, and JavaScript. It can be hosted directly on GitHub Pages.

Once published, the app will be available at a URL like:

```text
https://<github-username>.github.io/<repository-name>/
```

On GitHub Pages, you can try:

- Viewing the initial sample image, `Google Form Header.png`
- Uploading your own image
- Adjusting it to the Google Forms header aspect ratio
- Dragging the preview to reposition the image
- Downloading the result as PNG or JPEG
- Switching your browser's primary language to Japanese to see the Japanese UI, or using any other primary language to see the English UI

All image processing happens in your browser. Uploaded images are not sent to a server.

## Publishing with GitHub Pages

1. Open the repository on GitHub.
2. Go to `Settings` > `Pages`.
3. Under `Build and deployment`, set `Source` to `Deploy from a branch`.
4. Select the `main` branch and the `/root` folder.
5. Click `Save`.

After GitHub Pages finishes deploying, open the generated Pages URL to use the app.

## Project Structure

```text
.
- index.html
- styles.css
- app.js
- Google Form Header.png
- README.md
- LICENSE
```

## Initial Image

`Google Form Header.png` is an original copyright-safe grid image generated locally for this project.

- Size: `1600 x 400`
- Background: solid gray
- Pattern: vertical and horizontal grid lines
- No text, logos, people, or third-party assets

## License

This project is licensed under the MIT License.
