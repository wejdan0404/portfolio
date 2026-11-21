// FIX-02: single source for contact details and profile links.
// LinkedIn handle is unconfirmed (FIX-03, waiting on owner) — keep `verified: false` until confirmed.
export const SITE_CONTACT = {
  email: "wejdan4458@gmail.com",
  linkedin: { url: "https://linkedin.com/in/wejdan-uiux", handle: "linkedin.com/in/wejdan-uiux", verified: false },
  x: { url: "https://x.com/Wejdan404ui", handle: "@Wejdan404ui" },
  github: { url: "https://github.com/wejdan0404", handle: "github.com/wejdan0404" },
} as const;
