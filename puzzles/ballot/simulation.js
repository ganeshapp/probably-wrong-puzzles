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
  const votes=shuffle([...Array(60).fill(1),...Array(40).fill(-1)],random),points=[0];let lead=0,success=true;
  votes.forEach(v=>{lead+=v;points.push(lead);if(lead<=0)success=false;});
  return {value:Number(success),description:success?'Alice stayed strictly ahead after every ballot.':'Alice tied or fell behind during the count.',data:{points,votes}};
}
export function draw(ctx,w,h,trial) {
  begin(ctx,w,h,'Watch the lead change',trial.value?'Alice stayed strictly ahead.':'Alice tied or fell behind.');
  const points=trial.data.points,min=Math.min(-3,...points)-2,max=Math.max(24,...points)+2,x=i=>35+i*(w-65)/100,y=v=>h-35-(v-min)/(max-min)*(h-115);
  ctx.beginPath();ctx.moveTo(35,y(0));ctx.lineTo(w-25,y(0));ctx.strokeStyle=C.line;ctx.lineWidth=1;ctx.stroke();
  for(let i=1;i<points.length;i++){ctx.beginPath();ctx.moveTo(x(i-1),y(points[i-1]));ctx.lineTo(x(i),y(points[i]));ctx.strokeStyle=points[i]>0?C.violet:C.orange;ctx.lineWidth=2;ctx.stroke();}
  text(ctx,'0',22,y(0),C.muted,11);text(ctx,'Ballots counted',w/2,h-13,C.muted,12);text(ctx,'100',w-25,h-35,C.muted,11);dot(ctx,x(100),y(20),5,C.lime);
}
