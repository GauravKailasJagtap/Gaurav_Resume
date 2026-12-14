# Gaurav Jagtap — System Application Engineer (SAE) Resume

Interactive, zero-dependency HTML/CSS/JS resume website styled with a **PCB Precision + Semiconductor Datasheet** aesthetic. Runs identically both locally (`file://`) and hosted statically on **GitHub Pages**.

## Project Files

- `index.html` — Semantic layout, Open Graph metadata, sticky header, and structural containers.
- `styles.css` — Dark Solder-Mask (`#090D16`) and Engineering Datasheet Light (`#F8FAFC`) themes, responsive layout, and 2-page A4 `@media print` styling.
- `data.js` — Single source of truth (`window.RESUME_DATA`) containing all resume content.
- `script.js` — DOM rendering, animated PCB trace `<canvas>`, cross-filtering, modal deep-dives, clipboard toast, and theme persistence.
- `favicon.svg` — Vector IC chip favicon.
- `404.html` — Branded fallback page for mistyped GitHub Pages routes.
- `.nojekyll` — Disables Jekyll processing so GitHub Pages serves static files directly.

## Customizing Content

Edit `data.js` directly to update any role, skill, certification, or architecture card:
- **LinkedIn / GitHub links:** Uncomment and fill in the entries inside `profile.links`.
- **Profile Photo (optional):** Place an image file (e.g., `profile.jpg`) in the root folder and set `profile.avatarImage: "profile.jpg"`. Leaving it empty displays the vector `GJ // SAE` QFN package graphic.

## Hosting on GitHub Pages

1. Create a new public (or Pages-enabled) repository on GitHub (for example, `gaurav-jagtap-resume` or `<your-username>.github.io`).
2. Push this folder to GitHub:

   ```bash
   git init -b main
   git add .
   git commit -m "Initial commit: interactive SAE resume site"
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```

3. On GitHub, open your repository and go to **Settings → Pages**:
   - Under **Build and deployment → Source**, choose **Deploy from a branch**.
   - Under **Branch**, select **`main`** and folder **`/ (root)`**, then click **Save**.
4. Wait ~30–60 seconds and open your live URL:
   - Project repo: `https://<your-username>.github.io/<your-repo>/`
   - User site repo (`<your-username>.github.io`): `https://<your-username>.github.io/`
