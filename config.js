/**
 * Portfolio Configuration — Rohit Kumar
 * Edit values below anytime without touching the main codebase.
 */
window.PORTFOLIO_CONFIG = {
  // 1. Profile photo path (drop your photo as "assets/profile.jpg" or update path below)
  profilePhoto: "assets/profile.jpg",
  fallbackPhoto: "assets/avatar.svg",

  // 2. Social & Contact Links
  githubUsername: "rohitbth732285-droid",
  githubUrl: "https://github.com/rohitbth732285-droid",
  // Add your LinkedIn profile URL here once ready (e.g., "https://www.linkedin.com/in/your-handle")
  linkedinUrl: "",
  email: "rohitbth732285@gmail.com",
  instagramUrl: "https://instagram.com/rohit.dynasty_",

  // 3. Telegram Notification Relay URL (RECOMMENDED & SAFE FOR GITHUB PAGES)
  // Deploy setup/google-apps-script.js as a Google Apps Script Web App and paste its URL below.
  // Keeping your Telegram Bot Token in Google Apps Script ensures nobody on GitHub can steal it.
  telegramRelayUrl: "",

  // Zero-secret Email Backup (FormSubmit): if telegramRelayUrl is empty, Check-In & Contact
  // forms automatically send visitor Name, Location, Device & Message to your Gmail above.
  // (First submission triggers a 1-time "Activate Form" confirmation email in your Gmail.)
  enableEmailFallback: true,

  // 4. Visitor Telemetry & Welcome Handshake Settings
  // Automatically sends approximate location (IP city/country) + device info once per browser session
  enableAutoVisitPing: true,

  // Shows a sleek, non-intrusive "Visitor Handshake" prompt after a few seconds if visitor hasn't checked in yet
  enableAutoWelcomePrompt: true,
  welcomePromptDelayMs: 6500,

  // Fetch live public repositories from GitHub API
  fetchLiveGithubRepos: true,
};
