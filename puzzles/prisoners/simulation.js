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
  const boxes=shuffle(Array.from({length:100},(_,i)=>i),random),found=[],opened=[];
  for(let prisoner=0;prisoner<100;prisoner++) {
    let box=prisoner,success=false,count=0;
    while(count<50){count++;if(boxes[box]===prisoner){success=true;break;}box=boxes[box];}
    found.push(success);opened.push(count);
  }
  const total=found.filter(Boolean).length;
  return {value:Number(total===100),description:`${total} of 100 prisoners found their number within 50 boxes. ${total===100?'Everyone succeeds.':'The team fails.'}`,data:{boxes,found,opened,total}};
}
export function draw(ctx,w,h,trial) {
  const {found,total}=trial.data;begin(ctx,w,h,'One search per prisoner',`${total}/100 found their own number · everyone must succeed`);
  const cell=Math.min((w-60)/10,(h-104)/10,30),x0=(w-cell*10)/2,y0=72;
  found.forEach((ok,i)=>{const x=x0+(i%10)*cell,y=y0+Math.floor(i/10)*cell;ctx.fillStyle=ok?C.lime:C.pale;ctx.fillRect(x+2,y+2,cell-4,cell-4);if(cell>18)text(ctx,i+1,x+cell/2,y+cell/2,ok?C.ink:C.muted,Math.min(10,cell*.36));});
  text(ctx,'Green: success · Gray: out of openings',w/2,h-17,C.muted,11);
}
