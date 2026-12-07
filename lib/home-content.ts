export const homeMeta = {
  title: "Medical Marijuana Card Vallejo, CA | Online 420 Evaluation ",
  description:
    "Book your online medical marijuana evaluation in Vallejo. Meet a California-licensed doctor by video for your 420 evaluation. Plans from $55. Get started today!",
  url: "https://vallejo420md.com",
};

export const homeHero = {
  eyebrow: "Vallejo, CA | Online Medical Marijuana Evaluations",
  title: "Get Your Medical Marijuana Card in Vallejo, CA",
  subheading:
    "We connect you with a California-licensed doctor for your 420 evaluation in Vallejo. Patients from Downtown to South Vallejo can explore their eligibility for a medical marijuana recommendation through a video consultation, with no clinic visit.",
  proofPoints: [
    "California-Licensed Physicians",
    "Private Video Consultations",
    "Transparent Fees & Refund Terms",
  ],
};

export const homeProcess = {
  title: "How to Get a Medical Marijuana Card in Vallejo",
  intro:
    "The process of getting a medical marijuana card in Vallejo starts with a few simple steps. Set aside a few minutes to submit your information and prepare for your evaluation with a California-licensed physician, who can issue a written recommendation if you qualify.",
  steps: [
    {
      name: "Book Your Vallejo Evaluation",
      text: "Complete a short online form and provide your California ID and relevant medical history to begin your evaluation.",
    },
    {
      name: "Meet Your Doctor by Video",
      text: "Discuss your medical history and how your condition affects your daily life with a California-licensed physician to determine if you qualify for a recommendation.",
    },
    {
      name: "Receive Your Recommendation",
      text: "If approved, you’ll receive a written medical marijuana recommendation for legal access at licensed California dispensaries, plus an optional wallet-sized ID card for convenience.",
    },
  ],
  asideTitle: "Do I Need a State MMIC Card?",
  aside:
    "A written recommendation from your doctor is generally sufficient to purchase medical marijuana at licensed California dispensaries. A state-issued Medical Marijuana Identification Card (MMIC) is optional but may offer eligible cardholders a sales and use tax exemption.",
};

export const homeEvaluation = {
  title: "Start Your Vallejo Medical Marijuana Evaluation Today",
  body: "Fill out the short form to get your evaluation started. After that, you’ll complete a few quick steps online and meet a licensed California doctor by video. Your doctor will review your medical history and talk with you about whether medical cannabis is the right fit for your needs.",
  privacy:
    "Your personal information is handled according to applicable privacy laws and the provider's privacy policies.",
};

export type HomeEvaluationPhysician = {
  slug: string;
  name: string;
  role: string;
  photoSrc: string;
  bio: string;
  credentials: { label: string; value: string }[];
};

export const homeEvaluationPhysicians = {
  title: "Meet Our Physicians",
  intro: "All evaluations are performed by a California-licensed physician.",
  items: [
    {
      slug: "rick-rieser",
      name: "Dr. Rick Rieser, MD",
      role: "Nuclear Medicine Physician",
      photoSrc: "/media/rick-rieser.webp",
      bio: "Dr. Rick Rieser, MD, is a California physician specializing in nuclear medicine who provides medical cannabis evaluations. He brings extensive clinical experience and a thoughtful approach to reviewing each patient’s medical history and eligibility for a recommendation.",
      credentials: [
        { label: "NPI Number", value: "1740735737" },
        {
          label: "Board certification",
          value: "American Board of Nuclear Medicine",
        },
        { label: "Years in practice", value: "10 years" },
        
      ],
    },
    {
      slug: "johnathan-miller",
      name: "Dr. Johnathan Miller, MD",
      role: "General Medicine Physician",
      photoSrc: "/media/johnathan-miller.webp",
      bio: "Dr. Johnathan Miller, MD, is a California-licensed physician whose background includes general medicine and postgraduate training in orthopaedic surgery. He takes a patient-centered approach to medical cannabis evaluations through secure video visits.",
      credentials: [
        { label: "NPI Number", value: "1235623372" },
        {
          label: "Education",
          value:
            "Columbia University Vagelos College of Physicians and Surgeons (MD, 2018)",
        },
        { label: "Years in practice", value: "8 years" },
      ],
    },
  ] satisfies HomeEvaluationPhysician[],
};

export const homeBenefits = {
  title: "Benefits of a Vallejo Medical Marijuana Card",
  intro:
    "A medical marijuana recommendation from a California-licensed physician can help you access medical cannabis at licensed dispensaries. Explore the benefits of having a recommendation and the additional advantages an optional state-issued ID card may offer.",
  taxHeadline: "The MMIC may remove sales and use tax",
  taxFootnote: "*For eligible cardholders",
  items: [
    {
      title: "Tax difference",
      body: "An official California MMIC may qualify you for an exemption from sales and use tax on qualifying medicinal cannabis purchases. A recommendation alone does not.",
    },
    {
      title: "Dispensary access",
      body: "Your written recommendation is the document you bring to licensed California dispensaries. Each dispensary sets its own rules for ID and verification, so bring your recommendation and a valid ID.",
    },
    {
      title: "Convenient Online Evaluations",
      body: "Meet with a California-licensed physician through a video consultation without traveling to a clinic. Discuss your medical history and explore whether medical cannabis is appropriate for your needs.",
      bodyExtra:
        "Join securely from any device at a time that suits you, and get your questions answered before and after your visit.",
    },
    {
      title: "Personalized Medical Assessment",
      body: "Your physician reviews your medical history, symptoms, and individual circumstances to determine whether a medical marijuana recommendation is appropriate for you.",
    },
  ],
};

export const homeConditions = {
  title: "Qualifying Conditions for a Medical Marijuana Card in Vallejo",
  intro:
    "California law recognizes a wide range of conditions for medical cannabis, and your doctor decides what’s right for you after reviewing your history. Here are the conditions our doctors most often evaluate.",
  items: [
    "Arthritis",
    "Cancer",
    "Chronic Pain",
    "Glaucoma",
    "HIV/AIDS",
    "Migraine",
    "Seizures and Epilepsy",
    "Severe Nausea",
    "Persistent Muscle Spasms",
    "Cachexia",
    "Anorexia",
    "Fibromyalgia",
  ],
  noteTitle: "Don’t see your condition?",
  note: "If your condition isn’t listed among the official qualifying ones, our licensed 420 doctors will carefully review your medical history to determine if medical cannabis is suitable for you.",
};

export const homePricing = {
  title: "Medical Marijuana Card Cost in Vallejo",
  plans: [
    {
      name: "Basic Plan",
      blurb: "Everything you need for legal protection.",
      price: "$55",
      unit: "Digital Only",
      featured: false,
      features: [
        "Digital recommendation letter",
        "Full legal protections statewide",
        "Same-day evaluation",
      ],
    },
    {
      name: "Gold Plan",
      blurb: "Our most popular plan, with a physical card.",
      price: "$99",
      unit: "Physical Card",
      featured: true,
      features: [
        "Everything in Basic",
        "Plastic ID card",
        "Printed recommendation copy",
      ],
    },
  ],
  feeNote: "One-time fee. No recurring charges.",
  transparency: {
    prefix: "All prices are shown up front, and our ",
    linkText: "refund policy",
    suffix: " applies if the doctor does not approve you.",
  },
};

export const homeAreas = {
  titleLine1: "Online Medical Marijuana",
  titleAmber: "Evaluation Near Vallejo",
  intro:
    "Vallejo 420 MD offers online medical marijuana evaluations for eligible patients in Vallejo and nearby communities, including Benicia, Fairfield, and American Canyon. Connect with a California-licensed physician through a video consultation without traveling to a clinic.",
  items: [
    "Downtown Vallejo",
    "Glen Cove",
    "Mare Island",
    "Hiddenbrooke",
    "South Vallejo",
  ],
};

export const homeReviews = {
  title: "What Vallejo Patients Say About Vallejo 420 MD",
  intro:
    "The examples below show the kind of experience patients may value when choosing a convenient online evaluation.",
  items: [
    {
      quote:
        "Great place, been using their services for years! Its always fast and there are many appointment times to choose from. Always check them out first!",
      name: "Rachel S.",
      // location: "Vallejo, CA",
    },
    {
      quote:
        "This place has a very smooth process. I came I for a walk in, filled out paperwork about my medical condition, and then met with a doctor. All of this took less than 20 mins. I highly recommend!",
      name: "Josephine C.",
      // location: "Vallejo, CA",
    },
    {
      quote:
        "They are nice and clean with super fast easy service! We came in and it wasn't over corwed or cliché with the glass cabinet doors it looked like a real office and the employee was soooo nice to deal with! (She didn't kill my high lmao) My kids dad getting his medical paperwork and its so simple I'll be back to get mines in a few days and why am I so excited as well lol!!! Anyway my goto club in our new neighborhood!!",
      name: "Felyca W.",
      // location: "Benicia, CA",
    },
    {
      quote:
        "I came in and got a same day appt with only 5-10 min wait. That was awesome. I even got a flyer for discount off of my renewal prescription. This place was cool. I'm referring my friends.",
      name: "Gwendelynn F.",
      // location: "Fairfield, CA",
    },
    {
      quote:
        "Fast and efficient. Exactly what I was looking for. Small facility. The receptionist is friendly and thorough and the doctor gets the job done. Couldn't ask for more.",
      name: "Kimberly W.",
      // location: "American Canyon, CA",
    },
    {
    quote:
      "Quick in and out service, even with doing a walk in! The person at the front was very friendly, professional, and personable. The doctor was friendly and approachable as well and my friend felt comfortable disclosing their ailments to him. I would highly recommend this place and it was reasonably priced!",
      name:"Jaime P."
    },
    {
      quote:"I had a very pleasant experience here today. I was hesitant at first, I made an appointment for a consultation online anyway and came in. I was greeted by a very friendly woman who was easy on the eyes. She was very helpful and informative. I filled out all the necessary medical forms and additional info they needed. I was able to see the doctor quickly, he was very quick to help me out and get me on my way. No problems whatsoever. I will return. Thank you.",
      name:"Brad K."
    }
  ],
  disclaimer:
    "Patient Review Examples for Vallejo 420 MD. Illustrative content, not verified patient testimonials.",
};

export const homeFaqs = [
  {
    question: "How much does it cost to see a marijuana doctor in Vallejo?",
    answer:
      "Vallejo 420 MD plans start at $55 for a digital recommendation. A printed copy or ID card costs more. All prices are shown up front, and our refund policy applies if the doctor does not approve you.",
  },
  {
    question: "Where can I get a medical marijuana card in Vallejo?",
    answer:
      "Online, through a video visit with a licensed California doctor at Vallejo 420 MD. Our office is at 630 Tennessee St, Unit 2, Vallejo, CA, if you would rather call or visit.",
  },
  {
    question: "How to get a medical marijuana card in Vallejo?",
    answer:
      "Book online, share your medical history, then meet a licensed California doctor by video. If the doctor finds medical cannabis appropriate, you receive a written recommendation. The doctor decides eligibility.",
  },
  {
    question: "How long does a medical marijuana evaluation in Vallejo take?",
    answer:
      "The video visit usually takes about 10 to 15 minutes. Your total wait depends on doctor availability, and you can see the next open appointment when you book online.",
  },
  {
    question: "Can I renew my medical marijuana card in Vallejo online?",
    answer:
      "Yes. Renewal is a short online visit with a licensed doctor, best done before your recommendation expires. A new recommendation is issued only if the doctor approves it.",
  },
  {
    question: "Is my information private at Vallejo 420 MD?",
    answer:
      "Yes. Visits use HIPAA-compliant telehealth, and your health information is kept confidential and shared only with your consent or as the law requires. See our Privacy and HIPAA policies.",
  },
  {
    question: "What do I need for my Vallejo medical marijuana evaluation?",
    answer:
      "A valid government photo ID, a short medical history, and a phone or computer with video and internet. Have your current medications and diagnoses handy.",
  },
  {
    question: "Is a medical marijuana recommendation in Vallejo the same as a prescription?",
    answer:
      "No. In California doctors issue a recommendation, not a prescription, because cannabis is federally controlled. The written recommendation serves as your medical documentation.",
  },
  {
    question: "What is the difference between a recommendation and an MMIC card in Vallejo?",
    answer:
      "A recommendation comes from a doctor. An MMIC is a county-issued ID card, and holders may be exempt from sales tax. You apply for the MMIC through your county health department.",
  },
];

export const homeFinalCta = {
  title: "Ready to Apply for Your Medical Marijuana Card in Vallejo?",
  body: "Book your appointment today. The doctor decides eligibility. If you do not qualify, our refund policy provides a 100% refund of the evaluation fee.",
};
