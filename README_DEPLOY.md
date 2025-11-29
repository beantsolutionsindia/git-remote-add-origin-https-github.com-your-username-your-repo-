
# Deployment & Integration Guide (Detailed)
## 1) Quick local preview
- Unzip the package and open index.html in a browser to preview.

## 2) Push to GitHub (commands)
Assuming you have git installed and a GitHub account:
1. Create a new repository on GitHub (do NOT initialize with README). Copy the repo URL (REMOTE-URL).
2. In your project folder (where index.html is), run:
   git init
   git add .
   git commit -m "Initial commit - HENEX demo site"
   git branch -M main
   git remote add origin REMOTE-URL
   git push -u origin main

(If prompted for credentials, use your GitHub username and personal access token for HTTPS, or set up SSH keys.)

## 3) GitHub Pages
- Go to your repo Settings -> Pages -> Build and deployment -> Source: select 'main' branch and '/' (root).
- Save. Your site will be published at https://<username>.github.io/<repo>/ within minutes.

Official doc: https://docs.github.com/en/pages

## 4) Netlify (drag & drop)
- Go to https://app.netlify.com/drop and drag the unzipped folder (ensure index.html is in root).
- Netlify will deploy and give you a live URL.
Netlify docs: https://docs.netlify.com/deploy/create-deploys/

## 5) Wix Integration (two options)
A) Embed via iframe
- Host the site (GitHub Pages or Netlify), then in the Wix Editor add 'Embed' -> 'HTML iframe' and paste the URL.
B) Native Wix rebuild (recommended for SEO)
- Create a 'Products' collection in Wix Content Manager.
- Use provided backend importProducts.jsw and frontend snippet to import products.json.
- For inquiries, use sendgrid_example.jsw (store API key in Wix Secrets Manager as 'SENDGRID_API_KEY').

## 6) Importing remote images into Wix Media Manager (advanced)
Wix provides a Media API with importFile() to import images from a URL into the Media Manager programmatically. See Wix docs for 'importFile' in wix-media-backend. After importing you can attach the media to collection items.

Wix Media docs: https://dev.wix.com/docs/velo/apis/wix-media-backend/media-manager/import-file

