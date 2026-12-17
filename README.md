# ROHIT KUMAR — Interactive Terminal + Bento Grid Portfolio

Modern, responsive developer portfolio built with **HTML, CSS, and JavaScript**, featuring an interactive CLI terminal, Bento Grid architecture, Command Palette (`Ctrl+K`), live GitHub repository fetching, and **instant Telegram visitor notifications**.

---

## 1. Apni Photo Kaise Lagayein
1. Apni profile photo copy karein aur is path par save karein:
   `assets/profile.jpg`
2. Jab tak `assets/profile.jpg` add nahi hogi, portfolio automatically `assets/avatar.svg` (RK monogram) dikhayega.
3. Agar photo ka format `.png` ya koi aur naam ho, to [config.js](config.js) mein `profilePhoto` path update kar dein.

---

## 2. Telegram Visitor Alerts Setup (2-Minute Free & Secure Setup)
> **Important Security Note:** Apna Telegram Bot Token kabhi bhi direct frontend JavaScript mein mat daalein jab aap code public GitHub par daal rahe hon. Neeche diya Google Apps Script relay aapke Bot Token ko 100% private rakhta hai.

### Step A: Telegram Bot & Chat ID Banayein
1. Telegram kholein aur **@BotFather** search karein.
2. `/newbot` bhejein, apne bot ka naam aur username set karein, aur mila hua **BOT_TOKEN** copy karein.
3. Telegram par **@userinfobot** search karein, **Start** dabayein, aur apna numeric **CHAT_ID** copy karein.
4. *(Zaroori)* Apne naye bot par jaakar **Start** button ek baar zaroor dabayein taaki wo aapko message bhej sake.

### Step B: Free Google Apps Script Relay Deploy Karein
1. [script.google.com](https://script.google.com) kholein -> **New project** par click karein.
2. Purana code hata kar [setup/google-apps-script.js](setup/google-apps-script.js) ka pura code paste karein.
3. Line 22-23 mein `YOUR_BOT_TOKEN` aur `YOUR_CHAT_ID` apna daalein.
4. **Deploy** -> **New deployment** -> Type: **Web app** select karein:
   - **Execute as:** `Me`
   - **Who has access:** `Anyone`
5. **Deploy** karke permission allow karein aur **Web App URL** (`/exec` wala link) copy karein.
6. [config.js](config.js) kholein aur `telegramRelayUrl` mein wo URL paste kar dein:
   ```js
   telegramRelayUrl: "https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec",
   ```

> **Built-in Gmail Backup:** Jab tak `telegramRelayUrl` khali hai, `enableEmailFallback: true` ke karan Check-In aur Contact forms automatically aapke Gmail (`rohitbth732285@gmail.com`) par FormSubmit ke through visitor ki Name, Location, Device aur Message bhejenge. Pehli baar submit hone par Gmail mein **"Activate Form"** email par 1-click verify zaroor karein.

### Aapko Telegram Par Kya-Kya Milega?
1. **Automatic Visit Alert:** Jab koi portfolio kholega -> Approx **Location (City, Region, Country)**, **IP/ISP**, **Device/Browser**, **Screen Size**, **Referrer**, aur **IST Time**.
2. **Visitor Check-In / Message Alert:** Jab visitor apna **Name, Role, Contact, Message** (aur optional GPS location) dalega -> turant aapke Telegram par formatted alert aayega!

---

## 3. LinkedIn URL Kaise Add Karein
Jab aapka LinkedIn URL ready ho, [config.js](config.js) mein update kar dein:
```js
linkedinUrl: "https://www.linkedin.com/in/your-profile",
```

---

## 4. GitHub Par Upload & Live (GitHub Pages) Kaise Karein
Project folder mein terminal kholein aur ye commands chalayein:

```bash
git init
git add .
git commit -m "Initial portfolio with interactive terminal and Telegram alerts"
git branch -M main
git remote add origin https://github.com/rohitbth732285-droid/portfolio.git
git push -u origin main
```

**Live karne ke liye:**
1. GitHub par apni repository (`portfolio`) kholein.
2. **Settings** -> **Pages** par jayein.
3. **Source:** `Deploy from a branch` -> Branch: `main` (`/ (root)`) -> **Save** karein.
4. 1-2 minute mein aapka portfolio `https://rohitbth732285-droid.github.io/portfolio/` par live ho jayega!
