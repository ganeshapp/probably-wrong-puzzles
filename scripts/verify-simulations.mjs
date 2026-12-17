import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const root=new URL('../puzzles/',import.meta.url);
function rng(seed){let a=seed>>>0;return()=>{a+=0x6D2B79F5;let t=a;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296;};}
const specifications=[
  ['last-seat',.5,15000],['extra-coin',.5,30000],['two-patterns',.5,30000],
  ['broken-stick',.25,40000],['circle-triangle',.25,40000],
  ['spaghetti',Array.from({length:19},(_,i)=>(2*(i+2)-2)/(2*(i+2)-1)).reduce((a,b)=>a*b,1),20000],
  ['red-ant',(12870+2)/65536,10000],['ballot',.2,25000],
  ['prisoners',1-Array.from({length:50},(_,i)=>1/(i+51)).reduce((a,b)=>a+b,0),15000],
  ['patterns-race',74,100000],['return-to-origin',1/11,30000],['fixed-points',Math.E,50000]
];
const modules={};
for(const [id,expected,n] of specifications){
  const source=await readFile(new URL(`${id}/simulation.js`,root),'utf8');
  assert(!source.includes('Math.random('),`${id} must use the supplied generator`);
  const module=await import(`data:text/javascript;base64,${Buffer.from(source).toString('base64')}`);
  modules[id]=module;assert.equal(typeof module.runTrial,'function');assert.equal(typeof module.draw,'function');
  assert.deepEqual(module.runTrial(rng(123)),module.runTrial(rng(123)),`${id} must be reproducible`);
  const random=rng(17613);let total=0,squares=0;
  for(let i=0;i<n;i++){
    const trial=module.runTrial(random);assert(Number.isFinite(trial.value),`${id}: nonfinite trial`);
    assert.equal(typeof trial.description,'string');
    if(expected<=1 && id!=='fixed-points')assert(trial.value===0||trial.value===1,`${id}: success must be binary`);
    if(i===0){JSON.stringify(trial);assert(trial.data);}
    total+=trial.value;squares+=trial.value*trial.value;
  }
  const mean=total/n,variance=Math.max(0,squares/n-mean*mean),se=Math.sqrt(variance/n),margin=Math.max(.0005,6*se);
  assert(Math.abs(mean-expected)<margin,`${id}: estimate ${mean}, expected ${expected}, 6-SE margin ${margin}`);
  // Draw to a strict fake context; any missing property access or nonfinite geometry fails.
  const context=new Proxy({}, {get(_,name){if(name==='measureText')return s=>({width:String(s).length*7});return(...args)=>{for(const v of args)if(typeof v==='number')assert(Number.isFinite(v),`${id}: nonfinite ${String(name)} argument`);};},set(){return true;}});
  for(const [width,height]of[[320,300],[700,360]])module.draw(context,width,height,module.runTrial(rng(443)));
  console.log(`${id.padEnd(18)} ${String(n).padStart(6)} trials   estimate ${mean.toFixed(6)}   expected ${expected.toFixed(6)}`);
}

// Deterministic physical-motion checks independent of the Monte Carlo averages.
const ants=modules['red-ant'];
const positions=Array.from({length:16},(_,id)=>({id,x:(id*6.17+.113*id*id)%100,v:1}));
assert.equal(ants.simulateAnts(positions).value,1,'all clockwise ants return');
assert.equal(ants.simulateAnts(positions.map(a=>({...a,v:-1}))).value,1,'all counterclockwise ants return');
assert.equal(ants.simulateAnts(positions.map((a,i)=>({...a,v:i<8?1:-1}))).value,1,'balanced direction case returns');
assert.equal(ants.simulateAnts(positions.map((a,i)=>({...a,v:i<7?1:-1}))).value,0,'unbalanced non-extreme case does not return');
// Compare the physical dynamics against the identity-shift theorem across all direction counts.
for(let k=0;k<=16;k++){
  const trial=ants.simulateAnts(positions.map((a,i)=>({...a,v:i<k?1:-1})));
  assert.equal(trial.value,Number(k===0||k===8||k===16),`ant count ${k}`);
  const final=trial.data.ants.map(a=>a.x),initial=positions.map(a=>a.x);
  final.forEach(x=>assert(initial.some(y=>Math.min(Math.abs(x-y),100-Math.abs(x-y))<1e-7),'occupied positions return as a set'));
}
// Fixed strings and toss sequences check stopping rules without stochastic tolerances.
assert.equal(modules['fixed-points'].runTrial(()=>.6).value,2);
assert.equal(modules['fixed-points'].runTrial(()=>.25).value,5,'must exceed 1, not merely equal it');
assert.equal(modules['two-patterns'].runTrial(()=>0).value,1);
const seq='HTHHTH';let j=0;assert.equal(modules['patterns-race'].runTrial(()=>seq[j++%seq.length]==='H'?.25:.75).value,6);
assert.equal(modules['broken-stick'].runTrial(()=>.5).value,0,'coincident cuts are degenerate');
console.log('All simulations passed deterministic, statistical, and drawing checks.');
