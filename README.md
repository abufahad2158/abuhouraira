# Abu Houraira — Portfolio Source Files

এই folder/zip টা তোমার portfolio website এর সব source file। নিজে edit করতে চাইলে এই guide follow করো।

## 📁 File structure

```
abuhouraira-portfolio/
├── index.html         ← Main page (text content, links, structure)
├── css/
│   └── style.css      ← All styling (colors, layout, fonts)
├── js/
│   └── main.js        ← Animations & interactions
├── assets/
│   └── profile.jpg    ← Your photo (replace to update)
└── README.md          ← This file
```

## 🛠️ How to edit

### Option A: Text Editor দিয়ে (সবচেয়ে সহজ)

1. **VS Code** download করো: https://code.visualstudio.com/ (free)
2. এই folder টা VS Code দিয়ে open করো
3. যেকোনো ফাইলে click করো, edit করো, **Ctrl + S** press করো save করতে
4. নতুন ছবি `assets/` folder এ drag-drop করো (নাম same রাখো: `profile.jpg`)

### Option B: Notepad দিয়ে

1. যেকোনো `.html` বা `.css` ফাইলে right-click → "Open with" → Notepad
2. Edit করো → Save

## 🎯 Common edits — কোথায় কী বদলাবে

### নাম / ঠিকানা / নাম্বার বদলাতে
→ `index.html` open করো, `Ctrl + F` press করো, যেমন "01617860686" লিখে search করো
→ Replace করো নতুন নাম্বার দিয়ে

### Email বদলাতে
→ `index.html` এ "fahadabu564@gmail.com" search করো

### Photo বদলাতে
→ নতুন photo কে `profile.jpg` নামে `assets/` folder এ রাখো (পুরানোটা replace হয়ে যাবে)

### Color theme বদলাতে
→ `css/style.css` open করো
→ উপরে `:root` block খুঁজো, এই lines বদলাও:
```css
--accent-1: #7c3aed;   /* violet */
--accent-2: #ec4899;   /* pink   */
--accent-3: #06b6d4;   /* cyan   */
```
→ Color code গুলো বদলাও। Hex color picker: https://htmlcolorcodes.com/

### নতুন project add করতে
→ আমাকে বলো — আমি section বানিয়ে দিই, বা
→ `index.html` এ skills section এর পরে নতুন `<section>` block add করো (আমার সাথে কথা বলে structure বুঝে নাও)

### নতুন social link add করতে
→ `index.html` এ existing `<a class="social ...">` খুঁজো, copy করে paste করো, link বদলাও

## 🚀 কিভাবে নিজে website run করবে (local এ দেখবে)

1. **VS Code** install করো
2. **Live Server** extension install করো (VS Code এর Extensions tab এ "Live Server" search করো)
3. `index.html` এ right-click → "Open with Live Server"
4. Browser এ automatically open হবে — save করলে instant update দেখবে

## 💡 Tips

- **Save** করলে সাথে সাথে change দেখতে পাবে (Live Server দিয়ে)
- কিছু ভাঙলে **Ctrl + Z** দিয়ে undo করো
- Backups রাখো — প্রতিবার edit এর আগে folder copy করে রাখো
- **ভুল হলে আমাকে বলো** — আমি fix করে দিই, কোনো চিন্তা নাই

## 🆘 Stuck হলে?

যেকোনো সময় আমাকে বলো:
- "Hero section এ heading বদলাই দাও"
- "নতুন নাম্বার বসাই দাও"
- "Color একটু নীল করো"

আমি instant update করে দিব।