export type SeoPageIntroKey =
  | "home"
  | "contact"
  | "policy"
  | "sitemap"
  | "get-your-card"
  | "about-us"
  | "editorial-team"
  | "editorial-author"
  | "our-doctors"
  | "physician-profile"
  | "faq";

export const seoPageIntros: Record<
  SeoPageIntroKey,
  { title: string; paragraphs: string[] }
> = {
  home: {
    title: "About Vallejo 420 MD online evaluations",
    paragraphs: [
      "Vallejo 420 MD helps California patients schedule secure video visits with independent, licensed physicians for medical cannabis evaluations. We are a telehealth coordination service—not a dispensary—and pricing is transparent before you complete booking.",
      "Serving Vallejo, Benicia, Fairfield, American Canyon, and nearby areas, we focus on clear instructions, HIPAA-aware technology, and support during business hours. Recommendations are issued only when a physician determines they are medically appropriate under state law.",
      "California’s medical cannabis program requires a written recommendation from a licensed physician for patients who meet qualifying criteria. Adult patients may also use recreational cannabis in many settings, but a medical recommendation can offer documentation for certain employment, housing, or caregiver situations as allowed by law.",
      "Before your visit, gather a valid government ID and a list of current medications or conditions you want to discuss. The evaluating doctor will review your history by video, answer questions, and explain next steps if a recommendation is approved.",
      "After approval, you receive documentation electronically according to your plan. County Medical Marijuana Identification Cards (MMIC) are optional and processed separately through your county program when you choose a plan that includes MMIC support.",
    ],
  },
  contact: {
    title: "How we help Vallejo and Solano County patients",
    paragraphs: [
      "Vallejo 420 MD is an online telehealth service that connects California residents with independent, state-licensed physicians for medical cannabis evaluations. We do not sell cannabis products. Our team can answer questions about scheduling, pricing, refund terms, and what to expect during a secure video visit.",
      "If you already have an appointment, use the phone number or email on this page for appointment-related support. For medical emergencies, call 911 or go to the nearest emergency room. This site provides general information, not personalized medical advice.",
      "Our office at 630 Tennessee St Unit 2 in Vallejo is available for patients who prefer in-person support for scheduling or pickup options tied to specific plans. Hours are typically seven days a week from 9:00 a.m. to 6:00 p.m.; confirm current hours before visiting.",
      "Common reasons patients call include rescheduling a video visit, questions about digital versus physical recommendation packages, and help uploading ID or intake forms. We cannot discuss another person’s appointment without their authorization.",
      "Email works well for non-urgent policy questions, billing receipts, or accessibility requests. Include the name on the booking and the best callback number so we can resolve your request in one reply when possible.",
    ],
  },
  policy: {
    title: "Why these policies matter for your evaluation",
    paragraphs: [
      "Medical cannabis evaluations involve personal and health information. The documents listed on this page explain how Vallejo 420 MD handles privacy, telehealth consent, refunds, shipping for physical cards, and accessibility. They also describe the limits of our platform: we connect you with licensed physicians, who make independent medical decisions.",
      "Read the policy that matches your question before you book. If anything is unclear, contact our team. We update these pages when laws, workflows, or standards change.",
      "Telehealth consent explains how video visits work, your rights as a patient, and when a physician may decline to issue a recommendation. Privacy and HIPAA documents describe how health information is stored, shared with evaluating clinicians, and protected on our systems.",
      "Refund and shipping policies set expectations for digital delivery timelines, optional physical card fulfillment, and charge disputes. Editorial and disclaimer policies explain how educational content is produced and that site copy is not individualized medical advice.",
      "If you need accommodations to use this website or complete booking, the accessibility statement outlines how to request help. We aim to respond to accessibility feedback promptly.",
    ],
  },
  sitemap: {
    title: "Using this sitemap",
    paragraphs: [
      "This page lists the main public URLs on vallejo420md.com so visitors and search engines can find core content quickly. It mirrors the XML sitemap crawlers use at /sitemap.xml.",
      "You will find paths for medical marijuana evaluations, physician profiles, patient FAQs, editorial standards, and legal policies. URLs may be added or removed as the site grows.",
      "Core marketing pages describe our Vallejo telehealth service, pricing, and service areas. Physician and editorial directories link to individual profiles with credentials and roles on the site.",
      "Policy documents live under /policy/ with separate pages for privacy, telehealth consent, refunds, and related compliance topics. FAQs collect answers to scheduling and eligibility questions in one searchable list.",
      "Search engines should prefer the canonical HTTPS URLs shown here. If you manage SEO tools, compare this table to your crawl coverage to confirm important paths are indexed.",
    ],
  },
  "get-your-card": {
    title: "Medical marijuana evaluations in Vallejo, California",
    paragraphs: [
      "California law allows qualifying patients to use medical cannabis with a physician’s recommendation. Vallejo 420 MD offers an online intake process and video consultations with licensed doctors serving Vallejo and nearby communities.",
      "Plan pricing is shown before you complete booking. A recommendation is issued only when the evaluating physician determines it is medically appropriate. Optional county MMIC cards are separate from the physician recommendation.",
      "Most patients complete intake on a phone or computer, upload ID, and choose a visit time that fits their schedule. You meet the doctor by private video to review symptoms, prior treatments, and whether cannabis may be a reasonable part of your care plan.",
      "Basic plans emphasize fast digital documentation; upgraded plans may include printed materials or MMIC-related support described at checkout. None of our plans include cannabis products—only physician evaluation services.",
      "If you are unsure whether you qualify, read the FAQ or speak with our support team about general requirements. Final eligibility is always decided by the licensed physician who conducts your visit.",
    ],
  },
  "about-us": {
    title: "Local service, statewide telehealth standards",
    paragraphs: [
      "We are based in downtown Vallejo and built this service for patients who want a straightforward path to a medical cannabis evaluation without unnecessary travel. Physicians on the platform follow applicable California telehealth and medical cannabis rules.",
      "Vallejo 420 MD is not a dispensary or pharmacy. We focus on education, scheduling, and technology that supports licensed clinicians.",
      "Solano County patients use our service from home, work, or mobile devices throughout Vallejo, Benicia, Fairfield, and surrounding neighborhoods. We emphasize plain language, responsive support, and respect for patient privacy.",
      "Our team coordinates appointments and technology; medical decisions remain with independent doctors who hold active California licenses. We publish physician and editorial profiles so you know who stands behind patient education on this site.",
      "We continuously improve forms, accessibility, and content based on patient questions and changes in California regulations. Feedback sent through contact channels helps us prioritize updates.",
    ],
  },
  "editorial-team": {
    title: "How we publish patient education",
    paragraphs: [
      "Articles and guides on this site are researched, written, and reviewed using the workflow described on this page. Medical authors and reviewers help keep California-specific information accurate and understandable.",
      "Educational content does not replace advice from your own healthcare providers. Always confirm current state and local rules before making decisions about medical cannabis.",
      "Contributors document sources such as California Department of Cannabis Control materials, Medical Board guidance, and peer-reviewed literature when applicable. Complex topics are broken into steps patients can follow before and after an evaluation.",
      "We separate marketing claims from clinical facts and flag when laws may differ by city or county. Dates on articles and policies indicate when material was last reviewed.",
      "If you spot an error, contact us with the page URL so editors can investigate and correct it. Corrections are noted when they affect medical or legal guidance.",
    ],
  },
  faq: {
    title: "Medical cannabis evaluations — common questions",
    paragraphs: [
      "These answers cover scheduling, pricing, eligibility basics, and what to expect from a telehealth visit at Vallejo 420 MD. They are general information for California patients and may not cover every individual situation.",
      "Laws and county rules can change. If you need advice about your health or a specific diagnosis, speak with a licensed physician during your evaluation or with your usual care team.",
      "Questions about cost, turnaround time, and ID requirements appear most often; use category filters to jump to a topic. Answers link to policies or booking when a deeper document is available.",
      "Minors, caregivers, and out-of-state visitors face specific rules in California. FAQ entries highlight when you should confirm details with official state resources or your evaluating physician.",
      "Still stuck? Contact support with your question—we can clarify how our process works even though we cannot provide personal medical advice by email or chat.",
    ],
  },
  "our-doctors": {
    title: "Licensed physicians on the platform",
    paragraphs: [
      "Doctors listed here are independent, California-licensed physicians who conduct medical cannabis evaluations through Vallejo 420 MD. Each clinician makes their own medical decisions and follows applicable telehealth standards.",
      "Profile pages summarize training and practice focus areas. Choosing a physician does not guarantee approval for a recommendation; eligibility depends on your history and current California law.",
      "You can verify active licensure at the Medical Board of California using the license number shown on each profile. Vallejo 420 MD displays credentials supplied by physicians and updates profiles when information changes.",
      "Evaluations are conducted by secure video. Physicians may ask about prior treatments, current prescriptions, and symptoms relevant to your request for a recommendation.",
      "If a physician is unavailable at your preferred time, booking may offer another qualified doctor on the platform. Continuity of care for follow-up questions is handled according to each physician’s practice policy.",
    ],
  },
  "physician-profile": {
    title: "About physician evaluations",
    paragraphs: [
      "This profile describes a licensed doctor who may conduct secure video evaluations for qualifying patients. Vallejo 420 MD provides scheduling technology and patient support; clinical judgment rests with the physician.",
      "Recommendations are issued only when medically appropriate. This page is informational and does not establish a doctor–patient relationship until you complete intake and are seen by the clinician.",
      "Training, board certification, and practice history listed here help patients understand the doctor’s background. License numbers can be checked on the Medical Board of California website.",
      "During a visit, the physician may discuss risks, benefits, and alternatives to cannabis as part of informed consent. Declining to recommend cannabis does not reflect poorly on you as a patient—it reflects clinical judgment.",
      "For records requests or clinical follow-up after a visit, use contact channels on your recommendation documents or reach our support team for routing assistance.",
    ],
  },
  "editorial-author": {
    title: "Medical review and author standards",
    paragraphs: [
      "Profiles on this page describe the credentials and experience of contributors who write or review Vallejo 420 MD content. Biographies summarize education, board certifications where applicable, and areas of clinical or regulatory expertise relevant to patient education.",
      "Author pages are intended for transparency, not as a patient–physician relationship. For personal medical questions, talk with a licensed clinician who knows your health history.",
      "Medical authors may hold active clinical licenses or retired practice experience; writers with legal or regulatory backgrounds focus on compliance topics. Each profile lists professional links where available for independent verification.",
      "Content attributed to these contributors undergoes fact-checking against current California guidance before publication. Updates may be triggered by regulatory changes or clinician feedback.",
      "Patients should use this information to understand who shaped an article’s tone and accuracy, then confirm details with their evaluating physician during a telehealth visit.",
    ],
  },
};