export type Group = { title: string; links: [string, string][] };
export const solutions: Group[] = [
  { title: "Products", links: [["PracticePitch Practice", "/product/practice"], ["PracticePitch Perform", "/product/perform"], ["Scout Activate", "/product/activate"]] },
  { title: "Use cases", links: [["Onboarding & Certification", "/use-cases/onboarding"], ["Change Rollouts", "/use-cases/change-management"], ["QA & Deal Review", "/use-cases/deal-review"], ["Call Preparation", "/use-cases/pre-call-prep"], ["Hiring", "/use-cases/hiring"]] },
  { title: "Industries", links: [["B2B Software", "/industries/software"], ["Freight & Logistics", "/industries/logistics"], ["Sales Training Agencies", "/industries/training-agencies"], ["Call Centres", "/industries/call-centres"], ["Banking & Advisory", "/industries/financial-services"]] },
];
export const resources: Group[] = [
  { title: "Learn", links: [["Blog", "/blog"], ["Customer Scenarios", "/case-studies"], ["Demos", "/demos"], ["Help Centre", "/help"]] },
  { title: "Product news", links: [["Change Log", "/change-log"], ["Integrations", "/integrations"], ["Competitions", "/competitions"]] },
  { title: "Company", links: [["About Us", "/about-us"], ["Careers", "/careers"], ["Partners", "/partners"], ["Wall of Love", "/wall-of-love"]] },
];
export const footer: Group[] = [
  { title: "Company", links: [["Pricing", "/pricing"], ["Help Centre", "/help"], ["Careers", "/careers"], ["About Us", "/about-us"], ["Enterprise", "/enterprise"]] },
  { title: "Product", links: solutions[0].links },
  { title: "Use Cases", links: solutions[1].links },
  { title: "Legal", links: [["Security", "/security"], ["Privacy Policy", "/privacy-policy"], ["Terms of Service", "/terms-of-service"], ["Cookie Policy", "/cookie-policy"], ["Data Processing", "/dpa"], ["Data Access Request", "/dsar-form"]] },
  { title: "Resources", links: [["Demos", "/demos"], ["Blog", "/blog"], ["Change Log", "/change-log"], ["Competitions", "/competitions"], ["Customer Scenarios", "/case-studies"], ["Integrations", "/integrations"], ["Partners", "/partners"], ["Wall of Love", "/wall-of-love"]] },
  { title: "Industries", links: solutions[2].links },
];
