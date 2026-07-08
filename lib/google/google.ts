// lib/google.ts
import { google } from "googleapis"

export function getGoogleAuth() {
  const encoded = process.env.GOOGLE_SERVICE_ACCOUNT_JSON

  if (!encoded) {
    throw new Error("Missing env var: GOOGLE_SERVICE_ACCOUNT_JSON")
  }

  try {
    const credentials = JSON.parse(
      Buffer.from(encoded, "base64").toString("utf-8")
    )
    return new google.auth.GoogleAuth({
      credentials,
      scopes: [
        "https://www.googleapis.com/auth/drive",
        "https://www.googleapis.com/auth/spreadsheets",
      ],
    })
    // return JSON.parse(decoded)
  } catch {
    throw new Error("Failed to decode GOOGLE_SERVICE_ACCOUNT_JSON")
  }
  // const credentials = JSON.parse(process.env.GOOGLE_SERVICE_ACCOUNT_JSON!)
  // return new google.auth.GoogleAuth({
  //   credentials,
  //   scopes: [
  //     "https://www.googleapis.com/auth/drive",
  //     "https://www.googleapis.com/auth/spreadsheets",
  //   ],
  // })
}
