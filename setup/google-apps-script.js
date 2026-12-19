/**
 * Google Apps Script — Secure Telegram Relay for Rohit Kumar's Portfolio
 *
 * WHY USE THIS?
 * Putting your Telegram Bot Token directly in frontend JavaScript on GitHub
 * exposes it to the public. Hosting this tiny script on Google Apps Script
 * keeps your Bot Token 100% secret while giving you instant Telegram alerts!
 *
 * SETUP (Takes ~2 minutes, 100% FREE):
 * 1. Open Telegram -> search @BotFather -> send /newbot -> copy your BOT_TOKEN.
 * 2. Search @userinfobot on Telegram -> press Start -> copy your numeric CHAT_ID.
 * 3. Go to https://script.google.com -> Click "New project".
 * 4. Delete existing code and paste this entire file.
 * 5. Replace YOUR_BOT_TOKEN and YOUR_CHAT_ID below.
 * 6. Click "Deploy" -> "New deployment" -> Type: "Web app".
 *    - Execute as: "Me"
 *    - Who has access: "Anyone"
 * 7. Authorize permissions -> Copy the Web App URL (ends with /exec).
 * 8. Paste that URL into `telegramRelayUrl` inside `config.js`.
 */

const BOT_TOKEN = "9022540121:AAFRlfMUkKzmSbROR3EMKVrHXA6-pCol-dk";
const CHAT_ID = "6279837703";
const ALSO_SEND_GMAIL = true;
const GMAIL_TO = "rohitbth732285@gmail.com";

function doPost(e) {
  try {
    const raw = e && e.postData && e.postData.contents ? e.postData.contents : "{}";
    const data = JSON.parse(raw);

    let text = "";

    if (data.type === "visit") {
      text = [
        "👀 *New Portfolio Visit!*",
        "",
        `📍 *Approx Location:* ${safe(data.location)}`,
        `🌐 *IP / ISP:* ${safe(data.ip)} (${safe(data.isp)})`,
        `💻 *Device / OS:* ${safe(data.device)}`,
        `🧭 *Browser:* ${safe(data.browser)}`,
        `📐 *Screen:* ${safe(data.screen)}`,
        `🔗 *Referrer:* ${safe(data.referrer)}`,
        `🕒 *Time (IST):* ${safe(data.timestamp)}`,
      ].join("\n");
    } else if (data.type === "checkin" || data.type === "contact") {
      const heading =
        data.type === "checkin"
          ? "🤝 *Visitor Checked In (Name & Details)!*"
          : "📩 *New Portfolio Message!*";

      const lines = [
        heading,
        "",
        `👤 *Name:* ${safe(data.name)}`,
        `🏷️ *Role / Type:* ${safe(data.role)}`,
        `📧 *Contact / Email:* ${safe(data.contact)}`,
        `🏢 *Company / Org:* ${safe(data.company)}`,
        `💬 *Message:* ${safe(data.message)}`,
        `📍 *Location:* ${safe(data.location)}`,
      ];

      if (data.mapsUrl) {
        lines.push(`🗺️ *Maps Link:* ${data.mapsUrl}`);
      }

      lines.push(
        `💻 *Device:* ${safe(data.device)}`,
        `🕒 *Time (IST):* ${safe(data.timestamp)}`
      );

      text = lines.join("\n");
    } else {
      text = `🔔 *Portfolio Event:*\n\`\`\`\n${JSON.stringify(data, null, 2)}\n\`\`\``;
    }

    if (BOT_TOKEN && BOT_TOKEN !== "YOUR_BOT_TOKEN" && CHAT_ID && CHAT_ID !== "YOUR_CHAT_ID") {
      sendToTelegram(text);
    }

    if (ALSO_SEND_GMAIL && GMAIL_TO && (data.type === "checkin" || data.type === "contact")) {
      const subject = `Portfolio ${data.type === "checkin" ? "Visitor Check-In" : "Message"}: ${data.name || "Visitor"}`;
      MailApp.sendEmail(GMAIL_TO, subject, text.replace(/[*_`]/g, ""));
    }

    return ContentService.createTextOutput(
      JSON.stringify({ ok: true, message: "Delivered to Telegram" })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: String(err) })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  return ContentService.createTextOutput(
    JSON.stringify({ status: "Rohit Portfolio Telegram Relay is active." })
  ).setMimeType(ContentService.MimeType.JSON);
}

function sendToTelegram(text) {
  const url = `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`;
  const payload = {
    chat_id: CHAT_ID,
    text: text,
    parse_mode: "Markdown",
    disable_web_page_preview: true,
  };

  UrlFetchApp.fetch(url, {/**
 * Google Apps Script — Secure Telegram Relay for Rohit Kumar's Portfolio
 */

const BOT_TOKEN = "9022540121:AAFRlfMUkKzmSbROR3EMKVrHXA6-pCol-dk";
const CHAT_ID = "6279837703";
const ALSO_SEND_GMAIL = true;
const GMAIL_TO = "rohitbth732285@gmail.com";

function doPost(e) {
  try {
    const raw = e && e.postData && e.postData.contents ? e.postData.contents : "{}";
    const data = JSON.parse(raw);

    let text = "";

    if (data.type === "visit") {
      text = [
        "👀 *New Portfolio Visit!*",
        "",
        `📍 *Approx Location:* ${safe(data.location)}`,
        `🌐 *IP / ISP:* ${safe(data.ip)} (${safe(data.isp)})`,
        `💻 *Device / OS:* ${safe(data.device)}`,
        `🧭 *Browser:* ${safe(data.browser)}`,
        `📐 *Screen:* ${safe(data.screen)}`,
        `🔗 *Referrer:* ${safe(data.referrer)}`,
        `🕒 *Time (IST):* ${safe(data.timestamp)}`,
      ].join("\n");
    } else if (data.type === "checkin" || data.type === "contact") {
      const heading =
        data.type === "checkin"
          ? "🤝 *Visitor Checked In (Name & Details)!*"
          : "📩 *New Portfolio Message!*";

      const lines = [
        heading,
        "",
        `👤 *Name:* ${safe(data.name)}`,
        `🏷️ *Role / Type:* ${safe(data.role)}`,
        `📧 *Contact / Email:* ${safe(data.contact)}`,
        `🏢 *Company / Org:* ${safe(data.company)}`,
        `💬 *Message:* ${safe(data.message)}`,
        `📍 *Location:* ${safe(data.location)}`,
      ];

      if (data.mapsUrl) {
        lines.push(`🗺️ *Maps Link:* ${data.mapsUrl}`);
      }

      lines.push(
        `💻 *Device:* ${safe(data.device)}`,
        `🕒 *Time (IST):* ${safe(data.timestamp)}`
      );

      text = lines.join("\n");
    } else {
      text = `🔔 *Portfolio Event:*\n\`\`\`\n${JSON.stringify(data, null, 2)}\n\`\`\``;
    }

    if (BOT_TOKEN && BOT_TOKEN !== "YOUR_BOT_TOKEN" && CHAT_ID && CHAT_ID !== "YOUR_CHAT_ID") {
      sendToTelegram(text);
    }

    if (ALSO_SEND_GMAIL && GMAIL_TO && (data.type === "checkin" || data.type === "contact")) {
      const subject = `Portfolio ${data.type === "checkin" ? "Visitor Check-In" : "Message"}: ${data.name || "Visitor"}`;
      MailApp.sendEmail(GMAIL_TO, subject, text.replace(/[*_`]/g, ""));
    }

    return ContentService.createTextOutput(
      JSON.stringify({ ok: true, message: "Delivered to Telegram" })
    )
      .setMimeType(ContentService.MimeType.JSON)
      .setHeaders({
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "POST, GET, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type"
      });

  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: String(err) })
    )
      .setMimeType(ContentService.MimeType.JSON)
      .setHeaders({
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "POST, GET, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type"
      });
  }
}

function doGet() {
  return ContentService.createTextOutput(
    JSON.stringify({ status: "Rohit Portfolio Telegram Relay is active." })
  )
    .setMimeType(ContentService.MimeType.JSON)
    .setHeaders({
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, GET, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    });
}

function doOptions(e) {
  return ContentService.createTextOutput("")
    .setMimeType(ContentService.MimeType.TEXT)
    .setHeaders({
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, GET, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    });
}

function sendToTelegram(text) {
  const url = `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`;
  const payload = {
    chat_id: CHAT_ID,
    text: text,
    parse_mode: "Markdown",
    disable_web_page_preview: true,
  };

  UrlFetchApp.fetch(url, {
    method: "post",
    contentType: "application/json",
    payload: JSON.stringify(payload),
    muteHttpExceptions: true,
  });
}

function safe(val) {
  if (!val) return "Not provided";
  return String(val).replace(/([*_`\[])/g, "\\$1");
}
    method: "post",
    contentType: "application/json",
    payload: JSON.stringify(payload),
    muteHttpExceptions: true,
  });
}

function safe(val) {
  if (!val) return "Not provided";
  return String(val).replace(/([*_`\[])/g, "\\$1");
}

