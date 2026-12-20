export const example={
 title:'Reading a rainfall chart',
 prompt:'Connect each observation to the claim it supports.',
 claims:[{id:'wet',text:'April had the most rain'},{id:'dry',text:'June had the least rain'}],
 evidence:[{id:'a',text:'April recorded 82 mm, the highest monthly total.',claim:'wet'},
 {id:'b',text:'June recorded 19 mm, the lowest monthly total.',claim:'dry'}]
};
export function validate(x){
 if(!x || typeof x.title!=='string' || !x.title.trim() || typeof x.prompt!=='string' || !x.prompt.trim()) throw Error('Provide a title and prompt.');
 for(const k of ['claims','evidence']){
  if(!Array.isArray(x[k]) || !x[k].length || x[k].length>50) throw Error(k+' must contain 1–50 items.');
  const ids=new Set();
  for(const item of x[k]){
   if(!item || typeof item.id!=='string' || !item.id || ids.has(item.id) || typeof item.text!=='string' || !item.text.trim()) throw Error('Invalid or duplicate '+k+' ID or text.');
   ids.add(item.id);
  }
 }
 const ids=new Set(x.claims.map(c=>c.id));
 if(x.evidence.some(e=>!ids.has(e.claim))) throw Error('Each evidence card must reference an existing claim.');
 return x;
}
export function score(activity,answers){
 validate(activity);
 return activity.evidence.map(e=>({id:e.id,answered:typeof answers[e.id]==='string' && !!answers[e.id],correct:answers[e.id]===e.claim}));
}
