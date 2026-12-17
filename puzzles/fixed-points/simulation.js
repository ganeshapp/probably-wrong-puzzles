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
  let sum=0;const draws=[];
  for(let i=0;i<100000;i++){const x=random();draws.push(x);sum+=x;if(sum>1)return {value:draws.length,description:`${draws.length} draws took the total to ${sum.toFixed(3)}.`,data:{draws,sum}};}
  throw new Error('This trial exceeded the draw limit. Try another seed.');
}
export function draw(ctx,w,h,trial) {
  const {draws,sum}=trial.data;begin(ctx,w,h,'Keep adding until you pass one',`${draws.length} draws · final total ${sum.toFixed(3)}`);
  const x0=35,scale=(w-70)/2,y=h*.48,colors=[C.violet,C.orange,C.lime];let start=0;
  draws.forEach((d,i)=>{ctx.fillStyle=colors[i%3];ctx.fillRect(x0+start*scale,y,Math.max(1,d*scale-1),36);if(d*scale>25)text(ctx,d.toFixed(2),x0+(start+d/2)*scale,y+18,i%3===0?C.white:C.ink,12);start+=d;});
  ctx.beginPath();ctx.moveTo(x0+scale,y-30);ctx.lineTo(x0+scale,y+65);ctx.strokeStyle=C.ink;ctx.lineWidth=2;ctx.setLineDash([4,4]);ctx.stroke();ctx.setLineDash([]);
  text(ctx,'1',x0+scale,y-43,C.ink,17);text(ctx,'0',x0,y+58,C.muted,12);text(ctx,'2',x0+scale*2,y+58,C.muted,12);text(ctx,`Draw ${draws.length} crosses the line`,w/2,h-28,C.violet,15);
}
