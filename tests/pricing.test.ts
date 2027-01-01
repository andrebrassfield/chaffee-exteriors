import assert from 'node:assert/strict';
import {test} from 'node:test';
import {estimate,serviceNames,type Service} from '../lib/pricing.ts';

test('All supported estimator inputs return an ordered range or a custom quote', () => {
 for(const service of Object.keys(serviceNames) as Service[])for(let stories=1;stories<=3;stories++)for(let size=0;size<4;size++){
  const {low,high,custom}=estimate(service,stories,size);
  if(custom){
   assert.equal(low,null);
   assert.equal(high,null);
  }else{
   assert(low!==null&&high!==null&&low<=high);
  }
 }
 assert.deepEqual(estimate('cleaning',1,0),{low:149,high:164,custom:false});
});

test('Large gutter guard jobs return a numeric planning range', () => {
 const expected={low:1728,high:2112,custom:false};
 assert.deepEqual(estimate('guards',1,1),expected);
 assert.deepEqual(estimate('guards',1,1,true),expected);
});

test('Invalid inputs and inspection-only services still need a custom quote', () => {
 const custom={low:null,high:null,custom:true};
 assert.deepEqual(estimate('invalid' as Service,1,0),custom);
 assert.deepEqual(estimate('cleaning',0,0),custom);
 assert.deepEqual(estimate('cleaning',1,4),custom);
 for(const service of ['repair','roof','fascia'] as const){
  assert.deepEqual(estimate(service,1,0),custom);
 }
});
