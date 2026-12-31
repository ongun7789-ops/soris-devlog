1. Create GitHub repository ongun7789-ops/soris-devlog with branch main. Upload the contents of this folder.
2. In Netlify import that repository. Build settings are supplied by netlify.toml.
3. For /admin authentication, configure GitHub OAuth for Decap CMS using Netlify's OAuth provider if available, or a compatible external OAuth proxy. GitHub connection for deployments alone does not enable CMS login. See https://decapcms.org/docs/github-backend/ . Never commit OAuth secrets.
4. Open your deployed site /admin/ and sign in. Publishing a post commits it to GitHub and triggers a Netlify rebuild.
