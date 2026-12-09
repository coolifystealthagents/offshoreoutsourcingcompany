type ResearchPost={slug:string;title:string;excerpt:string;date:string;hero:string;relatedService:{href:string;label:string;body:string};body:string[]};
const date='2026-10-11';
const related=(service:string,body:string)=>({href:`/services/${service}`,label:'Review the related staffing service',body});

export const october7ResearchPosts:ResearchPost[]=[





] as const;
