import type { LegalSection } from "@/types";

export const policyIntroMeta = [
  { label: "Operating entity", value: "[Full Registered Legal Name]" },
  { label: "Brand", value: "Grocera" },
  { label: "Launch market", value: "United States" },
  {
    label: "Future expansion",
    value: "African markets, subject to country-specific legal review",
  },
  { label: "Effective date", value: "[Insert Date]" },
];

export const privacySections: LegalSection[] = [
  {
    id: "marketplace-relationship",
    number: "A",
    title: "Marketplace relationship and seller identification",
    content: [
      "Grocera operates a technology platform through which customers can discover and purchase groceries from participating independent merchants.",
      "Unless expressly disclosed otherwise, the merchant identified on the product listing or order confirmation is the seller of the purchased products. Grocera facilitates the transaction and may coordinate checkout, payment processing, customer service, delivery, and pickup.",
      "Grocera is not automatically the manufacturer, importer, distributor, or seller of every product listed on the Platform. Each party remains responsible for the obligations imposed on it by applicable law.",
      "Before completing an order, customers will be provided with the merchant's identity and relevant transaction information.",
    ],
  },
  {
    id: "participating-african-grocery-merchants",
    number: "B",
    title: "Participating African grocery merchants",
    content: [
      "Grocera welcomes eligible African grocery retailers and specialty food merchants offering products such as African grains, spices, flours, fresh produce, meat, fish, frozen foods, beverages, snacks, and packaged specialty foods.",
      "Merchant participation is subject to verification, acceptance of a written Merchant Services Agreement, and compliance with applicable licensing, food safety, product labeling, and business requirements.",
      "Grocera may request evidence of business registration, tax information, food permits, insurance, product sourcing, and other information reasonably necessary for verification and compliance.",
      "Grocera may reject, suspend, or remove a merchant whose products, practices, documentation, or conduct present material safety, legal, fraud, or consumer protection concerns.",
    ],
  },
  {
    id: "order-fulfillment",
    number: "C",
    title: "Order fulfillment: delivery and pickup",
    content: [
      "Customers may choose delivery or store pickup when the option is available for the selected merchant and location.",
      "For delivery orders, the customer must provide accurate delivery information and follow the applicable delivery instructions.",
      "For pickup orders, the customer must collect the order during the designated pickup window and follow the merchant's collection instructions.",
      "The applicable merchant or fulfillment partner is responsible for preparing and handing over the order in accordance with its contractual responsibilities and applicable law.",
      "If an order cannot be fulfilled, Grocera may coordinate cancellation, a refund, a replacement, or another appropriate resolution.",
      "Delivery estimates and pickup windows are not guaranteed unless expressly stated otherwise. Any cancellation charges, failed-delivery fees, or other additional charges must be disclosed before they are imposed and must comply with applicable law.",
    ],
  },
  {
    id: "african-grocery-products",
    number: "D",
    title: "African grocery products and substitutions",
    content: [
      "Products may vary by brand, country of origin, package size, harvest, season, and availability.",
      "Where a product is unavailable, substitutions must follow the customer's selected preferences and applicable approval requirements.",
      "A replacement must not be treated as equivalent merely because it belongs to the same broad category. Material differences in ingredients, allergens, quantity, brand, country of origin, dietary suitability, or price must be handled appropriately.",
      "Products that require temperature control must be stored, prepared, packaged, transported, and delivered in accordance with applicable food safety requirements.",
    ],
  },
  {
    id: "marketplace-payments",
    number: "E",
    title: "Marketplace payments and merchant settlements",
    content: [
      "Grocera may facilitate customer payments through an approved payment processor and distribute merchant proceeds according to the Merchant Services Agreement.",
      "The applicable checkout disclosures will identify product prices, applicable taxes, delivery fees, service fees, and other charges before an order is submitted.",
      "Merchant commissions, settlement schedules, refunds, chargebacks, reserves, and permitted deductions will be established in the Merchant Services Agreement.",
      "Grocera will not represent that a payment is final or a refund has been completed until the relevant processing status supports that representation.",
    ],
  },
  {
    id: "seller-verification",
    number: "F",
    title: "Seller verification and marketplace transparency",
    content: [
      "Grocera will implement seller verification and disclosure procedures appropriate to its legal obligations and risk profile.",
      "Where required by the INFORM Consumers Act or other applicable law, Grocera will collect and verify seller identity, tax, contact, and payment information; provide required seller disclosures; maintain appropriate safeguards for verification data; and offer the required mechanism for reporting suspicious marketplace activity.",
      "Merchants must promptly notify Grocera of material changes to their business identity, contact details, licenses, or other information relevant to their eligibility to participate.",
    ],
  },
  {
    id: "product-safety-and-recalls",
    number: "G",
    title: "Product safety and recalls",
    content: [
      "Merchants must promptly notify Grocera of any known or suspected food safety incident, recall, contamination, mislabeling, or other material product risk affecting products offered through the Platform.",
      "Grocera may immediately suspend a listing or merchant, notify affected customers, coordinate refunds, and take other reasonable steps to protect customers and comply with legal requirements.",
      "Merchants must cooperate with reasonable recall, traceability, investigation, and regulatory reporting procedures applicable to their role.",
      "Nothing in these Terms relieves a merchant, Grocera, or a fulfillment partner of a legal obligation applicable to that party.",
    ],
  },
  {
    id: "customer-complaints",
    number: "H",
    title: "Customer complaints and resolution",
    content: [
      "Customers may submit complaints through [In-App Support URL], [Support Email], or another clearly identified customer support channel.",
      "Complaints should include the order number, a description of the issue, and relevant supporting information where available.",
      "Grocera will review complaints and coordinate with the merchant or fulfillment provider where appropriate. Refunds, replacements, credits, or other remedies will be determined under the applicable policy and law.",
      "Customers retain any rights they may have to contact payment providers, consumer protection agencies, or other competent authorities.",
    ],
  },
  {
    id: "international-expansion",
    number: "I",
    title: "International expansion",
    content: [
      "Grocera's U.S. Terms apply to transactions offered in the United States unless supplemental terms state otherwise.",
      "Before launching in another country, Grocera may introduce country-specific terms addressing applicable consumer protection laws, privacy requirements, electronic commerce, payment processing, taxation, food safety, imports, customs, delivery, dispute resolution, and mandatory local disclosures.",
      "Where mandatory local law conflicts with these Terms, the mandatory local law will prevail to the extent required.",
      "Grocera will not offer products or services in a jurisdiction until it has assessed the legal and operational requirements applicable to that activity.",
    ],
  },
  {
    id: "governing-law",
    number: "J",
    title: "Governing law",
    content: [
      "These Terms are governed by the laws of [Insert State], subject to applicable federal law and mandatory consumer protection rules.",
      "Any venue, jurisdiction, arbitration, or dispute resolution provision must be drafted to comply with applicable law and must not unlawfully restrict consumer rights.",
    ],
  },
];
