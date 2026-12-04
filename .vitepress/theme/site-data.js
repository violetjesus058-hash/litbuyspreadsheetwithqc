import { buildCatalogUrl, issues, stages } from './logic.mjs';
export { issues, stages };
export const siteName = 'Litbuy Spreadsheet with QC';
export const domain = 'https://litbuyspreadsheetwithqc.com';
export const catalog = buildCatalogUrl;
export const discord = 'https://discord.gg/jtc399kUQV';
export const productRel = 'nofollow sponsored noopener noreferrer';
export const communityRel = 'nofollow noopener noreferrer';
export const guides = [
  { href: '/qc-issues', label: 'QC / INSPECTION', title: 'When the photo raises a question.', text: 'Separate visible evidence from assumptions. Ask for the angle or measurement that matters.', icon: 'search' },
  { href: '/order-issues', label: 'ORDER / VARIANT', title: 'Wrong option. Missing part. What next?', text: 'Reconcile the source listing, order record and warehouse contents before choosing a resolution.', icon: 'ruler' },
  { href: '/shipping-issues', label: 'PARCEL / TRACKING', title: 'A tracking gap is not the whole story.', text: 'Identify the stage, preserve the record and use the right official investigation process.', icon: 'truck' },
];
export const faq = [
  { question: 'Is this an official Litbuy support site?', answer: 'No. Litbuy Spreadsheet with QC is an independent guide and catalog-navigation resource. We cannot access accounts, change orders, inspect items, authorize returns or approve refunds. Use Litbuy’s official support for action on your order.' },
  { question: 'What does the case desk actually do?', answer: 'It combines your selected issue and order stage to show general evidence checks and next-step questions. It also creates a neutral message template with placeholders. It does not track a parcel, diagnose a defect, submit a message or determine eligibility.' },
  { question: 'Can catalog QC photos confirm my exact order?', answer: 'No. Available catalog photos and QC references help with comparison, but they are not the inspection record of your ordered unit. Review your own warehouse photos, chosen variant and measurements. Photos cannot prove authenticity, hidden performance or every defect.' },
  { question: 'Can I return an item that looks wrong?', answer: 'It depends on the seller, item condition, order stage and current terms. Ask official support promptly, preserve tags, packaging and accessories, and obtain approval and the correct return address before sending anything. This site does not promise a return window, free return or refund.' },
  { question: 'Does quiet tracking mean my parcel is lost?', answer: 'Not by itself. Check whether you are waiting for seller dispatch, domestic delivery, warehouse handover or an international carrier event. Review the carrier’s actual record and any exception notice, then ask official parcel support about the applicable investigation process.' },
  { question: 'Where can I discuss a find or an after-sales experience?', answer: 'Join the linked Discord community to discuss product finding, QC questions and after-sales experiences. It is not official Litbuy support and cannot make account changes. Do not post payment details, addresses or private order identifiers publicly.' },
];
export const footerCategories = [
  { label: 'Shoes', value: 'shoe' }, { label: 'Jackets', value: 'jackets' },
  { label: 'Hoodies & sweaters', value: 'hoodies,sweaters' }, { label: 'T-shirts', value: 'tees' },
  { label: 'Shirts', value: 'shirts' }, { label: 'Pants', value: 'pants' },
  { label: 'Shorts', value: 'shorts' }, { label: 'Bags', value: 'bags' },
  { label: 'Accessories', value: 'accessories' }, { label: 'Watches', value: 'watches' },
];
export const footerBrands = [
  { label: 'Nike', value: 'nike' }, { label: 'adidas', value: 'adidas' },
  { label: 'Jordan', value: 'jordan' }, { label: 'Off-White', value: 'off-white' },
  { label: 'Yeezy', value: 'yeezy' }, { label: 'Moncler', value: 'moncler' },
  { label: 'The North Face', value: 'the-north-face' }, { label: 'Carhartt', value: 'carhartt' },
  { label: 'Stone Island', value: 'stone-island' }, { label: 'Corteiz', value: 'corteiz' },
  { label: "Arc'teryx", value: "arc'teryx" }, { label: 'Canada Goose', value: 'canada-goose' },
  { label: 'Ralph Lauren', value: 'ralph-lauren' }, { label: 'Lacoste', value: 'lacoste' },
  { label: 'Stüssy', value: 'stüssy' }, { label: 'Chrome Hearts', value: 'chrome-hearts' },
  { label: 'Palm Angels', value: 'palm-angels' }, { label: 'A Bathing Ape', value: 'a-bathing-ape' },
  { label: 'Maison Margiela', value: 'maison-margiela' }, { label: 'Acne Studios', value: 'acne-studios' },
  { label: 'AMIRI', value: 'amiri' }, { label: 'Burberry', value: 'burberry' },
  { label: 'Dior', value: 'dior' }, { label: 'Prada', value: 'prada' },
];
