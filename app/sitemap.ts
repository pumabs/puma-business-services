import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.puma-bs.co.uk";

  return [
    {
      url: `${baseUrl}/`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/services`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/testimonials`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
  url: `${baseUrl}/knowledge-hub`, changeFrequency: "monthly", priority: 0.8,
},
{ url: `${baseUrl}/knowledge-hub/sole-trader-or-limited-company`, changeFrequency: "monthly", priority: 0.7 },
{ url: `${baseUrl}/knowledge-hub/saving-for-self-assessment`, changeFrequency: "monthly", priority: 0.7 },
{ url: `${baseUrl}/knowledge-hub/profit-versus-cash`, changeFrequency: "monthly", priority: 0.7 },
{ url: `${baseUrl}/knowledge-hub/electric-company-car-2027`, changeFrequency: "monthly", priority: 0.7 },
{
  url: `${baseUrl}/knowledge-hub/cis-deductions-for-subcontractors`, changeFrequency: "monthly", priority: 0.7 },
{ url: `${baseUrl}/knowledge-hub/limited-company-director-expenses`, changeFrequency: "monthly", priority: 0.7 },
{ url: `${baseUrl}/knowledge-hub/small-business-tax-dates-2027`, changeFrequency: "monthly", priority: 0.7 },
{ url: `${baseUrl}/knowledge-hub/salary-dividends-2027-28`, changeFrequency: "monthly", priority: 0.7 },
{ url: `${baseUrl}/knowledge-hub/minimum-day-rate`, changeFrequency: "monthly", priority: 0.7 },
{ url: `${baseUrl}/knowledge-hub/working-from-home-expenses`, changeFrequency: "monthly", priority: 0.7 },
{ url: `${baseUrl}/knowledge-hub/making-tax-digital-april-2027`, changeFrequency: "monthly", priority: 0.7 },
{ url: `${baseUrl}/knowledge-hub/directors-loan-account`, changeFrequency: "monthly", priority: 0.7 },
{ url: `${baseUrl}/knowledge-hub/first-employee-cost`, changeFrequency: "monthly", priority: 0.7 },
{ url: `${baseUrl}/knowledge-hub/corporation-tax-marginal-relief`, changeFrequency: "monthly", priority: 0.7 },
{ url: `${baseUrl}/knowledge-hub/buying-a-business-van`, changeFrequency: "monthly", priority: 0.7 },
{ url: `${baseUrl}/knowledge-hub/business-records-checklist`, changeFrequency: "monthly", priority: 0.7 },
{ url: `${baseUrl}/knowledge-hub/when-to-register-for-vat`, changeFrequency: "monthly", priority: 0.7 },
{ url: `${baseUrl}/knowledge-hub/xero-bank-reconciliation`, changeFrequency: "monthly", priority: 0.7 },
{ url: `${baseUrl}/knowledge-hub/choosing-an-accountant`, changeFrequency: "monthly", priority: 0.7 },
{ url: `${baseUrl}/knowledge-hub/starting-a-business-buxton-high-peak`, changeFrequency: "monthly", priority: 0.7 },
{ url: `${baseUrl}/updates`,
  lastModified: new Date(),
  changeFrequency: "weekly",
  priority: 0.7,
},
    {
      url: `${baseUrl}/privacy`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
  url: `${baseUrl}/cookies`,
  lastModified: new Date(),
  changeFrequency: "yearly",
  priority: 0.3,
},
  ];
}
