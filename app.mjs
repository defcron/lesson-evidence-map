import {example,validate,score} from './core.mjs';
const by=id=>document.getElementById(id);
let activity;
function show(x){
 activity=validate(x);
 by('lesson-title').textContent=x.title;
 by('prompt').textContent=x.prompt;
 by('cards').replaceChildren();
 x.evidence.forEach((e,i)=>{
  const row=document.createElement('div');row.className='card';
  const label=document.createElement('label');label.htmlFor='answer-'+i;label.textContent=e.text;
  const select=document.createElement('select');select.id=label.htmlFor;
  select.add(new Option('Choose a claim',''));
  x.claims.forEach(c=>select.add(new Option(c.text,c.id)));
  row.append(label,select);by('cards').append(row);
 });
 by('result').textContent='';
}
function reset(){by('editor').value=JSON.stringify(example,null,2);show(example);by('error').textContent='';}
by('load').onclick=()=>{try{show(JSON.parse(by('editor').value));by('error').textContent='Activity loaded.';}catch(e){by('error').textContent=e.message;}};
by('reset').onclick=reset;
by('check').onclick=()=>{
 const answers=Object.fromEntries(activity.evidence.map((e,i)=>[e.id,by('answer-'+i).value]));
 const rows=score(activity,answers);
 by('result').textContent=rows.filter(r=>r.correct).length+' of '+rows.length+' connections match the activity key.\n'+rows.map((r,i)=>'Card '+(i+1)+': '+(r.correct?'Matched':r.answered?'Reconsider this connection':'Choose a claim first')).join('\n');
};
reset();
