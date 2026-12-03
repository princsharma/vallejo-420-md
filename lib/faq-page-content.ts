export type FaqPageCategoryId =
  | "recommendation"
  | "buying"
  | "mmic"
  | "using"
  | "visiting";

export type FaqAnswerBlock =
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] };

export type FaqPageItem = {
  id: string;
  category: FaqPageCategoryId;
  question: string;
  blocks: FaqAnswerBlock[];
};

export const FAQ_PAGE_CATEGORIES: {
  id: FaqPageCategoryId | "all";
  label: string;
  shortLabel: string;
}[] = [
  { id: "all", label: "All questions", shortLabel: "All" },
  {
    id: "recommendation",
    label: "Getting A Recommendation In Vallejo",
    shortLabel: "Recommendations",
  },
  { id: "buying", label: "Buying In Vallejo", shortLabel: "Buying" },
  {
    id: "mmic",
    label: "The Solano County ID Card (MMIC)",
    shortLabel: "Solano MMIC",
  },
  {
    id: "using",
    label: "Using Cannabis In Vallejo",
    shortLabel: "Using cannabis",
  },
  {
    id: "visiting",
    label: "Visiting Vallejo 420 MD",
    shortLabel: "Visiting us",
  },
];

export const FAQ_PAGE_SECTIONS: {
  id: FaqPageCategoryId;
  title: string;
}[] = FAQ_PAGE_CATEGORIES.filter(
  (c): c is { id: FaqPageCategoryId; label: string; shortLabel: string } =>
    c.id !== "all",
).map(({ id, label }) => ({ id, title: label }));

export const faqPageItems: FaqPageItem[] = [
  // Getting A Recommendation In Vallejo
  {
    id: "rec-legal",
    category: "recommendation",
    question: "Is medical cannabis legal in Vallejo?",
    blocks: [
      {
        type: "p",
        text: "Yes. Medical cannabis is legal in Vallejo under California law. The city permits licensed cannabis retailers that meet local requirements. However:",
      },
      {
        type: "ul",
        items: [
          "Cannabis remains illegal under federal law.",
          "Cannabis use is subject to local restrictions.",
          "Public consumption and use in restricted locations are prohibited.",
        ],
      },
    ],
  },
  {
    id: "rec-residency",
    category: "recommendation",
    question: "Do I have to live in Vallejo to be seen at Vallejo 420 MD?",
    blocks: [
      {
        type: "p",
        text: "No. Vallejo 420 MD provides online consultations to patients in Vallejo and nearby communities, including Benicia, American Canyon, Fairfield, Napa, Hercules, Crockett, Martinez, Richmond, and San Pablo.",
      },
      {
        type: "p",
        text: "You do not need to live in Vallejo to schedule an online consultation. However, if you apply for an optional California Medical Marijuana Identification Card (MMIC), you must apply through the county where you reside. Vallejo residents must apply through Solano County.",
      },
    ],
  },
  {
    id: "rec-age-18-20",
    category: "recommendation",
    question: "Can I get evaluated if I’m 18, 19 or 20?",
    blocks: [
      {
        type: "p",
        text: "Yes. California residents aged 18–20 can receive a medical cannabis evaluation. They need a physician’s recommendation or a county-issued MMIC to purchase medical cannabis.",
      },
    ],
  },
  {
    id: "rec-tell-doctor",
    category: "recommendation",
    question:
      "Should I tell my regular doctor or my Kaiser, Sutter, or other healthcare insurance provider?",
    blocks: [
      {
        type: "p",
        text: "You are not generally required to notify your regular doctor or health insurance provider when obtaining a medical marijuana recommendation in California. However, discussing cannabis use with your doctor can help them review potential interactions with medications and consider your overall health.",
      },
    ],
  },
  {
    id: "rec-federal",
    category: "recommendation",
    question:
      "I work for the federal government, the military or a federal contractor. Does that change anything?",
    blocks: [
      {
        type: "p",
        text: "Yes. A California recommendation does not change federal rules. Active-duty service members, many federal employees and some federal contractors (including some at nearby Travis Air Force Base) are bound by federal drug policies, and drug tests can still apply. Ask your employer or human resources department before you start.",
      },
      {
        type: "p",
        text: "California’s off-duty cannabis law protects many private-sector workers, with exceptions for federal jobs and contracts and certain building and construction trades.",
      },
    ],
  },
  // Buying In Vallejo
  {
    id: "buy-where",
    category: "buying",
    question: "Where can I buy medical cannabis in Vallejo?",
    blocks: [
      {
        type: "p",
        text: "Buy only from retailers that have both a state license and a City of Vallejo permit. The City publishes an interactive map and a list of permitted retail operators on its Cannabis Program page. The addresses on that list are mostly along Sonoma Boulevard, Broadway, Tennessee Street, Capitol Street, Springs Road, Benicia Road and Lewis Brown Drive. The list can change, so check it before you go.",
      },
    ],
  },
  {
    id: "buy-bring",
    category: "buying",
    question: "What do I bring to a Vallejo dispensary?",
    blocks: [
      {
        type: "p",
        text: "Bring your government-issued photo ID and your doctor’s recommendation. If you have a state medical ID card (MMIC), bring that too. The tax exemption described below requires a valid MMIC plus your photo ID. Each store sets its own check-in rules, so call ahead if you are unsure.",
      },
    ],
  },
  {
    id: "buy-delivery",
    category: "buying",
    question: "Do Vallejo dispensaries deliver?",
    blocks: [
      {
        type: "p",
        text: "Many do. When Vallejo’s council adopted its 2018 ordinance, it allowed the city’s permitted dispensaries to deliver. Delivery menus, fees, and service areas vary by store, so ask the retailer directly.",
      },
    ],
  },
  {
    id: "buy-tax",
    category: "buying",
    question: "Does Vallejo charge a local tax on medical cannabis?",
    blocks: [
      {
        type: "p",
        text: "According to the City’s published tax schedule (last updated 2019), the local marijuana business tax rate is 7 percent of gross receipts for adult-use retail sales, and there is no rate for retail sales of medicinal cannabis. The City defines medicinal cannabis as cannabis sold to a person who holds a California Medical Marijuana Identification Card. Whether that shows up in the shelf price depends on the retailer, so confirm with the shop and the City.",
      },
    ],
  },
  {
    id: "buy-savings",
    category: "buying",
    question: "How much will I really save with a medical ID card in Vallejo?",
    blocks: [
      {
        type: "p",
        text: "Two layers may apply: the state sales and use tax exemption, which requires a valid MMIC and photo ID at the register, and the City’s rate for medicinal sales described above. The state’s cannabis excise tax still applies. Savings depend on how much you buy, so compare the card’s cost and the wait for it against what you spend.",
      },
    ],
  },
  // Solano County MMIC
  {
    id: "mmic-where",
    category: "mmic",
    question: "Where do Vallejo residents apply for the state medical ID card?",
    blocks: [
      {
        type: "p",
        text: "In Solano County, applications are processed by Public Health’s Vital Statistics office at 275 Beck Avenue, Fairfield, CA 94533. Their county page lists phone hours of Monday to Friday, 8:00 a.m. to 1:00 p.m., and the number 707-784-8060. At the time we checked, the page said the lobby was closed to the public, so call before you go to confirm how appointments work.",
      },
    ],
  },
  {
    id: "mmic-docs",
    category: "mmic",
    question:
      "What documents do I need to apply for a medical marijuana ID card in Solano County?",
    blocks: [
      { type: "p", text: "To apply for a Medical Marijuana Identification Card (MMIC) in Solano County, bring:" },
      {
        type: "ul",
        items: [
          "A completed MMIC application.",
          "A copy of your medical recommendation or physician's written documentation.",
          "A government-issued photo ID.",
          "Proof of Solano County residency, such as a utility bill, lease, or DMV registration.",
        ],
      },
    ],
  },
  {
    id: "mmic-cost",
    category: "mmic",
    question: "How much does the card cost, and is there a Medi-Cal discount?",
    blocks: [
      {
        type: "p",
        text: "California caps MMIC application and renewal fees at $100. Medi-Cal beneficiaries receive a 50% fee reduction, and eligible indigent patients may qualify for a fee waiver. Solano County sets its fee within these limits. Call 707-784-8060 to confirm the current fee.",
      },
    ],
  },
  {
    id: "mmic-timeline",
    category: "mmic",
    question: "How long does it take, and how long does the card last?",
    blocks: [
      {
        type: "p",
        text: "Solano County has up to 30 days to verify your application and 5 additional days to make your Medical Marijuana Identification Card (MMIC) available. Allow up to 35 days for processing. The card is valid for up to one year and must be renewed with updated physician documentation.",
      },
    ],
  },
  {
    id: "mmic-required",
    category: "mmic",
    question: "Is the card required to buy cannabis in Vallejo?",
    blocks: [
      {
        type: "p",
        text: "No. Getting a California Medical Marijuana Identification Card (MMIC) is voluntary. You can purchase medical cannabis from a licensed Vallejo dispensary with a valid physician's recommendation. An MMIC may also provide tax benefits to eligible patients and help verify your qualified patient status.",
      },
    ],
  },
  // Using Cannabis In Vallejo
  {
    id: "use-public",
    category: "using",
    question:
      "Can I smoke or vape cannabis in Vallejo parks, on the waterfront or on sidewalks?",
    blocks: [
      {
        type: "p",
        text: "No. California law bans cannabis smoking and vaping in public places. News reports on Vallejo’s 2022 smoke-free ordinance say it also bars smoking in parks, on sidewalks and at public events. Public use can bring citations, so consume only on private property where it is allowed.",
      },
    ],
  },
  {
    id: "use-apartment",
    category: "using",
    question:
      "I live in an apartment or condo in Vallejo. Can I smoke or vape at home?",
    blocks: [
      {
        type: "p",
        text: "Probably not. In May 2022, the Vallejo City Council voted 4–1 to prohibit smoking in and around multi-unit residential buildings. Local reports describe the ban as covering cannabis smoke and vaping, and enforcement falls mainly on landlords and property managers. Check your lease and the ordinance, and ask us about options that produce no smoke, such as edibles, tinctures and topicals.",
      },
    ],
  },
  {
    id: "use-landlord",
    category: "using",
    question: "Can my landlord stop me from using or growing cannabis?",
    blocks: [
      {
        type: "p",
        text: "Yes, within limits. Landlords can set their own rules about smoking and growing. Federally assisted housing, including some Housing Authority and Section 8 units, follows federal law, which still prohibits cannabis. Read your lease and talk to your property manager before you use or grow.",
      },
    ],
  },
  {
    id: "use-grow",
    category: "using",
    question: "Can I grow cannabis at home in Vallejo?",
    blocks: [
      {
        type: "p",
        text: "State law lets a qualified patient keep up to 6 mature or 12 immature plants, but cities can regulate home growing and landlords can restrict it. Check the Vallejo Municipal Code and your lease before you plant. You can reach the City’s cannabis program contact in Planning at (707) 648-5436.",
      },
    ],
  },
  {
    id: "use-drive",
    category: "using",
    question: "Can I drive in Vallejo after using cannabis?",
    blocks: [
      {
        type: "p",
        text: "No. Driving while impaired is illegal anywhere in California, including Vallejo streets, Interstate 80, Highway 29 and Highway 37, and a recommendation is not a defense. Keep cannabis in a sealed package or in the trunk, never within reach of the driver.",
      },
    ],
  },
  {
    id: "use-venues",
    category: "using",
    question:
      "Can I bring cannabis to the Vallejo waterfront, the ferry terminal or Six Flags Discovery Kingdom?",
    blocks: [
      {
        type: "p",
        text: "Don’t. Public places and transit areas are not legal places to consume, and private venues, including theme parks, set their own rules and generally prohibit it. Check with the venue first, and never bring cannabis onto federal property or across state lines.",
      },
    ],
  },
  // Visiting Vallejo 420 MD
  {
    id: "visit-location",
    category: "visiting",
    question: "Where is Vallejo 420 MD, and how do I get there?",
    blocks: [
      {
        type: "p",
        text: "Vallejo 420 MD is an online clinic, so you don't need to travel anywhere. You meet a California-licensed doctor by video from home, your phone or your computer. Our business address is 630 Tennessee St, Unit #2, Vallejo, CA 94590, but your evaluation, approval and recommendation all happen online. Need help? Call us at 707-644-1667.",
      },
    ],
  },
  {
    id: "visit-hours",
    category: "visiting",
    question: "What are your hours?",
    blocks: [
      {
        type: "p",
        text: "We're open 7 days a week, including weekends. Our online evaluation hours are 9:00 am to 6:00 pm.",
      },
    ],
  },
  {
    id: "visit-book",
    category: "visiting",
    question: "How do I book, and what should I expect on arrival?",
    blocks: [
      {
        type: "p",
        text: "Booking takes just a few minutes. Choose your plan (Basic $55 or Gold $99), fill out the short online form and pick a time that works for you. Prefer to talk to someone? Call us at 707-644-1667.",
      },
    ],
  },
  {
    id: "visit-cost",
    category: "visiting",
    question: "How much does an evaluation cost in Vallejo?",
    blocks: [
      {
        type: "p",
        text: "We have two plans, both a one-time fee with no recurring charges:",
      },
      {
        type: "ul",
        items: [
          "Basic Plan, $55 (digital only). It includes a digital recommendation letter, full legal protections statewide and a same-day evaluation.",
          "Gold Plan, $99 (physical card). This is our most popular plan. It includes everything in Basic, plus a plastic ID card delivered via email and a printed copy of your recommendation.",
        ],
      },
    ],
  },
];

export const FAQ_HOME_BOOKING_FORM_HREF = "/#get-applied";

export const CA_CANNABIS_WHATS_LEGAL_URL =
  "https://www.cannabis.ca.gov/consumers/whats-legal/";

export const COMPASSIONATE_USE_ACT_URL =
  "https://oag.ca.gov/medicinal-cannabis";

export const DEA_DRUG_SCHEDULING_URL =
  "https://www.dea.gov/drug-information/drug-scheduling";

export const CDTFA_TAX_RATES_URL =
  "https://cdtfa.ca.gov/taxes-and-fees/rates.aspx";

export const VALLEJO_PERMITTED_OPERATORS_URL =
  "https://www.cityofvallejo.net/our_city/departments_divisions/planning_development_services/cannabis_program/permitted_operators";

export const VALLEJO_CANNABIS_PROGRAM_URL =
  "https://www.cityofvallejo.net/our_city/departments_divisions/planning_development_services/cannabis_program";

export const FAQ_PAGE_NOTICE = {
  consumerAfterActBeforeSchedule:
    " ensures that seriously ill Californians have the right to obtain and use cannabis for medical purposes where medical use is deemed appropriate and has been recommended by a physician who has determined that the person’s health would benefit from the use of medical cannabis. Recommendations must come from an attending physician as defined in Section 11362.7 of the Health and Safety Code. Cannabis is a ",
  consumerAfterSchedule:
    " according to the federal Controlled Substances Act. Activity related to cannabis use is subject to federal prosecution, regardless of the protections provided by state law.",
  disclaimer:
    "This page is general information, not medical or legal advice. Local rules, fees and hours change. Last checked November 2026.",
};