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
  const target='HTHHTH',tosses=[];let suffix='';
  for(let count=1;count<=1000000;count++) {
    const coin=random()<.5?'H':'T';tosses.push(coin);suffix=(suffix+coin).slice(-6);
    if(suffix===target) return {value:count,description:`HTHHTH first appeared after ${count} tosses.`,data:{count,tosses:tosses.slice(-24),target}};
  }
  throw new Error('This trial exceeded the toss limit. Try another seed.');
}
export function draw(ctx,w,h,trial) {
  const {count,tosses,target}=trial.data;begin(ctx,w,h,'Waiting for HTHHTH',`The final six tosses are highlighted`);
  text(ctx,count,w/2,h*.37,C.violet,48);text(ctx,'tosses until the first match',w/2,h*.51,C.muted,13);
  const split=Math.max(0,tosses.length-12);if(split)coinRow(ctx,tosses.slice(0,split),h*.66,w);coinRow(ctx,tosses.slice(split),h*.79,w,6);
  if(count>24)text(ctx,'Showing the last 24 tosses',w/2,h-17,C.muted,11);
}
