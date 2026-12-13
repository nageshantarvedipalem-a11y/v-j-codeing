export type Policy = {
  slug: string;
  title: string;
  intro: string;
  sections: { h: string; p: string[] }[];
};

export const POLICY_PAGES: Policy[] = [
  {
    slug: "terms-conditions",
    title: "Terms & Conditions",
    intro:
      "These terms cover anything you buy from Viswa Designers, in the store or through this website.",
    sections: [
      {
        h: "What we sell",
        p: [
          "Our goldsheet range is 24K gold sheet bonded over a high-quality copper base. It is not solid gold and is not sold as solid gold. Our 916 hallmark range is hallmarked 22K gold and is billed separately at the gold rate of the day.",
          "Prices shown on this website are indicative. The final amount is confirmed with you before any payment, because making charges and the gold rate change.",
        ],
      },
      {
        h: "Orders",
        p: [
          "Adding a piece to the bag does not reserve it. An order exists once we have confirmed it with you directly and taken payment.",
          "We may decline or cancel an order if a piece is no longer available, if a price was listed in error, or if we cannot verify the delivery details.",
        ],
      },
      {
        h: "Customisation",
        p: [
          "Custom and redesigned pieces are made to your specification. Once work has begun they cannot be cancelled or returned, except where the piece is faulty.",
          "Where you give us old jewellery to redesign, we will weigh and record it with you present before any work starts.",
        ],
      },
      {
        h: "Care",
        p: [
          "Keep goldsheet jewellery away from perfume, water and chemicals, and store each piece in its own pouch. Worn and cared for normally, the finish holds for years; it is not a lifetime guarantee against wear.",
        ],
      },
    ],
  },
  {
    slug: "privacy-policy",
    title: "Privacy Policy",
    intro: "What we collect, why we collect it, and what we never do with it.",
    sections: [
      {
        h: "What we collect",
        p: [
          "Your name, phone number, delivery address and anything you write in an enquiry. That is all we need to take and deliver an order.",
          "Your bag and wishlist are stored only in your own browser, on your device. They are not sent to us until you choose to confirm an order.",
        ],
      },
      {
        h: "How we use it",
        p: [
          "To confirm your order, deliver it, and answer you afterwards. We will message you about your own order. We do not add you to a marketing list without your say-so.",
        ],
      },
      {
        h: "What we never do",
        p: [
          "We do not sell, rent or trade your details to anyone. We share them only with the courier delivering your order, and only what the courier needs.",
        ],
      },
      {
        h: "Your choices",
        p: [
          "Ask us for a copy of what we hold on you, or ask us to delete it, and we will do it. Write to care@viswadesigners.in.",
        ],
      },
    ],
  },
  {
    slug: "shipping-policy",
    title: "Shipping Policy",
    intro: "How your order travels, and how long it usually takes.",
    sections: [
      {
        h: "Dispatch",
        p: [
          "In-stock pieces are dispatched within 2 working days. Customised and bridal pieces take longer, and we will give you a date in writing before you pay.",
        ],
      },
      {
        h: "Delivery",
        p: [
          "Most Indian addresses receive the parcel within 3–5 working days of dispatch. Remote pin codes can take longer.",
          "Every parcel is insured in transit and sent with a tracking number, which we send you the moment it leaves.",
        ],
      },
      {
        h: "Charges",
        p: [
          "Shipping is free on orders over ₹2,500. Below that a flat ₹120 applies anywhere in India.",
        ],
      },
      {
        h: "On arrival",
        p: [
          "Please film the parcel being opened. If something is missing or damaged, that recording is what lets us replace it immediately with no argument.",
        ],
      },
    ],
  },
  {
    slug: "return-and-refund-policy",
    title: "Return & Refund Policy",
    intro: "If a piece is not right, tell us within 7 days.",
    sections: [
      {
        h: "The window",
        p: [
          "You have 7 days from delivery to raise a return. The piece must be unworn, in its original pouch and box, with the tag still on.",
        ],
      },
      {
        h: "What we replace or refund",
        p: [
          "Anything that arrives damaged, faulty, or is not what you ordered — we replace it, or refund you in full, including the shipping you paid.",
          "A change of mind is also fine within the same 7 days, but return shipping is yours to cover.",
        ],
      },
      {
        h: "What we cannot take back",
        p: [
          "Customised and redesigned pieces, nose pins and toe rings (for hygiene), and anything that has been worn, resized or altered elsewhere.",
        ],
      },
      {
        h: "Refunds",
        p: [
          "Once the piece reaches us and passes a quick check, the refund goes back to the original payment method within 5–7 working days.",
        ],
      },
    ],
  },
  {
    slug: "cancellation-policy",
    title: "Cancellation Policy",
    intro: "You can cancel, as long as it has not already been made or sent.",
    sections: [
      {
        h: "Before dispatch",
        p: [
          "Cancel any time before the parcel leaves us and you get a full refund, no questions asked. Call or message the store.",
        ],
      },
      {
        h: "After dispatch",
        p: [
          "Once it is with the courier it has to run as a return instead. Refuse the delivery or raise a return within 7 days of it arriving.",
        ],
      },
      {
        h: "Custom work",
        p: [
          "Customised and bridal commissions can be cancelled free within 24 hours of confirming. After that, work and material have usually started, and the advance is not refundable.",
        ],
      },
    ],
  },
];

export const policyBySlug = (slug: string) => POLICY_PAGES.find((p) => p.slug === slug);
