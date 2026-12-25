# Muhammad Aman — Personal Portfolio Website

A clean, mobile-responsive personal portfolio website built with **plain HTML, CSS, and Vanilla JavaScript** (no frameworks, no build tools, and no backend required).

Its **obsidian-black and reddish-ember theme** is matched directly to the warm dramatic rim lighting in the profile portrait.

---

## 📁 Folder Structure

```text
Aman Portfoli/
├── index.html                  # Main webpage structure and content
├── style.css                   # All colors, layout, animations, and media queries
├── script.js                   # Interactive features (menu, typing effect, filters, copy)
├── README.md                   # This beginner-friendly guide
└── assets/
    ├── profile.jpg             # Profile picture shown in the Hero section
    └── Muhammad-Aman-Resume.pdf # Resume file linked to the "Download Resume" buttons
```

> **Tip for beginners:** Keep the folder names and file names exactly the same so your image and PDF links do not break.

---

## ✨ Features Included

### 1. Design & Responsiveness (`style.css`)
- **Color Theme:** Obsidian black (`#070505`) background with warm reddish-ember accents (`#e0421b`, `#f46624`, `#941f0e`) matching `assets/profile.jpg`.
- **Responsive Media Queries:** Smoothly adapts across desktop, laptop, tablet, and mobile screens:
  - `max-width: 1024px` — Tablets & small laptops
  - `max-width: 768px` — Portrait tablets & mobile navigation drawer
  - `max-width: 480px` — Compact smartphones (single-column cards & full-width buttons)
- **Simple Plain CSS:** Written directly with clear hex color codes (listed at the top of `style.css`) and simple pixel sizes — no complicated CSS variables or tricky formulas, so beginners can easily read and edit every line.
- **Accessibility Support:** Respects `prefers-reduced-motion` for users who prefer fewer animations.

### 2. Website Sections (`index.html`)
1. **Header / Navbar** — Logo, navigation links, Download Resume button, and mobile hamburger menu.
2. **Hero Section** — Greeting, name, animated role title, short bio, Call-to-Action buttons, quick contact chips, and studio portrait.
3. **About Me** — Resume summary, career goal, and key academic stats (`82%` Web Dev Exam, `71%` FSc Pre-Engineering, `3 Mo` Web Training, `2027` ADP CS Expected).
4. **Key Skills** — Filterable cards grouped into:
   - **MERN & Backend:** Featured **MERN Stack** card (`MongoDB`, `Express.js`, `React`, `Node.js`) + individual cards for **Node.js**, **Express.js**, and **MongoDB**.
   - **Frontend:** **HTML**, **CSS**, **JavaScript**.
   - **Programming:** **C Language**, **C++ Language**, **Python Basics**.
   - **Soft Skills:** **Time Management**, **Problem Solving**, **Team Work**.
5. **Education & Certificates** — Vertical timeline covering Virtual University of Pakistan (ADP CS), Peak Solutions Colleges (Web Development Training), Punjab Group of Colleges (FSc Pre-Engineering), plus an internship-readiness banner.
6. **Contact** — Direct **Email**, **Phone** (both with one-click **Copy** buttons), **Location** (`Lahore, Pakistan`), a **Download Resume** button, plus **GitHub**, **LinkedIn**, and **Instagram** icon links.
7. **Footer** — Quick navigation links and automatic copyright year.

### 3. JavaScript Features (`script.js`)
Every piece of JavaScript is written in plain, well-commented code to help beginners learn:
- **Mobile Navigation Drawer** — Opens/closes the menu on small screens; closes on link click, backdrop click, `Escape` key, or when resizing back to desktop.
- **Scroll-Spy Navigation & Sticky Header** — Adds a blurred dark header on scroll and highlights the active section link automatically.
- **Typing Role Effect** — Cycles between *Computer Science Student*, *MERN Stack Learner*, *Front-End Web Developer*, *Node.js & MongoDB Developer*, and *C++ & Python Learner*.
- **Scroll Reveal Animations** — Gently fades sections into view as you scroll down using a simple scroll position check.
- **Skill Category Filters** — Instantly shows/hides skill cards based on the selected tab (`All Skills`, `Frontend`, `MERN & Backend`, `Programming`, `Soft Skills`).
- **Copy-to-Clipboard Buttons** — Copies email or phone number and shows a short toast notification.
- **Back-to-Top Button** — Appears after scrolling down to smoothly return to the top.
- **Automatic Year** — Keeps the footer year (`© 2026`) up to date automatically.

---

## 🚀 How to Run the Portfolio on Your Computer

You do **not** need Node.js, Python, or any installation!

1. Open the folder `Aman Portfoli`.
2. Double-click **`index.html`**.
3. It will open right in your browser (Chrome, Edge, Firefox, etc.).

### Optional (Recommended for Developers)
If you use **Visual Studio Code**:
1. Open the folder in VS Code.
2. Install the **Live Server** extension by Ritwick Dey.
3. Right-click `index.html` → click **Open with Live Server**.
4. Now the page automatically refreshes every time you save a change!

---

## 🛠️ How to Customize (Step-by-Step for Beginners)

### A. Change Your Name, Summary, or Contact Details
1. Open `index.html` in VS Code or Notepad.
2. Press `Ctrl + F` (Find) to search for any text you want to change (for example, `amanmughal129@gmail.com` or `0304-6544730`).
3. Edit the text, **save** (`Ctrl + S`), and refresh your browser.

### B. Change Your Profile Picture or Resume PDF
- **New Picture:** Replace `assets/profile.jpg` with your new photo (keep the same filename `profile.jpg`).
- **New Resume:** Replace `assets/Muhammad-Aman-Resume.pdf` with your updated PDF (keep the same filename).

### C. Change the Theme Colors
Open `style.css` and check the color list right at the top of the file:
- `#070505` — Main page background (black)
- `#140d0b` — Card background (dark brown-black)
- `#e0421b` — Deep reddish accent
- `#f46624` — Bright orange-red glow accent
- `#941f0e` — Dark crimson accent

Use **Find & Replace** (`Ctrl + H`) in VS Code to replace any hex color code across `style.css` and refresh your browser!

### D. Add or Edit Skills
1. Open `index.html` and search for `02 / Key Skills`.
2. Copy any `<article class="skill-card reveal" data-category="..."> ... </article>` block.
3. Set `data-category` to `frontend`, `mern`, `programming`, or `soft` so the filter tabs work automatically.

### E. Add Your GitHub, LinkedIn & Instagram Links
In `index.html`, search for `social-links` inside the Contact section and replace the placeholder URLs with your real profiles:
- `https://github.com/YOUR-USERNAME` → Your GitHub profile link
- `https://www.linkedin.com/in/YOUR-PROFILE` → Your LinkedIn profile link
- `https://www.instagram.com/YOUR-USERNAME` → Your Instagram profile link

### F. Change the Typing Roles
Open `script.js` and edit this array near section `4. HERO TYPING ROLE ROTATOR`:
```js
const roles = [
  'Computer Science Student',
  'MERN Stack Learner',
  'Front-End Web Developer',
  'Node.js & MongoDB Developer',
  'C++ & Python Learner'
];
```

---

## 🌐 How to Publish Online for Free

### Option 1: GitHub Pages (Great for Developers)
1. Create a free account at [github.com](https://github.com).
2. Click **New Repository**, name it `portfolio` (or `YOUR-USERNAME.github.io`), and set it to **Public**.
3. Click **uploading an existing file** and upload `index.html`, `style.css`, `script.js`, `README.md`, and the `assets` folder.
4. Go to **Settings** → **Pages**.
5. Under **Branch**, select `main` and `/ (root)`, then click **Save**.
6. Wait 1–2 minutes and GitHub will give you a live link you can put on your resume!

### Option 2: Netlify Drop (Fastest Beginner Option)
1. Visit [app.netlify.com/drop](https://app.netlify.com/drop).
2. Drag and drop your entire `Aman Portfoli` folder onto the page.
3. Within seconds, your site will be live on a free URL.

---

**Built for:** Muhammad Aman (Lahore, Pakistan)  
**Email:** amanmughal129@gmail.com  
**Phone:** 0304-6544730
