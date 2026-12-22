/* Terms & Conditions of Sale — 24K Gold Sheet Jewellery (Viswa Designers).
   Customers accept this exact version with a tick box before ordering; the ERP records
   who accepted which version (TERMS_VERSION) and when. Change the version whenever the
   wording changes materially, so customers are asked to accept again (section 26). */

export const TERMS_VERSION = "2026-12-v1";
export const TERMS_EFFECTIVE = "22 December 2026";
export const TERMS_URL = "/policies/terms-conditions";

/* The ERP endpoint that records acceptances. */
export const TERMS_ACCEPT_ENDPOINT = "https://crm.viswajewels.com/api/site/terms-accept";

export const TERMS_META: { k: string; v: string }[] = [
  { k: "Trade name", v: "VISWA DESIGNERS" },
  { k: "Brand name", v: "VISWA DESIGNERS" },
  { k: "GSTIN", v: "37GIJPD7926P1ZF" },
  { k: "Website", v: "www.viswajewels.com" },
  { k: "Effective date", v: TERMS_EFFECTIVE },
  { k: "Version", v: TERMS_VERSION },
];

export const TERMS_WELCOME: string[] = [
  "At Viswa Designers, we believe in beautiful craftsmanship, transparent communication and long-lasting relationships with our customers.",
  "Our policies are designed to provide clarity, confidence and a pleasant shopping experience while protecting the legitimate interests of both our customers and our business.",
  "To help you make an informed purchase and enjoy our after-sales services and exchange benefits, we kindly request you to read the following Terms & Conditions.",
];

/* Paragraphs starting with "• " are shown as bullet points. */
export const TERMS_SECTIONS: { h: string; p: string[] }[] = [
  {
    h: "1. Scope and Applicability",
    p: [
      "These Terms & Conditions apply exclusively to 24K Gold Sheet Jewellery purchased through our official website, WhatsApp, Instagram, physical stores and other authorised sales channels.",
      "These conditions do not automatically apply to solid gold, silver or other jewellery categories.",
    ],
  },
  {
    h: "2. Product Composition and Material Disclosure",
    p: [
      "Our 24K Gold Sheet Jewellery consists of a copper base covered with an outer layer of 24-karat gold sheet.",
      "Gold sheet thickness may vary according to design and manufacturing requirements.",
      "These products are not solid gold, 916 gold or BIS-hallmarked solid gold jewellery. The jewellery weight mentioned on the invoice does not represent its actual pure gold content.",
      "Customers should understand that gold sheet jewellery differs from solid gold jewellery in composition, valuation and resale characteristics.",
    ],
  },
  {
    h: "3. Product Information and Pricing",
    p: [
      "Product specifications, eligible weight, dimensions, price, applicable taxes, shipping charges, additional customisation charges and estimated dispatch timelines shall be disclosed before purchase.",
      "Minor photographic differences arising from lighting and screen settings may occur but shall not justify material deviations from agreed specifications.",
    ],
  },
  {
    h: "4. Return and Exchange Benefits",
    p: [
      "Viswa Designers offers the following contractual return and exchange benefits, subject to eligibility and the applicable waiting period.",
      "4.1. Products Below 2.5 Grams",
      "• Exchange value: 30%–40% of the eligible original purchase amount mentioned on the invoice.",
      "• Settlement: Exchange credit in Indian Rupees towards another purchase from Viswa Designers.",
      "• Physical gold returns and voluntary cash settlements are not applicable to this category.",
      "• Separately invoiced premium customisation charges are excluded.",
      "Example: An eligible purchase of ₹10,000 with a 40% exchange benefit qualifies for ₹4,000 in exchange credit.",
      "4.2. Products Weighing 2.5 Grams and Above",
      "• Return value: 40%–60% of the eligible jewellery weight separately mentioned on the original purchase invoice.",
      "• Customers may choose physical 24K gold or its equivalent monetary value in Indian Rupees.",
      "• Separately invoiced premium beads, stones, pearls and decorative materials are excluded.",
      "Example: A product with an eligible invoiced weight of 5 grams and a 50% return benefit qualifies for 2.5 grams of 24K gold or its equivalent monetary value.",
      "These benefits are contractual benefits offered by Viswa Designers and do not represent the actual pure gold content of the original product.",
    ],
  },
  {
    h: "5. Gold Purity and Monetary Conversion",
    p: [
      "Physical gold provided under the eligible return programme shall be 24K gold.",
      "Where the customer chooses monetary settlement, the applicable 24K gold rate on the date of return approval shall be used.",
      "Calculation: Eligible return gold weight × 24K gold rate per gram on the return approval date.",
      "The rate shall be based on a consistently applied, independently verifiable published benchmark disclosed before purchase.",
      "The applicable rate, eligible weight, percentage and final settlement amount shall be communicated to the customer. Approval shall not be deliberately delayed to obtain an unfair pricing advantage.",
    ],
  },
  {
    h: "6. Product-Specific Return Percentage",
    p: [
      "The exact applicable return or exchange percentage shall be communicated before purchase and recorded in the order or invoice.",
      "The maximum percentage within a stated range does not automatically apply to every product.",
      "Previously agreed percentages shall not be arbitrarily reduced after purchase.",
    ],
  },
  {
    h: "7. Return and Exchange Eligibility",
    p: [
      "Customers must provide their original invoice or verifiable purchase record.",
      "Products shall be subject to physical inspection and authenticity verification.",
      "Missing components, unauthorised alterations, external repairs and damage attributable to improper handling may affect voluntary return eligibility.",
      "Any rejection or reduction shall be supported by reasonable inspection findings and communicated to the customer.",
    ],
  },
  {
    h: "8. Mandatory Twelve-Month Waiting Period",
    p: [
      "A minimum waiting period of 12 months from the original purchase date applies to voluntary exchange credits, physical gold returns and monetary settlements.",
      "This waiting period does not restrict complimentary servicing, delivery-related claims or statutory consumer remedies.",
    ],
  },
  {
    h: "9. Waiting Period Renewal After Complimentary Service",
    p: [
      "Where a customer voluntarily avails qualifying complimentary maintenance or repair services within the initial six-month service period, the 12-month return and exchange waiting period shall restart from the completion date of the latest qualifying service.",
      "The revised eligibility date shall be communicated to the customer.",
      "Corrective services required because of manufacturing defects or deficiencies attributable to Viswa Designers shall not unfairly disadvantage the customer or restrict statutory remedies.",
    ],
  },
  {
    h: "10. Third-Party Melting, Resale and Exchange",
    p: [
      "Customers are free to approach external jewellers for melting, resale, valuation or exchange.",
      "However, the contractual return and exchange benefits offered by Viswa Designers apply exclusively to eligible transactions conducted directly with Viswa Designers.",
      "Viswa Designers shall not be responsible for losses caused by third-party melting, dismantling, gold extraction, external valuation, unauthorised repairs or alterations.",
      "Materially altered or melted products may become ineligible for voluntary return benefits.",
      "This provision does not exclude responsibility for defects or misrepresentations attributable to Viswa Designers.",
    ],
  },
  {
    h: "11. Six-Month Complimentary Service",
    p: [
      "Eligible products qualify for complimentary repair and servicing within six months from the delivery date.",
      "Eligible services may include stone fall, joint-related issues, product breakage and other repairable structural concerns, subject to inspection.",
      "Damage attributable to misuse, accidents, harsh chemicals or unauthorised modifications may require chargeable servicing.",
      "Any additional charges shall be communicated and approved before work begins.",
      "Expiry of the complimentary service period does not extinguish statutory consumer rights.",
    ],
  },
  {
    h: "12. Mandatory Parcel Opening Video",
    p: [
      "Customers are required to record a continuous, clear and unedited parcel opening video as part of the standard delivery-claim verification procedure.",
      "The recording must capture:",
      "• The original sealed parcel.",
      "• Shipping label and tracking details.",
      "• Packaging condition.",
      "• Complete unboxing process.",
      "• All products and accessories received.",
      "• Any visible damage or discrepancies.",
      "The parcel must remain sealed until recording begins.",
    ],
  },
  {
    h: "13. Twenty-Four-Hour Reporting Window",
    p: [
      "Customers should record the opening video and report visible delivery-related damage, missing items or incorrect products within 24 hours from the actual delivery time.",
      "For example, a parcel delivered at 9:00 PM on Monday may be reported until 9:00 PM on Tuesday.",
      "The opening video shall serve as primary evidence. Other reasonable supporting evidence shall also be considered where appropriate.",
      "Absence of a video or expiry of the reporting window shall not automatically extinguish statutory consumer rights.",
    ],
  },
  {
    h: "14. Forty-Eight-Hour Return Dispatch Procedure",
    p: [
      "After receiving authorised return instructions, customers should securely pack the product with relevant accessories, dispatch it within 48 hours and provide valid tracking details within the same period.",
      "Where Viswa Designers arranges collection, customers shall reasonably cooperate with the collection process.",
      "Reasonable extensions may be considered for circumstances beyond the customer’s control.",
      "Returned products shall be inspected before the appropriate resolution is communicated.",
    ],
  },
  {
    h: "15. Damaged Product Repair and Replacement",
    p: [
      "Eligible stone fall, joint-related issues and repairable damage may be resolved through appropriate repair.",
      "Where replacement is appropriate, Viswa Designers shall ordinarily provide the same product and design.",
      "Delivery-related replacements cannot ordinarily be converted into exchanges for unrelated designs.",
      "Where repair or replacement is unavailable or inappropriate, an alternative remedy, including a refund where legally required, shall be provided.",
    ],
  },
  {
    h: "16. Personal Preference and Change-of-Mind Returns",
    p: [
      "Where a product conforms to its advertised and agreed specifications, immediate voluntary returns or refunds shall not be accepted solely because of personal dislike, change of mind, design preference, colour preference or unsuitable appearance.",
      "Customers are encouraged to verify dimensions and suitability before purchasing earrings and other jewellery.",
      "This restriction does not apply to defective, incorrectly supplied, misrepresented or materially non-conforming products.",
    ],
  },
  {
    h: "17. Shipping Charges",
    p: [
      "Shipping charges associated with voluntary returns, exchanges and complimentary maintenance services shall ordinarily be borne by the customer.",
      "Complimentary servicing refers to eligible repair charges and does not automatically include transportation.",
      "Shipping expenses arising from company errors or circumstances where applicable law requires Viswa Designers to bear such expenses shall be borne by Viswa Designers.",
    ],
  },
  {
    h: "18. Incorrect Product Delivery",
    p: [
      "If Viswa Designers mistakenly dispatches an incorrect product, the business shall take responsibility for rectifying the error.",
      "Both the return shipping charges for the incorrect product and the shipping charges for delivering the correct product shall be borne entirely by Viswa Designers.",
      "The customer shall not incur additional shipping expenses arising from an incorrect dispatch attributable to Viswa Designers.",
      "Where replacement is unavailable, an appropriate alternative remedy shall be provided.",
    ],
  },
  {
    h: "19. Manufacturing, Customisation and Pre-Booking",
    p: [
      "Manufacturing and customised orders require dedicated production time, material procurement, skilled workmanship and quality verification.",
      "Depending on manufacturing requirements, dispatch may require up to seven additional days beyond the originally communicated estimated dispatch timeline.",
      "Customers shall be informed of anticipated delays.",
      "Dispatch timelines are separate from courier delivery timelines.",
      "Customers requiring jewellery for specific occasions should confirm delivery feasibility before purchasing.",
      "This provision does not permit unreasonable delays or restrict legally required remedies.",
    ],
  },
  {
    h: "20. Reference Image and Design Variation",
    p: [
      "When a customer provides a solid gold jewellery reference image for reproduction in 24K Gold Sheet Jewellery, the finished product may exhibit approximately up to 10% visual design variation.",
      "Such variation may arise from differences in material composition, manufacturing techniques, handmade craftsmanship and technical feasibility.",
      "The reference image does not guarantee an absolutely identical reproduction.",
      "Minor visual variation shall not, by itself, constitute a manufacturing defect where the product substantially conforms to agreed specifications.",
      "This allowance applies only to visual design differences and does not authorise deviations from agreed weight, dimensions, material composition or other expressly agreed specifications.",
      "Material design changes shall be communicated for customer approval.",
    ],
  },
  {
    h: "21. Cancellation and Refund Policy",
    p: [
      "Customised, manufacturing and pre-booked orders are processed according to confirmed customer requirements.",
      "Once procurement, manufacturing or customisation has commenced, voluntary cancellations based solely on personal preference shall be subject to the non-refundable booking conditions disclosed before payment.",
      "Any retained amount must be reasonable, consistent with applicable law and proportionate to costs or commitments incurred.",
      "Modification requests after production begins shall be subject to feasibility and customer approval of additional charges.",
      "Where Viswa Designers cancels an order or fails to fulfil its legal obligations, applicable refunds and remedies shall be provided.",
      "No voluntary cancellation restriction shall override statutory consumer rights.",
    ],
  },
  {
    h: "22. Premium Customisation Charges",
    p: [
      "Customers may request additional premium materials beyond the standard product specifications, including precious stones, gemstones, premium beads, pearls, fancy materials and decorative accessories.",
      "Additional charges shall be disclosed before purchase and separately recorded on the invoice.",
      "These separately invoiced charges shall not qualify for voluntary return or exchange benefits.",
      "For products below 2.5 grams, the exchange percentage shall apply only to the eligible original purchase amount, excluding additional premium charges.",
      "For products weighing 2.5 grams and above, the return percentage shall apply only to the eligible gold sheet jewellery weight separately mentioned on the invoice.",
      "Premium material charges and weights shall not increase the eligible return settlement.",
      "Statutory remedies for defective or misrepresented premium materials remain unaffected.",
    ],
  },
  {
    h: "23. Complimentary Gifts, Freebies and Promotions",
    p: [
      "Complimentary gifts and promotional benefits are linked to the original qualifying purchase.",
      "Freebies have no independent cash redemption value and shall not automatically qualify for exchange.",
      "Where a voluntary exchange or order modification changes the original qualifying transaction, the associated promotional entitlement may be cancelled or adjusted.",
      "Customers may be required to return the original complimentary gift where the transaction no longer qualifies for the promotion, subject to the disclosed promotional conditions.",
      "These provisions shall not restrict statutory consumer remedies.",
    ],
  },
  {
    h: "24. Jewellery Care and Maintenance",
    p: [
      "Customers are advised to handle jewellery with reasonable care and avoid unnecessary exposure to perfumes, harsh chemicals, bleaching agents and abrasive substances.",
      "Jewellery should be stored securely when not in use.",
      "Normal wear and tear, accidental damage and improper handling shall be assessed separately from manufacturing defects.",
      "Customers should retain purchase invoices and service records.",
      "Care instructions shall not be used to reject legitimate defect claims without reasonable supporting evidence.",
    ],
  },
  {
    h: "25. Customer Consent and Acceptance",
    p: [
      "Customers shall be provided access to these Terms & Conditions before confirming an order or making payment.",
      "Acceptance shall be obtained through an affirmative action, such as an actively selected website checkbox or explicit written confirmation through WhatsApp, Instagram or another authorised sales channel.",
      "Consent shall not be obtained through pre-selected checkboxes, silence or misleading practices.",
      "By accepting these Terms & Conditions, customers acknowledge the product composition, applicable return benefits, waiting periods, service conditions, cancellation restrictions, premium charge exclusions and relevant customisation conditions.",
      "Acceptance does not constitute a waiver of statutory consumer rights.",
    ],
  },
  {
    h: "26. Continuing Consent for Future Gold Sheet Purchases",
    p: [
      "Once a customer expressly accepts these Terms & Conditions, such acceptance may continue to apply to subsequent purchases of 24K Gold Sheet Jewellery from Viswa Designers, provided that the applicable Terms & Conditions remain materially unchanged.",
      "Customers shall not ordinarily be required to repeat the complete consent procedure for every subsequent gold sheet jewellery purchase.",
      "However:",
      "• Customers shall have continued access to the applicable Terms & Conditions.",
      "• Product-specific prices, weights, return percentages, customisation requirements and additional charges shall be communicated and confirmed for each order.",
      "• Fresh consent shall be obtained whenever material policy changes or additional contractual conditions apply.",
      "• Continuing consent shall apply exclusively to 24K Gold Sheet Jewellery and not automatically to other product categories.",
      "Viswa Designers shall maintain appropriate records of customer identity, consent date, time, acceptance method and policy version.",
    ],
  },
  {
    h: "27. Customer Data and Privacy",
    p: [
      "Customer information and consent records shall be collected, stored and processed for legitimate order fulfilment, invoicing, customer support, service and legal compliance purposes.",
      "Personal information shall be handled in accordance with applicable data protection requirements and the published Privacy Policy.",
      "Acceptance of these Terms & Conditions shall not automatically constitute consent to unrelated promotional communications.",
    ],
  },
  {
    h: "28. Customer Support and Grievance Resolution",
    p: [
      "Customers may raise concerns through the official customer support channels published on www.viswajewels.com.",
      "Complaints shall be acknowledged within 48 hours and addressed within one month, where applicable under Indian e-commerce requirements.",
      "Customers shall be provided reasonable information regarding complaint status and available remedies.",
      "Official grievance officer and customer support details shall be made available on the website.",
    ],
  },
  {
    h: "29. Governing Law and Consumer Rights",
    p: [
      "These Terms & Conditions shall be governed by applicable laws of India, including the Consumer Protection Act, 2019, the Consumer Protection (E-Commerce) Rules, 2020, where applicable, and other relevant legal requirements.",
      "Nothing contained in these Terms & Conditions shall exclude, restrict or waive any mandatory statutory consumer right.",
      "Customers retain their right to approach competent consumer commissions, courts and other legally authorised authorities.",
    ],
  },
  {
    h: "30. Policy Amendments and Validity",
    p: [
      "Viswa Designers may revise these Terms & Conditions prospectively to reflect changes in business operations or applicable legal requirements.",
      "Material amendments shall be communicated appropriately and fresh consent obtained where required.",
      "Previously agreed contractual benefits shall not be retrospectively reduced without lawful justification.",
      "If any provision is found to be unenforceable, the remaining provisions shall continue to apply to the extent permitted by law.",
    ],
  },
];

export const TERMS_CLOSING: string[] = [
  "Thank you for choosing Viswa Designers.",
  "We value your trust and look forward to serving you with beautiful jewellery, transparent communication and dependable customer service.",
  "VISWA DESIGNERS — Your Homely Place to Shop. Keep Shining.",
];
