# School ERP Guide

Interactive reference document explaining **what School ERP is**, its **16 core components**, **feature tiers**, **ERP comparison matrix** (India + global), and **recommended build phases**.

Pure static site — **HTML, CSS, JavaScript only**. No npm, no build step.

## Quick start

Open `index.html` in any browser, or serve locally:

```bash
# Python
python -m http.server 8080

# Node (if npx available)
npx serve .
```

Then visit `http://localhost:8080`

## Files

| File | Purpose |
|------|---------|
| `index.html` | Page structure & sections |
| `guide.css` | Styles |
| `guide.js` | Component data, comparison matrix, interactivity |

## Push to GitHub

From this folder only:

```bash
git init
git add .
git commit -m "Add School ERP interactive guide"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/school-erp-guide.git
git push -u origin main
```

### GitHub Pages (optional)

1. Push repo to GitHub
2. **Settings → Pages → Source:** Deploy from branch `main`, folder `/ (root)`
3. Live at `https://YOUR_USERNAME.github.io/school-erp-guide/`

## Contents

- What is School ERP & who uses it
- 16 modules (SIS, Admission, Fees, Exams, etc.) with expandable details
- Standard / Differentiator / Emerging feature lists
- Comparison: Fedena, Entab, Teachmint, PowerSchool, Blackbaud, and more
- MVP → Phase 2 → Phase 3 build roadmap

## License

Use freely for learning and product planning.
