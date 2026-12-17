// Self-contained puzzle module. Randomness is supplied by the host.
const C = { ink: '#252436', muted: '#777487', violet: '#7057d9', orange: '#e99150', lime: '#b7d85f', pale: '#efedf7', line: '#dedbe8', white: '#ffffff' };
function begin(ctx, w, h, title, subtitle) {
  ctx.clearRect(0, 0, w, h); ctx.fillStyle = C.white; ctx.fillRect(0, 0, w, h);
  ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  ctx.fillStyle = C.ink; ctx.font = '600 17px system-ui, sans-serif'; ctx.fillText(title, 22, 27);
  ctx.fillStyle = C.muted; ctx.font = '12px system-ui, sans-serif'; ctx.fillText(subtitle, 22, 49);
}
function text(ctx, label, x, y, color=C.ink, size=13, align='center') {
  ctx.fillStyle=color; ctx.font=`${size}px system-ui, sans-serif`; ctx.textAlign=align; ctx.textBaseline='middle'; ctx.fillText(String(label),x,y);
}
function dot(ctx, x, y, r, color) { ctx.beginPath(); ctx.arc(x,y,r,0,Math.PI*2); ctx.fillStyle=color; ctx.fill(); }
function shuffle(values, random) { for(let i=values.length-1;i>0;i--){ const j=Math.floor(random()*(i+1)); [values[i],values[j]]=[values[j],values[i]]; } return values; }
function coinRow(ctx, coins, y, w, highlight=0) {
  const n=coins.length, gap=Math.min(34,(w-50)/Math.max(n,1)), start=w/2-(n-1)*gap/2, r=Math.min(13,gap*.4);
  coins.forEach((coin,i)=>{ dot(ctx,start+i*gap,y,r,i>=n-highlight?C.orange:coin==='H'?C.violet:C.pale); text(ctx,coin,start+i*gap,y,coin==='H'||i>=n-highlight?C.white:C.muted,Math.min(12,r)); });
}
export function runTrial(random) {
  const alice=Array.from({length:11},()=>random()<.5?'H':'T'),bob=Array.from({length:10},()=>random()<.5?'H':'T');
  const a=alice.filter(x=>x==='H').length,b=bob.filter(x=>x==='H').length;
  return {value:Number(a>b),description:`Alice: ${a} heads. Bob: ${b} heads. ${a>b?'Alice wins.':a===b?'A tie does not count as Alice winning.':'Bob has more.'}`,data:{alice,bob,a,b}};
}
export function draw(ctx,w,h,trial) {
  const {alice,bob,a,b}=trial.data; begin(ctx,w,h,'One extra chance',`Alice has 11 coins. Bob has 10.`);
  text(ctx,`ALICE · ${a} heads`,24,h*.30,C.ink,13,'left'); coinRow(ctx,alice,h*.44,w);
  text(ctx,`BOB · ${b} heads`,24,h*.62,C.ink,13,'left'); coinRow(ctx,bob,h*.76,w);
  text(ctx,trial.value?'Alice has strictly more heads':'Alice does not have strictly more heads',w/2,h-20,C.violet,13);
}
