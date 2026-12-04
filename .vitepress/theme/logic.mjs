export function buildCatalogUrl(options = {}, campaign = 'catalog') {
  const params = new URLSearchParams({ view: 'styles', platform: 'litbuy' });
  for (const key of ['category', 'price', 'season', 'use', 'brand', 'sort', 'page', 'limit']) {
    if (options[key] !== undefined && options[key] !== null && options[key] !== '') params.set(key, String(options[key]));
  }
  params.set('utm_source', 'litbuy_spreadsheet_with_qc');
  params.set('utm_medium', 'referral');
  params.set('utm_campaign', campaign);
  return 'https://productsite-8wf.pages.dev/?' + params.toString();
}

export const issues = [
  { key: 'size', number: '01', label: 'Wrong size or variant', short: 'Size & variant', icon: 'ruler', guide: '/order-issues' },
  { key: 'missing', number: '02', label: 'Missing item or part', short: 'Missing pieces', icon: 'bag', guide: '/order-issues' },
  { key: 'qc', number: '03', label: 'Unclear or concerning QC', short: 'QC questions', icon: 'search', guide: '/qc-issues' },
  { key: 'tracking', number: '04', label: 'Tracking has not moved', short: 'Tracking delays', icon: 'truck', guide: '/shipping-issues' },
];
export const stages = [
  { key: 'ordered', label: 'Ordered / domestic delivery', evidence: 'Confirm the order status, seller dispatch record and domestic tracking. Payment is not evidence of warehouse arrival.', action: 'Ask official order support to confirm the current purchasing or domestic-delivery stage. No warehouse review is possible until the item arrives.' },
  { key: 'warehouse', label: 'At the warehouse', evidence: 'Keep the order-specific warehouse photos, chosen variant and inventory status together. A catalog reference is not your ordered unit.', action: 'Resolve the question before international dispatch. Ask about applicable inspection or return options promptly, keeping tags, packaging and accessories intact.' },
  { key: 'international', label: 'International / dispatched', evidence: 'Save the parcel ID, carrier tracking events and dispatch or delivery records. Distinguish a label from a carrier acceptance scan.', action: 'Use the official parcel-support process and current carrier or claim terms. A domestic warehouse return cannot simply be assumed after dispatch.' },
];
const evidenceByIssue = {
  size: 'Compare the exact ordered size, color and variant with the source listing and visible labels. Separate a wrong label from a fit preference.',
  missing: 'Compare ordered quantities and the seller’s included-parts list. Check whether separate seller packages or separate warehouse entries explain the gap.',
  qc: 'Identify the exact angle, mark or measurement that is unclear. Keep the original photo, not only a compressed crop, and describe what is visible.',
  tracking: 'Record the last event, its date, the tracking service and the expected stage. A quiet tracking page alone cannot establish loss.',
};
const actions = {
  size: {
    ordered: 'If you entered the wrong option, ask whether it can still be changed or cancelled. If the seller has dispatched, ask what options remain; do not assume edits are possible.',
    warehouse: 'Ask for the relevant label or measurement photo. If the delivered variant differs, ask support to review the discrepancy and current seller return eligibility.',
    international: 'If delivered, preserve the item and packaging and compare the actual labels with your order record. Request an official review and authorized return instructions before sending anything back.',
  },
  missing: {
    ordered: 'Ask whether the seller split the order and whether all quantities were purchased. Check each domestic shipment rather than treating an incomplete preview as a confirmed missing item.',
    warehouse: 'Ask the warehouse to reconcile the listed quantity, included parts and separate packages. Request a focused photo before approving a parcel with an unresolved discrepancy.',
    international: 'If delivered, preserve packaging and document the contents, packing list and visible damage. Ask for the international parcel-inspection or claim process; do not discard evidence.',
  },
  qc: {
    ordered: 'Available catalog QC references can guide comparison, but they cannot inspect your future unit. Check source specifications and wait for your own warehouse inspection.',
    warehouse: 'Ask one specific inspection question or request an available additional angle or measurement. Confirm the fee and service scope; photos cannot prove authenticity or hidden performance.',
    international: 'Compare saved warehouse photos with delivery evidence if the parcel has arrived. Ask official support to review the specific difference; a photo concern alone does not determine a refund.',
  },
  tracking: {
    ordered: 'Check seller processing and the domestic tracking record with order support. Do not compare this stage with an international delivery estimate.',
    warehouse: 'Confirm whether the parcel was submitted, paid, packed and handed over. If it has not left the warehouse, a carrier tracking update is not the next expected event.',
    international: 'Check the carrier’s own record for handover, transit, customs or delivery exceptions. Ask support about the applicable investigation process, and keep any notice or deadline.',
  },
};

export function describeCase(issueKey, stageKey) {
  const issue = issues.find(i => i.key === issueKey);
  const stage = stages.find(s => s.key === stageKey);
  if (!issue || !stage) return null;
  return {
    issue, stage, guide: issue.guide,
    evidence: [stage.evidence, evidenceByIssue[issueKey]],
    next: [stage.action, actions[issueKey][stageKey]],
    message: `Subject: Please review ${issue.label.toLowerCase()}\n\nHello Litbuy support,\n\nI would like help reviewing my order or parcel.\nCurrent stage: ${stage.label}.\nOrder / parcel reference: [add privately in the official support channel].\nExpected item, quantity or event: [describe the source option or expected stage].\nObserved issue: [state only what you can verify].\nSupporting evidence: [attach relevant original photos, order details or tracking events privately].\n\nCould you confirm the current status and the applicable next steps, including any deadline or fee? Please let me know if more evidence is needed before a return, replacement or parcel review can be considered.\n\nThank you.`,
  };
}

export async function copyText(text, clipboard) {
  try {
    if (!clipboard || typeof clipboard.writeText !== 'function') return 'manual';
    await clipboard.writeText(text);
    return 'copied';
  } catch { return 'manual'; }
}
