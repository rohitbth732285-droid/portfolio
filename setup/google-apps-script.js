const BOT_TOKEN = "9022540121:AAFRlfMUkKzmSbROR3EMKVrHXA6-pCol-dk";
const CHAT_ID = "6279837703";

function doPost(e) {
  try {
    const raw = e && e.postData && e.postData.contents ? e.postData.contents : "{}";
    const data = JSON.parse(raw);

    let text = "";

    if (data.type === "visit") {
      text = [
        "👀 New Portfolio Visit!",
        "",
        "Location: " + (data.location || "Not provided"),
        "IP: " + (data.ip || "Not provided"),
        "Device: " + (data.device || "Not provided"),
        "Browser: " + (data.browser || "Not provided"),
        "Time: " + (data.timestamp || "Not provided"),
      ].join("\n");
    } else {
      text = [
        "📩 New Portfolio Message!",
        "",
        "Name: " + (data.name || "Not provided"),
        "Role: " + (data.role || "Not provided"),
        "Contact: " + (data.contact || "Not provided"),
        "Company: " + (data.company || "Not provided"),
        "Message: " + (data.message || "Not provided"),
        "Location: " + (data.location || "Not provided"),
        "Device: " + (data.device || "Not provided"),
        "Time: " + (data.timestamp || "Not provided"),
      ].join("\n");
    }

    const url = "https://api.telegram.org/bot" + BOT_TOKEN + "/sendMessage";
    UrlFetchApp.fetch(url, {
      method: "post",
      contentType: "application/json",
      payload: JSON.stringify({
        chat_id: CHAT_ID,
        text: text,
      }),
    });

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({ status: "Relay active" }))
    .setMimeType(ContentService.MimeType.JSON);
}
