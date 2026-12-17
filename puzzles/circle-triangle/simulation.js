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
  const angles=Array.from({length:3},()=>random()*Math.PI*2).sort((a,b)=>a-b);
  const cross=(a,b)=>Math.cos(a)*Math.sin(b)-Math.sin(a)*Math.cos(b);
  const signs=angles.map((a,i)=>cross(a,angles[(i+1)%3]));
  const value=Number(signs.every(x=>x>0)||signs.every(x=>x<0));
  return {value,description:value?'The triangle contains the center.':'The center is outside the triangle.',data:{angles}};
}
export function draw(ctx,w,h,trial) {
  begin(ctx,w,h,'Three points, one triangle',trial.description);
  const cx=w/2,cy=(h+65)/2,r=Math.min(w*.34,(h-105)/2),p=trial.data.angles.map(a=>[cx+r*Math.cos(a),cy+r*Math.sin(a)]);
  ctx.beginPath();ctx.arc(cx,cy,r,0,Math.PI*2);ctx.strokeStyle=C.line;ctx.lineWidth=2;ctx.stroke();
  ctx.beginPath();ctx.moveTo(...p[0]);p.slice(1).forEach(x=>ctx.lineTo(...x));ctx.closePath();ctx.fillStyle=trial.value?'#eaf2d5':'#efedf7';ctx.fill();ctx.strokeStyle=C.violet;ctx.lineWidth=2;ctx.stroke();
  p.forEach((x,i)=>{dot(ctx,...x,6,C.violet);text(ctx,String.fromCharCode(65+i),x[0]+12,x[1]-10,C.violet,12);});
  dot(ctx,cx,cy,5,C.orange);text(ctx,'center',cx,cy+17,C.ink,12);
}
