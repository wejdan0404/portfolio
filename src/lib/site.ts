// FIX-02: single source for contact details and profile links.
// LinkedIn handle confirmed by the owner (cycle 0050).
export const SITE_CONTACT = {
  email: "wejdan4458@gmail.com",
  linkedin: { url: "https://linkedin.com/in/wejdan-uiux", handle: "linkedin.com/in/wejdan-uiux", verified: true },
  x: { url: "https://x.com/Wejdan404ui", handle: "@Wejdan404ui" },
  github: { url: "https://github.com/wejdan0404", handle: "github.com/wejdan0404" },
  // Web3Forms access key (public by design). Empty = the form opens the visitor's email app with the message filled in.
  formKey: "9de792a1-dc42-43f5-81b2-88db31736b70",
} as const;

// Public visitor count. GoatCounter site code (the "CODE" in CODE.goatcounter.com),
// with "Allow adding visitor counts on your website" turned on in its settings.
// Empty = no analytics script and no visitor tile.
export const SITE_ANALYTICS = { goatcounter: "" } as const;
