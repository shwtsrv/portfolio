# Shashwat Srivastava: Portfolio

My personal portfolio: a dark, animated single-page site about what I study, the languages I use and how far I am through my degree.

I'm a BTech CSE Core student at SRM KTR, Chennai (2026-2030).

## What's on the page

- **Intro:** my name drawn as glowing heat letters that react to the mouse
- **About:** a rainy window that pulls back into a room, then dives into the laptop screen
- **Journey:** Scratch blocks that turn into a Java file, then into the languages I use
- **Skills:** every language says hello in its own code
- **Semesters:** an eight-floor building, one floor for each semester, with its courses inside
- **Contact:** a foggy window you can wipe clean, with my links and a message form

## Built with

- HTML, CSS and JavaScript, with no framework and no build step
- [GSAP](https://gsap.com) and ScrollTrigger for the scroll animations
- WebGL for the heat letters, and Canvas and SVG for the rain, skyline and illustrations
- Clash Display, General Sans and JetBrains Mono for the type

It works on phones and desktops, can be used with a keyboard, and shows a calmer version to visitors who ask for reduced motion.

## Run it on your computer

```
git clone https://github.com/shwtsrv/portfolio.git
cd portfolio
python -m http.server 5173
```

Then open `http://localhost:5173`. An internet connection is needed for the fonts and GSAP.

## Files

| File | What it does |
|---|---|
| `index.html` | The page and its text |
| `style.css` | Colours, layout and small animations |
| `script.js` | Scroll scenes, drawings and interactions |

Personal details, languages and courses are in the `CONFIG` block at the top of `script.js`. Changing `completedSemesters` there updates the building and the counter.

## Contact

- Email: [shshwt.srv@gmail.com](mailto:shshwt.srv@gmail.com)
- GitHub: [shwtsrv](https://github.com/shwtsrv)
- Instagram: [sh.shwt](https://www.instagram.com/sh.shwt/)
