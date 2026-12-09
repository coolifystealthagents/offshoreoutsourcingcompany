const DATE='2026-09-10', IMAGE='/philippines-operations-team.svg';
const refs='References: NIST Cybersecurity Framework 2.0, https://doi.org/10.6028/NIST.CSWP.29; NIST Privacy Framework, https://www.nist.gov/privacy-framework; U.S. Bureau of Labor Statistics Occupational Outlook Handbook, https://www.bls.gov/ooh/office-and-administrative-support/home.htm; U.S. Small Business Administration guidance on hiring and managing employees, https://www.sba.gov/business-guide/manage-your-business/hire-manage-employees. Accessed September 10, 2026.';
const study=(slug:string,title:string,excerpt:string,question:string,method:string,measure:string,boundary:string,limits:string)=>({slug,title,excerpt,date:DATE,hero:IMAGE,body:[`Research question and scope: ${question}`,`Methodology: ${method}`,`Measures and analysis: ${measure}`,`Inference boundaries: ${boundary}`,'Operational use: Results may support a narrower checklist, a clearer owner route, or additional sampling. A Philippines specialist may gather and classify evidence under approved instructions. Managers retain policy, staffing, financial, privacy, security, and exception decisions.',`Limitations: ${limits}`,refs]});
export const september10ResearchPosts=[





] as const;
