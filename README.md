# Learn to Draw - Step-by-Step Drawing Tutorials

A simple, kid-friendly website for learning to draw step-by-step. Perfect for iPads!

## Features

- Simple, touch-friendly interface
- Step-by-step visual progression
- Swipe left/right to navigate on iPad
- Keyboard shortcuts for desktop
- Fully responsive design

## Project Structure

```
drawing-site/
├── index.html          # Main HTML file
├── style.css           # All styling
├── app.js              # Main application logic
├── tutorials.js        # Tutorial data configuration
├── images/             # Tutorial images
│   ├── cat/
│   │   ├── step1.png
│   │   ├── step2.png
│   │   └── ...
│   ├── flower/
│   ├── smiley/
│   └── star/
└── README.md
```

## Setup Instructions

### 1. Get Your Drawing Images

You need step-by-step images for each tutorial. You can:
- Draw them yourself and scan/photograph
- Use AI tools (DALL-E, Midjourney) to generate step-by-step tutorials
- Screenshot online drawing tutorials
- Use drawing apps (Procreate, etc.) and save after each step

**Image Requirements:**
- Format: PNG or JPG
- Naming: `step1.png`, `step2.png`, `step3.png`, etc.
- Size: Around 500-800px wide works great
- Each step should show ALL previous steps plus the new addition

### 2. Add Images to Project

Place images in the appropriate folders:
```
images/cat/step1.png
images/cat/step2.png
images/cat/step3.png
...
```

### 3. Add New Tutorials (Optional)

To add a new drawing tutorial:

1. Create a folder in `images/`: `images/dinosaur/`
2. Add step images to that folder
3. Add tutorial data to `tutorials.js`:

```javascript
dinosaur: {
    title: "How to Draw a Dinosaur",
    steps: [
        {
            image: "images/dinosaur/step1.png",
            text: "Draw an oval for the body"
        },
        {
            image: "images/dinosaur/step2.png",
            text: "Add a long neck"
        },
        // ... more steps
    ]
}
```

4. Add a card in `index.html`:

```html
<div class="drawing-card" data-tutorial="dinosaur">
    <h3>Dinosaur</h3>
    <div class="icon">🦕</div>
</div>
```

## Deploy to GitHub Pages

### Step 1: Create GitHub Repository

1. Go to [GitHub](https://github.com) and sign in
2. Click "New repository"
3. Name it: `learn-to-draw` (or whatever you prefer)
4. Make it Public
5. Click "Create repository"

### Step 2: Upload Files

**Option A - Using GitHub Website (Easiest):**

1. On your repository page, click "uploading an existing file"
2. Drag all files and folders into the upload area
3. Click "Commit changes"

**Option B - Using Git (Command Line):**

```bash
cd drawing-site
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/learn-to-draw.git
git push -u origin main
```

### Step 3: Enable GitHub Pages

1. Go to your repository settings
2. Click "Pages" in the left sidebar
3. Under "Source", select "main" branch
4. Click "Save"
5. Wait 1-2 minutes for deployment

Your site will be live at:
```
https://YOUR-USERNAME.github.io/learn-to-draw/
```

## Testing Locally

To test before deploying:

1. Open `index.html` directly in your browser, OR
2. Use a local server:
   ```bash
   # Python 3
   python -m http.server 8000
   
   # Then visit: http://localhost:8000
   ```

## Usage

### For Kids:
- Tap a picture to start learning
- Tap "Next" to see the next step
- Swipe left/right to navigate
- Tap "Back to Menu" to choose another picture

### Keyboard Shortcuts:
- `←/→` or `↑/↓` - Previous/Next step
- `Space` - Next step
- `Escape` - Back to menu

## Customization

### Change Colors:
Edit `style.css` and modify the gradient or button colors:

```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

### Change Font:
Edit the `body` font-family in `style.css`

### Add More Tutorials:
Follow the instructions in "Add New Tutorials" section above

## Browser Support

- ✅ Safari (iOS/iPad)
- ✅ Chrome
- ✅ Firefox
- ✅ Edge

## Tips

- Keep step instructions simple and short
- Make sure each image shows cumulative progress
- Test on an iPad before showing your kid
- Consider adding sound effects or animations for more engagement

## License

Free to use and modify for personal use.

---

Made with ❤️ for kids learning to draw!
