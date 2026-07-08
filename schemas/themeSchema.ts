import { z } from "zod"

// const StatusSchema = z.union([z.literal("true"), z.literal("false")])
// export type SecretsStatus = z.infer<typeof StatusSchema>

export const PROJECT: Project = {
  id: "",
  name: "",
}
export const DEFAULT_THEME: Theme = {
  theme: {
    mode: "light",
    brand: {
      logoDark:
        "https://syd1.digitaloceanspaces.com/builder-storage-api/images/1781249290695-69363662a109de3bcc44dbf9_planproof-bd.svg",
      logoLight:
        "https://syd1.digitaloceanspaces.com/builder-storage-api/images/1781249290695-69363662a109de3bcc44dbf9_planproof-bd.svg",
    },
    colors: {
      accent: "#f5f5f5", // Light neutral
      bgDark: "#e0e0e0", // Soft dark grey
      primary: "#9e9e9e", // Mid-grey (no strong brand hue)
      surface: "#ffffff", // White surface
      bg_light: "#fafafa", // Very light grey background
      secondary: "#f0f0f0", // Pale neutral
      textMuted: "#757575", // Muted grey text
      textPrimary: "#424242", // Standard readable grey
      secondaryAccent: "#bdbdbd", // Low-contrast accent
    },
    typography: {
      bodyFont: "Inter",
      headingFont: "Inter",
    },
    // colors: {
    //   accent: "#ffffff",
    //   bgDark: "#001933",
    //   primary: "#466db5",
    //   surface: "#ffffff",
    //   bg_light: "#ffffff",
    //   secondary: "#ffffff",
    //   textMuted: "#4e4e4e",
    //   textPrimary: "#222222",
    //   secondaryAccent: "#146cf1",
    // },
    // typography: {
    //   bodyFont: "Plus Jakarta Sans",
    //   headingFont: "Plus Jakarta Sans",
    // },
  },
  isEdit: false,
}

export const UPDATETHEMESCHEMA = z.object({
  theme: z.object({
    mode: z.enum(["light", "dark"]),
    brand: z.object({
      logoDark: z.string().min(1, "Logo dark is required"),
      logoLight: z.string().min(1, "Logo light is required"),
    }),
    colors: z.object({
      accent: z.string().min(1, "Required"),
      bgDark: z.string().min(1, "Required"),
      primary: z.string().min(1, "Required"),
      surface: z.string().min(1, "Required"),
      bg_light: z.string().min(1, "Required"),
      secondary: z.string().min(1, "Required"),
      textMuted: z.string().min(1, "Required"),
      textPrimary: z.string().min(1, "Required"),
      secondaryAccent: z.string().min(1, "Required"),
    }),
    typography: z.object({
      bodyFont: z.string().min(1, "Body font is required"),
      headingFont: z.string().min(1, "Heading font is required"),
    }),
  }),
  isEdit: z.boolean(),
})
export const EDITPROJECTSCHEMA = z.object({
  id: z.string(),
  name: z.string(),
})

export type Theme = z.infer<typeof UPDATETHEMESCHEMA>
export type Project = z.infer<typeof EDITPROJECTSCHEMA>
