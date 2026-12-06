/**
 * Platforms named on the homepage, as typeset text. Listing a name is not a partnership,
 * certification or endorsement, and copy must not suggest one.
 *
 * "Integrations delivered by SG2" lists confirmed integrations only. Do not add a name (for
 * example Grubhub or Toast) without confirmation.
 */
export const platformGroups = [
  {
    id: 'delivered',
    label: 'Integrations delivered by SG2',
    names: ['Uber Eats', 'DoorDash', 'Clover'],
  },
  {
    id: 'team',
    label: 'Platforms our team works in',
    names: ['Salesforce', 'Microsoft Power BI', 'Tableau'],
  },
] as const
