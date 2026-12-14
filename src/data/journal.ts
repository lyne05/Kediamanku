import rawContent from '../content/journal.json';
type JournalArticle = {slug:string;category:string;title:string;description:string;image:string;author:string;brand:string;publishedAt:string;sequence:number;intro:string;sections:{id:string;title:string;text:string;image?:string}[];html?:string};
const content = rawContent as {articles:JournalArticle[]};
export const journal = content.articles.map(a=>[a.slug,a.category,a.title,a.description,a.image,a.intro||a.sections[0]?.text||'',a.sections[1]?.text||'']);
export const journalMetadata = Object.fromEntries(content.articles.map(a=>[a.slug,{author:a.author,brand:a.brand,publishedAt:a.publishedAt,sequence:a.sequence}]));
export const journalContent = Object.fromEntries(content.articles.map(a=>[a.slug,a]));
export const formatJournalDate=(date:string)=>new Intl.DateTimeFormat('id-ID',{day:'numeric',month:'long',year:'numeric',timeZone:'Asia/Jakarta'}).format(new Date(date+'T12:00:00+07:00'));
