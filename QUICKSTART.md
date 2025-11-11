# QUICK START GUIDE

## Test It Locally Right Now

1. Download the `drawing-site` folder
2. Open `index.html` in your web browser
3. It works! (Currently showing placeholder images)

## Replace Placeholders with Real Images

The site currently has placeholder images. Replace them with real step-by-step drawings:

1. Create or find step-by-step drawing images
2. Replace files in `images/cat/`, `images/flower/`, etc.
3. Keep the naming: `step1.png`, `step2.png`, etc.

## Deploy to GitHub Pages (10 minutes)

### Option 1: GitHub Website (No coding needed)

1. Go to github.com and create account (if needed)
2. Click "+" → "New repository"
3. Name: `learn-to-draw`
4. Make it PUBLIC
5. Click "Create repository"
6. Click "uploading an existing file"
7. Drag all files from `drawing-site` folder
8. Click "Commit changes"
9. Go to Settings → Pages
10. Source: "main" branch → Save
11. Wait 2 minutes
12. Visit: `https://YOUR-USERNAME.github.io/learn-to-draw/`

### Option 2: Command Line (For developers)

```bash
cd drawing-site
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/learn-to-draw.git
git push -u origin main
```

Then enable Pages in repository settings.

## Add More Drawings

1. Create a new folder: `images/dinosaur/`
2. Add step images: `step1.png`, `step2.png`, etc.
3. Edit `tutorials.js` and add:

```javascript
dinosaur: {
    title: "How to Draw a Dinosaur",
    steps: [
        { image: "images/dinosaur/step1.png", text: "Draw an oval body" },
        { image: "images/dinosaur/step2.png", text: "Add a long neck" },
        // ... more steps
    ]
}
```

4. Edit `index.html` and add:

```html
<div class="drawing-card" data-tutorial="dinosaur">
    <h3>Dinosaur</h3>
    <div class="icon">🦕</div>
</div>
```

## Where to Get Drawing Images

- **Draw yourself**: Use paper → scan/photo
- **AI Generate**: Use DALL-E, Midjourney with prompt "step-by-step drawing tutorial for [subject]"
- **Screenshot tutorials**: Find YouTube drawing tutorials, screenshot each step
- **Drawing apps**: Use Procreate/Sketchbook, save after each step

## Need Help?

Check the full `README.md` for detailed instructions!

---

Your site URL will be:
`https://YOUR-GITHUB-USERNAME.github.io/learn-to-draw/`

Share this with your kid on their iPad! 🎨
