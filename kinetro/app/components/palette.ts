/**
 * Card color palette as raw hex, applied via inline styles.
 *
 * Why not Tailwind classes? Tailwind v4 + Turbopack does not regenerate
 * `@theme` color utilities on hot-reload, so newly added brand colors silently
 * fail to render until a full dev-server restart. Inline hex sidesteps that
 * entirely and always renders.
 */
export const CARD = {
  sage: { soft: "#e7eee8", vivid: "#7c9a7e", onVivid: "#f7f4ee" },
  butter: { soft: "#f8e6bb", vivid: "#f1c977", onVivid: "#2e3a30" },
  clay: { soft: "#f1cdb6", vivid: "#e2966b", onVivid: "#f7f4ee" },
  sky: { soft: "#d2e2e6", vivid: "#9dbfc9", onVivid: "#2e3a30" },
  sand: { soft: "#f3ddc4", vivid: "#e8c39e", onVivid: "#2e3a30" },
} as const;

export type CardColor = keyof typeof CARD;
