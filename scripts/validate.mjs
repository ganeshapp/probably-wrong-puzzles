import { readFile, access } from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
const root = path.resolve(new URL('..', import.meta.url).pathname);
const catalog = JSON.parse(await readFile(path.join(root, 'catalog.json'), 'utf8'));
assert.equal(catalog.schemaVersion,1);
assert.equal(typeof catalog.version,'string');
assert.ok(Array.isArray(catalog.puzzles)&&catalog.puzzles.length);
const ids=new Set(),levels=['easy','intermediate','hard','outrageous'];
for(const entry of catalog.puzzles){
  assert.match(entry.id,/^[a-z0-9-]+$/);assert.ok(!ids.has(entry.id),`Duplicate ${entry.id}`);ids.add(entry.id);
  assert.ok(levels.includes(entry.difficulty));assert.equal(entry.path,`puzzles/${entry.id}/puzzle.json`);
  const dir=path.join(root,'puzzles',entry.id),p=JSON.parse(await readFile(path.join(dir,'puzzle.json'),'utf8'));
  assert.equal(p.schemaVersion,1);assert.equal(p.id,entry.id);assert.equal(p.title,entry.title);assert.equal(p.difficulty,entry.difficulty);
  assert.ok(Number.isInteger(p.version)&&p.version>0);assert.ok(p.question.length>0&&p.question.every(x=>typeof x==='string'&&x.length));
  assert.equal(p.hints.length,2);assert.ok(p.hints.every(x=>typeof x==='string'&&x.length));
  assert.ok(Number.isFinite(p.answer.value));assert.ok(['probability','expectation'].includes(p.answer.kind));
  if(p.answer.kind==='probability')assert.ok(p.answer.value>=0&&p.answer.value<=1);
  assert.ok(p.answer.absoluteTolerance>=0&&p.answer.relativeTolerance>=0);assert.ok(p.solution.steps.length>=2);
  for(const step of p.solution.steps)assert.ok(step.title&&step.body);
  assert.ok(p.solution.intro&&p.solution.takeaway);assert.equal(p.simulation.kind,p.answer.kind);
  assert.equal(p.diagram,'diagram.svg');assert.equal(p.simulation.module,'simulation.js');
  for(const asset of [p.diagram,p.simulation.module])await access(path.join(dir,asset));
  const svg=await readFile(path.join(dir,p.diagram),'utf8');assert.match(svg,/<svg\s/);assert.ok(!/<script|onload=|javascript:/i.test(svg));
  assert.ok(p.sources.length);for(const source of p.sources)assert.equal(new URL(source.url).protocol,'https:');
  const module=await import(new URL(`../puzzles/${entry.id}/simulation.js`,import.meta.url));assert.equal(typeof module.runTrial,'function');assert.equal(typeof module.draw,'function');
}
console.log(`Validated ${ids.size} complete puzzle packages.`);
