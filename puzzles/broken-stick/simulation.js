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
  const cuts=[random(),random()].sort((a,b)=>a-b), lengths=[cuts[0],cuts[1]-cuts[0],1-cuts[1]];
  const value=Number(lengths.every(x=>x<.5));
  return {value,description:`Pieces: ${lengths.map(x=>x.toFixed(3)).join(', ')}. ${value?'They make a triangle.':'They cannot close into a triangle.'}`,data:{cuts,lengths}};
}
export function draw(ctx,w,h,trial) {
  const {lengths}=trial.data; begin(ctx,w,h,'Two cuts. Three pieces.',trial.value?'This set closes into a triangle.':'This set cannot close into a triangle.');
  const colors=[C.violet,C.orange,C.lime], sx=30,sw=w-60; let start=sx;
  lengths.forEach((l,i)=>{ctx.fillStyle=colors[i];ctx.fillRect(start,80,sw*l,16);text(ctx,l.toFixed(3),start+sw*l/2,112,C.muted,11);start+=sw*l;});
  if(trial.value) {
    const [a,b,c]=lengths, px=(a*a+c*c-b*b)/(2*c),py=Math.sqrt(Math.max(0,a*a-px*px));
    const xmin=Math.min(0,px,c),xmax=Math.max(0,px,c),scale=Math.min((w-100)/Math.max(xmax-xmin,.01),(h-172)/Math.max(py,.08));
    const x=w/2-(xmin+xmax)*scale/2,y=h-28,points=[[x,y],[x+px*scale,y-py*scale],[x+c*scale,y]];
    for(let i=0;i<3;i++){ctx.beginPath();ctx.moveTo(...points[i]);ctx.lineTo(...points[(i+1)%3]);ctx.strokeStyle=colors[i];ctx.lineWidth=6;ctx.stroke();}
  } else {
    lengths.forEach((l,i)=>{ctx.beginPath();ctx.moveTo(w/2-sw*l/2,160+i*31);ctx.lineTo(w/2+sw*l/2,160+i*31);ctx.strokeStyle=colors[i];ctx.lineWidth=7;ctx.stroke();});
  }
}
