import fs from 'node:fs';
const key=process.env.GEMINI_API_KEY;
if(!key) throw Error('Missing GEMINI_API_KEY secret');
const file='app/articles-extra.ts';
const original=fs.readFileSync(file,'utf8');
const existing=fs.readFileSync('app/articles.ts','utf8')+original;
const date=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Jerusalem',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
const model=process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite';
const results=[];
for(let i=0;i<5;i++){
 const prompt=`You are a careful Hebrew news editor. Today in Israel: ${date}. Research a distinct current Israel news story using Google Search. Existing slugs and recent coverage: ${existing.slice(-18000)}. Already selected: ${results.map(x=>x.title).join('; ')}. Return ONLY a JSON object with slug (unique lowercase English hyphenated), category, contentType:"news", title, description, publishedAt (ISO with Israel offset), displayDate (Hebrew), readTime, keywords (array), intro, sections (array of {heading,paragraphs:string[]}), sources (array of {label,url}), sourceNote. Write original, accurate, neutral Hebrew, at least 2000 Hebrew words per article, no invented facts or quotes. Use at least two credible source URLs from search results; clearly distinguish reporting and analysis. Avoid filler and duplication. If insufficient verified facts, choose another story.`;
 let response;
 for(let attempt=0;attempt<4;attempt++){
 response=await fetch('https://generativelanguage.googleapis.com/v1beta/models/'+model+':generateContent',{method:'POST',headers:{'Content-Type':'application/json','x-goog-api-key':key},body:JSON.stringify({contents:[{parts:[{text:prompt}]}],tools:[{google_search:{}}],generationConfig:{maxOutputTokens:16000}})});
 if(response.status!==429 && response.status<500) break;
 if(attempt<3) await new Promise(resolve=>setTimeout(resolve,30000*(attempt+1)));
 }
 if(!response.ok){const detail=await response.text(); throw Error('Gemini HTTP '+response.status+' model='+model+' '+detail.slice(0,1200));}
 const data=await response.json(); const c=data.candidates?.[0]; if(c?.finishReason!=='STOP') throw Error('Incomplete Gemini response');
 const raw=c.content.parts.map(p=>p.text||'').join('').replace(/^\s*\x60\x60\x60(?:json)?\s*/,'').replace(/\s*\x60\x60\x60\s*$/,'');
 const a=JSON.parse(raw);
 const words=[a.intro,...(a.sections||[]).flatMap(s=>s.paragraphs||[])].join(' ').trim().split(/\s+/).length;
 if(words<2000||!/^[-a-z0-9]+$/.test(a.slug)||existing.includes(a.slug)||results.some(x=>x.slug===a.slug)||!a.title||!a.description||!a.category||!a.keywords?.length||!a.intro||!a.sections?.length||!a.sources?.length||!a.publishedAt||!a.displayDate||!a.readTime) throw Error('Article failed validation: '+i+' words='+words);
 const chunks=c.groundingMetadata?.groundingChunks||[];
 const grounded=chunks.map(x=>x.web?.uri).filter(Boolean);
 if(!grounded.length) throw Error('No search grounding');
 a.sources=grounded.slice(0,8).map((url,j)=>({label:'מקור '+(j+1),url}));
 a.contentType='news'; results.push(a);
}
const pos=original.lastIndexOf('];'); if(pos<0) throw Error('Article array end not found');
fs.writeFileSync(file,original.slice(0,pos)+',\n'+results.map(x=>JSON.stringify(x,null,2)).join(',\n')+'\n'+original.slice(pos));
console.log('Prepared '+results.length+' articles');
