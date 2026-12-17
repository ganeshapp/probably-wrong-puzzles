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
  const tosses=[];
  for(let i=0;i<100000;i++) {
    tosses.push(random()<.5?'H':'T');
    if(tosses.length>=2 && tosses.at(-2)==='H') {
      const ending=tosses.slice(-2).join('');
      return {value:Number(ending==='HH'),description:`${ending} appeared first, after ${tosses.length} tosses.`,data:{tosses,ending}};
    }
  }
  throw new Error('This trial exceeded the toss limit. Try another seed.');
}
export function draw(ctx,w,h,trial) {
  const {tosses,ending}=trial.data; begin(ctx,w,h,'The first pattern wins',`${tosses.length} coin tosses · reading from left to right`);
  coinRow(ctx,tosses.slice(-18),h*.46,w,2);
  text(ctx,`${ending} wins this trial`,w/2,h*.72,C.violet,24);
  if(tosses.length>18) text(ctx,'Showing the last 18 tosses',w/2,h-25,C.muted,12);
}
