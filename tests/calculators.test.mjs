import test from 'node:test';
import assert from 'node:assert/strict';
const noShow=(c,v,r)=>Math.max(0,c)*Math.max(0,v)*Math.max(0,Math.min(100,r))/100;
const gst=(a,r,i)=>{const b=i?a/(1+r/100):a;return {base:b,tax:b*r/100,total:i?a:b*(1+r/100)}};
test('no-show loss',()=>{assert.equal(noShow(80,1200,15),14400);assert.equal(noShow(0,1000,5),0);assert.equal(noShow(1,100,150),100)});
test('GST inclusive and exclusive',()=>{assert.equal(gst(1000,18,false).total,1180);assert.ok(Math.abs(gst(1180,18,true).base-1000)<1e-8)});
test('earnings arithmetic',()=>{const gross=2500*30;assert.equal(gross,75000);assert.equal(gross*12,900000);assert.equal(Math.max(0,gross-1500),73500)});
