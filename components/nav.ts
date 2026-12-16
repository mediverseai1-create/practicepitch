export type Group = { title: string; links: [string, string][] };
export const solutions: Group[] = [
  { title: "Products", links: [["PracticePitch Practice", "/product/practice"], ["PracticePitch Perform", "/product/perform"], ["Scout Activate", "/product/activate"]] },
  { title: "Use cases", links: [["Onboarding & Certification", "/use-cases/onboarding"], ["Change Rollouts", "/use-cases/change-management"], ["QA & Deal Review", "/use-cases/deal-review"], ["Call Preparation", "/use-cases/pre-call-prep"], ["Hiring", "/use-cases/hiring"]] },
  { title: "Industries", links: [["B2B Software", "/industries/software"], ["Freight & Logistics", "/industries/logistics"], ["Sales Training Agencies", "/industries/training-agencies"], ["Contact Centers", "/industries/call-centres"], ["Banking & Advisory", "/industries/financial-services"]] },
];
export const resources: Group[] = [
  { title: "Learn", links: [["Blog", "/blog"], ["Help Center", "/help"]] },
  { title: "Platform", links: [["Integrations", "/integrations"], ["Security", "/security"]] },
  { title: "Company", links: [["About Us", "/about-us"], ["Enterprise", "/enterprise"]] },
];
export const footer: Group[] = [
  { title: "Product", links: [...solutions[0].links, ["Pricing", "/pricing"], ["Integrations", "/integrations"]] },
  { title: "Company", links: [["About Us", "/about-us"], ["Enterprise", "/enterprise"], ["Blog", "/blog"], ["Help Center", "/help"]] },
  { title: "Legal", links: [["Security", "/security"], ["Privacy Policy", "/privacy-policy"], ["Terms of Service", "/terms-of-service"], ["Cookie Policy", "/cookie-policy"], ["Data Processing", "/dpa"]] },
];
