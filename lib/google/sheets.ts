// lib/sheets.ts
import { google } from "googleapis"
import { getGoogleAuth } from "./google"

export class GoogleSheetsError extends Error {
  constructor(
    message: string,
    public readonly cause?: unknown
  ) {
    super(message)
    this.name = "GoogleSheetsError"
  }
}

function handleGoogleError(error: unknown, context: string): never {
  const message = error instanceof Error ? error.message : JSON.stringify(error)

  if (
    message.includes("storageQuotaExceeded") ||
    message.includes("storage quota")
  ) {
    throw new GoogleSheetsError(
      "Google Drive storage quota exceeded. Free up space or upgrade the service account's storage.",
      error
    )
  }
  if (message.includes("File not found") || message.includes("notFound")) {
    throw new GoogleSheetsError(
      "Drive folder not found. Check GOOGLE_DRIVE_FOLDER_ID and ensure the service account has Editor access.",
      error
    )
  }
  if (
    message.includes("insufficientPermissions") ||
    message.includes("forbidden")
  ) {
    throw new GoogleSheetsError(
      "Service account lacks permission. Share the Drive folder with the service account email as Editor.",
      error
    )
  }
  if (message.includes("invalid_grant") || message.includes("Invalid JWT")) {
    throw new GoogleSheetsError(
      "Service account credentials are invalid or expired. Check GOOGLE_SERVICE_ACCOUNT_JSON_BASE64.",
      error
    )
  }
  if (
    message.includes("quotaExceeded") ||
    message.includes("rateLimitExceeded")
  ) {
    throw new GoogleSheetsError(
      "Google API rate limit exceeded. Try again in a few seconds.",
      error
    )
  }

  throw new GoogleSheetsError(
    `Google API error during ${context}: ${message}`,
    error
  )
}

export async function createSubmissionsSheet({
  projectName,
  formFields,
}: {
  projectName: string
  formFields: string[]
}): Promise<string> {
  const folderId = process.env.GOOGLE_DRIVE_FOLDER_ID
  if (!folderId) {
    throw new GoogleSheetsError("Missing env var: GOOGLE_DRIVE_FOLDER_ID")
  }

  const auth = await getGoogleAuth()
  const drive = google.drive({ version: "v3", auth })
  const sheets = google.sheets({ version: "v4", auth })

  const timestamp = new Date().toISOString().slice(0, 10)
  const title = `${projectName} — Submissions — ${timestamp}`

  // 1. Create the spreadsheet inside the target Drive folder
  let sheetId: string
  try {
    const driveRes = await drive.files.create({
      requestBody: {
        name: title,
        mimeType: "application/vnd.google-apps.spreadsheet",
        parents: [folderId],
      },
      supportsAllDrives: true,
      fields: "id",
    })
    sheetId = driveRes.data.id!
  } catch (error) {
    handleGoogleError(error, "creating spreadsheet in Drive")
  }

  // 2. Write the header row
  const headers = ["Submitted At", ...formFields]
  try {
    await sheets.spreadsheets.values.update({
      spreadsheetId: sheetId!,
      range: "Sheet1!A1",
      valueInputOption: "RAW",
      requestBody: { values: [headers] },
    })
  } catch (error) {
    handleGoogleError(error, "writing header row")
  }

  return sheetId!
}
