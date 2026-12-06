/**
 * Reserved space between the product and industries sections for a case study teaser or a
 * founder line. Leave `null` until the content is approved: production then renders nothing.
 */
export interface Proof {
  label: string
  text: string
  link?: { label: string; to: string }
}

// TODO(sg2): approved proof content.
export const proof = null as Proof | null
