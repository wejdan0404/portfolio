// FIX-02: single source for contact details and profile links.
// LinkedIn handle confirmed by the owner (cycle 0050).
export const SITE_CONTACT = {
  email: "wejdan4458@gmail.com",
  linkedin: { url: "https://linkedin.com/in/wejdan-uiux", handle: "linkedin.com/in/wejdan-uiux", verified: true },
  x: { url: "https://x.com/Wejdan404ui", handle: "@Wejdan404ui" },
  // Number published with the owner's approval (Dec 2026), same one as on her Linktree.
  whatsapp: { url: "https://wa.me/966543501322", display: "+966 54 350 1322" },
  github: { url: "https://github.com/wejdan0404", handle: "github.com/wejdan0404" },
  // Web3Forms access key (public by design). Empty = the form opens the visitor's email app with the message filled in.
  formKey: "9de792a1-dc42-43f5-81b2-88db31736b70",
} as const;
