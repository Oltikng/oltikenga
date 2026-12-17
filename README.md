# Olti Kenga — project portfolio

One public portfolio, separate project repositories. Plain HTML/CSS/JavaScript, no build or npm dependencies.

## Preview
Open `index.html` locally in a browser. Search and filters work offline; case studies use `project.html?id=...`.

## Publish
1. Create (or reuse) the public repository `Oltikng/oltikng.github.io`.
2. Upload the contents of this folder to the repository root, not the ZIP or the containing folder. Keep existing unrelated repositories intact. Back up any existing portfolio before replacing files.
3. In repository Settings > Pages, choose Deploy from a branch, main, / (root), and Save.
4. Check Actions and open https://oltikng.github.io/ after successful deployment.

## Maintain the portfolio
Edit `projects.js`. Every project has a unique `id` and its own case-study URL. Copy an existing object to add another project. Categories and search update automatically. Replace the starter text with verified implementation details and actual results.

Fill in `demoUrl` with the public URL of the deployed app, and `repoUrl` with its exact public GitHub repository URL. Leave empty when unavailable or private. No fake links are shown. For a public video demo use the video URL if appropriate; rename the link text in site.js if you want to distinguish videos from live apps.

Add supporting files in a `docs/` folder and add an entry like `docs: [{label: 'Business requirements (PDF)', url: 'docs/igyft-requirements.pdf'}]`. Do not add documents containing private information, customer records, credentials, or material you lack permission to publish.

## Deployment scope
GitHub Pages hosts this static portfolio, not server-side .NET, Node.js, or SQL databases. Deploy those applications separately if you want public demos, then link them here. Use synthetic data, server-side secrets and restricted demo access where needed.

All project descriptions are starter case studies based on previously described work. Review for accuracy; proposed requirements, unverified features and next steps are not claims of completed work. No existing repositories or external demo URLs have been verified or changed.
