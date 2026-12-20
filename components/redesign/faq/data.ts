// Shown on /faq and emitted as FAQPage schema by app/faq/layout.tsx.
// Questions without `more` are the ones in Figma. The `more` ones come from the previous FAQ page and show
// after "Read all FAQ", in a topic, or in a search.
export type Faq = { question: string; answer: string; more?: true };

export const TOPICS: { topic: string; faqs: Faq[] }[] = [
  {
    topic: "Getting Started",
    faqs: [
      {
        question: "What is All Talentz?",
        answer:
          "All Talentz places pre-vetted, industry-trained remote professionals with US businesses. Your hire is deployed within 7 days and supported 24/7 from day one.",
      },
      {
        question: "Is All Talentz a job board?",
        answer:
          "No. We source, vet, match and onboard the right professional for you, then keep supporting your hire after they start.",
      },
      {
        question: "How quickly can I get a remote team member started?",
        answer:
          "You'll get a shortlist of vetted candidates within 48 hours, and your new team member can be working in your tools within 7 days.",
      },
      {
        question: "What happens after I submit a talent request?",
        answer:
          "Our team reviews your submission immediately and reaches out to confirm your requirements. Within 48 hours, we identify the right candidates from our talent pool. You get to interview 2 – 3 talents and pick your best candidate. We walk through onboarding, and you are live within 7 days.",
        more: true,
      },
      {
        question: "Is there a minimum team size?",
        answer:
          "No. We work with businesses that need a single specialist and those that need to scale to a full remote team. Start with what you need today.",
        more: true,
      },
      {
        question: "Do I need an account to use All Talentz?",
        answer:
          "You do not need an account to use All Talentz. When you get on the website, you can fill the form and provide your details and we will reach out to you. Alternatively, you could schedule a meeting with a representative on our website.",
        more: true,
      },
      {
        question: "Is there someone I can talk to for a customised solution?",
        answer:
          "Yes! You can schedule a meeting with a representative. We are available to help you out with your custom needs.",
        more: true,
      },
      {
        question: "What happens if a placement is not the right fit?",
        answer:
          "We provide ongoing support and account management after every placement. If there is a fit issue, we work with you to resolve it. Our goal is long-term operational performance, not just filling a role.",
        more: true,
      },
      {
        question: "How reliable are the services All Talentz provides?",
        answer:
          "Our reviews and ratings speak for themselves! We have a 5-star rating all around and our current clients give us a 5-star rating month-on-month.",
        more: true,
      },
      {
        question: "I have requested talent and have not heard back. What do I do?",
        answer:
          "We apologize for any inconvenience caused by the delay in our response. This is a very uncommon situation and we are working hard to prevent it from happening again. Please contact us once more and we will do our best to assist you promptly.",
        more: true,
      },
      {
        question: "I have applied to join the talent pool but have not heard back. What do I do?",
        answer:
          "We apologize for any inconvenience caused by the delay in our response. Hiring managers are usually very busy. Please contact us once more and we will do our best to assist you promptly. And remember, kindness always wins.",
        more: true,
      },
      {
        question: "I missed my meeting with an All Talentz representative. What do I do?",
        answer:
          "If you missed a meeting with an All Talentz representative, you can reschedule for another meeting at the next available time. Our representatives are quite understanding and are ever ready to help you.",
        more: true,
      },
    ],
  },
  {
    topic: "Industries & Roles",
    faqs: [
      {
        question: "What industries does All Talentz serve?",
        answer:
          "Healthcare, technology, construction and restoration, pest control, finance and legal.",
      },
      {
        question: "Can I find any type of remote talent here?",
        answer:
          "We specialise in healthcare, technology, construction and restoration, pest control, finance and legal, and we source beyond these verticals on custom request.",
      },
      {
        question: "Do you offer outsourced medical billing services?",
        answer:
          "Yes. We place medical billing and revenue cycle teams that know your payers and stay HIPAA compliant.",
      },
      {
        question: "Can I outsource software development or IT support?",
        answer:
          "Yes. We place engineers, designers and data teams, including AI/ML engineers, who ship in your stack and your sprint rhythm.",
      },
      {
        // Figma has "[Answer to confirm]" here; this is the answer used on Our Solutions.
        question: "I need hybrid employees. Can I find them here?",
        answer:
          "All Talentz provides remote professionals today. Talk to us about your hybrid needs and we'll work out the best setup for your situation.",
      },
      {
        question: "Do you place legal professionals?",
        answer:
          "Yes. We place paralegals, legal virtual assistants, transcriptionists, contract managers, and legal researchers for law firms and in-house legal teams.",
        more: true,
      },
      {
        question: "Can I hire estimators for my restoration or construction company?",
        answer:
          "Yes. We have placed Xactimate-trained estimators, project administrators, and AR specialists specifically for property restoration and construction businesses.",
        more: true,
      },
    ],
  },
  {
    topic: "Pricing & Savings",
    faqs: [
      {
        question: "How much can I save compared to hiring locally?",
        answer:
          "Up to 75% compared with the total cost of a local hire, with no commitment and no hidden fees.",
      },
      {
        question: "What does an All Talentz hire cost?",
        answer:
          "From $6,000 per year, compared with $85k–$127k for a US full-time salary once taxes, benefits, office and recruitment are included.",
      },
      {
        question: "Are there long-term contracts?",
        answer:
          "No rigid lock-ins. We structure engagements to fit your business stage and operational needs. We will walk you through contract terms during your onboarding call.",
        more: true,
      },
    ],
  },
  {
    topic: "Security & Compliance",
    faqs: [
      {
        question: "Is my data secure with remote staff?",
        answer:
          "Yes. All Talentz is ISO 27001 certified and SOC 2 Type 2 audited, and every professional is vetted and works under those controls.",
      },
      {
        question: "Are your healthcare professionals HIPAA-compliant?",
        answer:
          "Yes. Our healthcare placements, including medical billing specialists and healthcare admins, are trained and vetted for HIPAA compliance.",
        more: true,
      },
    ],
  },
];
