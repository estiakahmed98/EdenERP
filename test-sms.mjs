import { loadEnvFile } from "node:process";

async function sendTestSms() {
  loadEnvFile(new URL("./.env", import.meta.url));
  const apiKey = process.env.SMS_API_KEY?.trim();
  const to = process.env.SMS_TEST_NUMBER?.trim();

  if (!apiKey || !to) {
    throw new Error("Set SMS_API_KEY and SMS_TEST_NUMBER in .env.");
  }
  if (!/^\+?\d+$/.test(to)) {
    throw new Error("SMS_TEST_NUMBER must contain a single phone number.");
  }

  const body = new FormData();
  body.set("api_key", apiKey);
  body.set("to", to);
  body.set("msg", "EdenERP: This is a test SMS.");

  const response = await fetch("https://api.sms.net.bd/sendsms", {
    method: "POST",
    body,
    redirect: "error",
  });
  const raw = await response.text();
  console.log("API response:", raw.replaceAll(apiKey, "[REDACTED]"));
  if (!response.ok) throw new Error(`HTTP ${response.status}`);

  let result;
  try {
    result = JSON.parse(raw);
  } catch {
    throw new Error("Expected a JSON response from SMS.net.bd.");
  }
  if (result?.error !== 0 && result?.error !== "0") {
    throw new Error("SMS.net.bd did not confirm success. Check the response above.");
  }
  console.log("Success: true");
}

if (import.meta.main) {
  try {
    await sendTestSms();
  } catch (error) {
    console.error("Success: false");
    console.error("Error:", error.message);
    process.exitCode = 1;
  }
}
