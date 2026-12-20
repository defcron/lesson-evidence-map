import test from 'node:test';
import assert from 'node:assert/strict';
import {example,validate,score} from './core.mjs';
test('example validates and scores',()=>{assert.equal(validate(example),example);assert.deepEqual(score(example,{a:'wet',b:'wet'}).map(x=>x.correct),[true,false]);});
test('unanswered cards remain distinct',()=>assert.equal(score(example,{})[0].answered,false));
test('duplicate IDs and dangling references fail',()=>{
 const x=structuredClone(example);x.claims[1].id='wet';assert.throws(()=>validate(x));
 const y=structuredClone(example);y.evidence[0].claim='missing';assert.throws(()=>validate(y));
});
