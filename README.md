# VISTRA AR Frontend Demo

Angular web demo with a 3D viewer and mobile AR launch flow powered by Google's `<model-viewer>`.

## Run locally

```bash
npm install
npm start
```

Open `http://localhost:4200`.

## Deploy to Netlify

1. Replace the old deployment with the contents of this project (or connect the updated repository).
2. Build command: `npm run build`.
3. Publish directory: `dist/vistra/browser`.
4. Make sure the deployed site is served over HTTPS.

The 3D demo model and poster are now stored locally in `src/assets/models/`, so the model itself no longer depends on a third-party model URL. The `<model-viewer>` runtime is still loaded from unpkg in `src/index.html` and therefore requires internet access.

## Try AR on iPhone

1. Open the deployed HTTPS site in Safari or Chrome on a supported iPhone.
2. Open a product and tap **View in my room**.
3. Wait until the status says the 3D model is ready.
4. Tap **View in your space** and follow the iOS Quick Look prompts.

On iOS, `<model-viewer>` can generate a USDZ version from the GLB model at AR launch when `quick-look` is included and no `ios-src` is supplied. A separate camera permission prompt is not guaranteed to appear in the browser UI; Quick Look handles the AR experience.

## Device notes

- iPhone/iPad: AR Quick Look is used on supported iOS devices.
- Android: a compatible browser and ARCore-supported device / Google Play Services for AR are required for native AR.
- Desktop: the 3D model can be inspected, but room-scale AR is generally unavailable.
- Use HTTPS in deployment. `localhost` is acceptable for local development.

## Demo model limitation

The included GLB is a locally bundled generic demo chair. It is used for all catalogue entries as a proof of concept, so it does **not** represent the actual shape or dimensions of each sofa, lamp, or table. Before a real launch, replace it with a product-specific GLB and, where appropriate, a matching USDZ asset for iOS.
