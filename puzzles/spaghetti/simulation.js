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
  const n=20, ends=Array.from({length:2*n},(_,i)=>i),partner=Array(2*n);
  while(ends.length){const ai=Math.floor(random()*ends.length),a=ends.splice(ai,1)[0],bi=Math.floor(random()*ends.length),b=ends.splice(bi,1)[0];partner[a]=b;partner[b]=a;}
  const seen=Array(n).fill(false),loops=[];
  for(let strand=0;strand<n;strand++) if(!seen[strand]) {
    const loop=[];let end=strand*2;
    do {const s=Math.floor(end/2);seen[s]=true;loop.push(s);end=partner[end^1];} while(!seen[Math.floor(end/2)]);
    loops.push(loop);
  }
  return {value:Number(loops.length===1),description:`The 20 strings made ${loops.length} ${loops.length===1?'loop':'separate loops'}.`,data:{loops,partner}};
}
export function draw(ctx,w,h,trial) {
  const {loops}=trial.data;begin(ctx,w,h,'Follow the joined ends',`${loops.length} closed ${loops.length===1?'loop':'loops'} · dots mark the original strings`);
  const cols=Math.ceil(Math.sqrt(loops.length*w/(h-90))),rows=Math.ceil(loops.length/cols),cw=(w-30)/cols,ch=(h-94)/rows;
  loops.forEach((loop,i)=>{const cx=15+(i%cols+.5)*cw,cy=74+(Math.floor(i/cols)+.5)*ch,r=Math.max(8,Math.min(cw,ch)*.34);
    ctx.beginPath();ctx.arc(cx,cy,r,0,Math.PI*2);ctx.strokeStyle=i%2?C.orange:C.violet;ctx.lineWidth=3;ctx.stroke();
    loop.forEach((_,j)=>{const a=j/loop.length*Math.PI*2;dot(ctx,cx+r*Math.cos(a),cy+r*Math.sin(a),Math.min(5,r*.2),C.ink);});
    text(ctx,loop.length,cx,cy,C.ink,Math.min(20,r*.8));
  });
}
