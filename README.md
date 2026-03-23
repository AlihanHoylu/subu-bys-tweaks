# BYS Extensions

A collection of Chrome extensions for the **SUBU BYS** (Sakarya Uygulamalı Bilimler Üniversitesi) student portal. Each extension adds a small quality-of-life improvement to the portal experience.

---

## Extensions

### 1. [bys-announcement-search](./bys-announcement-search/) — Duyuru Arama
Adds a real-time search bar above the announcement list so you can quickly filter by course name, instructor, or topic.

**Features:**
- Live filtering as you type
- Clear button and result counter
- No configuration needed — works automatically

---

### 2. [bys-backgroung-image](./bys-backgroung-image/) — Giriş Ekranı Özelleştirme
Customizes the BYS login page with a custom background image or solid color, and optionally simplifies the login form.

**Features:**
- Set a custom background image URL or pick a solid color
- Live preview in the popup
- Optional: hide "Remember Me", e-Devlet/Google buttons, and other form clutter
- Settings saved locally and persist across sessions

---

### 3. [bys-heart-extension](./bys-heart-extension/) — Ders Adı & Kalp İkonları
Shows the course name (ders adı) as a badge on each announcement and replaces user icons with pink heart icons.

**Features:**
- Injects course name badges pulled from Vue component data
- Replaces announcement icons with animated pink hearts
- No configuration needed

---

### 4. [bys-hide-gpa](./bys-hide-gpa/) — Not Ortalamasını Gizle
Toggles the semester GPA chart on the dashboard and reorganizes the layout when it's hidden.

**Features:**
- Simple on/off toggle in the popup
- When hidden, the announcement column expands to full width
- Layout is fully restored when re-enabled
- State persists across tabs and sessions

---

### 5. [bys-profile-photo](./bys-profile-photo/) — Profil Fotoğrafı
Replaces or removes the profile photo shown in the BYS portal header.

**Features:**
- Three modes: Default / Custom URL / Remove
- Circular preview in the popup
- Works across all BYS subdomains (ogrenci, mezun, main)
- Settings saved locally

---

## Installation

These extensions are not published to the Chrome Web Store. Install them manually:

1. Open Chrome and navigate to `chrome://extensions`
2. Enable **Developer mode** (top right toggle)
3. Click **Load unpacked**
4. Select the folder of the extension you want to install (e.g. `bys-announcement-search`)
5. Repeat for each extension you want

---

## Compatibility

All extensions target **SUBU BYS** (`*.bys.subu.edu.tr`) — Sakarya Uygulamalı Bilimler Üniversitesi — and are built with **Manifest V3**.

---

## Contributing

Pull requests are welcome. If you find a bug or have a feature request, open an issue.

---

If this helped you, leave a ⭐ — it means a lot!
