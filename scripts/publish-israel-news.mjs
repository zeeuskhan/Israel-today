import fs from 'node:fs';
const key=process.env.GEMINI_API_KEY;
if(!key && !process.env.OPENAI_API_KEY) throw Error('Missing AI API key secrets');
const file='app/articles-extra.ts';
const original=fs.readFileSync(file,'utf8');
const existing=fs.readFileSync('app/articles.ts','utf8')+original;
const date=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Jerusalem',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
const model=process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite';
const results=[];
let geminiUnavailable=!key;
for(let i=0;i<5;i++){
 const prompt=`You are a careful Hebrew news editor. Today in Israel: ${date}. Research a distinct current Israel news story using Google Search. Existing slugs and recent coverage: ${existing.slice(-18000)}. Already selected: ${results.map(x=>x.title).join('; ')}. Return ONLY a JSON object with slug (unique lowercase English hyphenated), category, contentType:"news", title, description, publishedAt (ISO with Israel offset), displayDate (Hebrew), readTime, keywords (array), intro, sections (array of {heading,paragraphs:string[]}), sources (array of {label,url}), sourceNote. Write original, accurate, neutral Hebrew, at least 2000 Hebrew words per article, no invented facts or quotes. Use at least two credible source URLs from search results; clearly distinguish reporting and analysis. Avoid filler and duplication. If insufficient verified facts, choose another story.`;
 let a, grounded=[];
 try {
  if (geminiUnavailable) throw Error('Gemini unavailable this run');
  const response=await fetch('https://generativelanguage.googleapis.com/v1beta/models/'+model+':generateContent',{method:'POST',headers:{'Content-Type':'application/json','x-goog-api-key':key},body:JSON.stringify({contents:[{parts:[{text:prompt}]}],tools:[{google_search:{}}],generationConfig:{maxOutputTokens:16000}})});
  if(response.status===429) geminiUnavailable=true;
  if(!response.ok) throw Error('Gemini HTTP '+response.status);
  const data=await response.json(); const c=data.candidates?.[0];
  if(c?.finishReason!=='STOP') throw Error('Incomplete Gemini response');
  grounded=(c.groundingMetadata?.groundingChunks||[]).map(x=>x.web?.uri).filter(Boolean);
  a=JSON.parse(c.content.parts.map(p=>p.text||'').join('').replace(/^\s*```(?:json)?\s*/,'').replace(/\s*```\s*$/,''));
  if(!grounded.length) throw Error('No Gemini search grounding');
 } catch(err) {
  console.warn('Gemini unavailable or invalid response:',String(err.message).slice(0,150));
  if(!process.env.OPENAI_API_KEY){console.warn('OpenAI fallback not configured');break;}
  try {
   const res=await fetch('https://api.openai.com/v1/responses',{method:'POST',headers:{Authorization:'Bearer '+process.env.OPENAI_API_KEY,'Content-Type':'application/json'},body:JSON.stringify({model:process.env.OPENAI_MODEL||'gpt-5-mini',tools:[{type:'web_search'}],tool_choice:'required',include:['web_search_call.action.sources'],input:prompt,max_output_tokens:16000})});
   if(!res.ok) throw Error('OpenAI HTTP '+res.status);
   const d=await res.json(); if(d.status!=='completed') throw Error('Incomplete OpenAI response');
   const parts=(d.output||[]).flatMap(o=>o.content||[]);
   grounded=[...new Set([...(d.output||[]).flatMap(o=>o.action?.sources||[]).map(x=>x.url),...parts.flatMap(p=>p.annotations||[]).map(x=>x.url)].filter(u=>typeof u==='string'&&u.startsWith('https://')))];
   a=JSON.parse(parts.filter(p=>p.type==='output_text').map(p=>p.text).join('').replace(/^\s*```(?:json)?\s*/,'').replace(/\s*```\s*$/,''));
   if(grounded.length<2) throw Error('Insufficient search sources');
  } catch(e){console.warn('Fallback failed:',String(e.message).slice(0,150));break;}
 }
 try {
 const words=[a.intro,...(a.sections||[]).flatMap(s=>s.paragraphs||[])].join(' ').trim().split(/\s+/).length;
 if(words<2000||!/^[-a-z0-9]+$/.test(a.slug)||existing.includes(a.slug)||results.some(x=>x.slug===a.slug)||!a.title||!a.description||!a.category||!a.keywords?.length||!a.intro||!a.sections?.length||!a.sources?.length||!a.publishedAt||!a.displayDate||!a.readTime) throw Error('Article failed validation: '+i+' words='+words);

 a.sources=grounded.slice(0,8).map((url,j)=>({label:'מקור '+(j+1),url}));
 a.contentType='news'; results.push(a);
 } catch(e){console.warn('Skipping invalid article:',String(e.message).slice(0,150));}
}
if(!results.length) throw Error('No valid articles generated');
const pos=original.lastIndexOf('];'); if(pos<0) throw Error('Article array end not found');
fs.writeFileSync(file,original.slice(0,pos)+',\n'+results.map(x=>JSON.stringify(x,null,2)).join(',\n')+'\n'+original.slice(pos));
console.log('Prepared '+results.length+' articles');
