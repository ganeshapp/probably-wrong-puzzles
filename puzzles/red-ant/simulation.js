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
// Exact event-driven motion: neighbors meet, both reverse, identities remain attached.
export function simulateAnts(initial, duration=100, circumference=100) {
  const ants=initial.map((a,i)=>({x:a.x,v:a.v,id:a.id??i})).sort((a,b)=>a.x-b.x);
  const red=ants.find(a=>a.id===0),start=red.x,trail=[{t:0,x:red.x}];let time=0,collisions=0;
  while(time<duration-1e-10) {
    let dt=duration-time,pairs=[];
    for(let i=0;i<ants.length;i++) {
      const a=ants[i],b=ants[(i+1)%ants.length];
      if(a.v===1&&b.v===-1) {
        let gap=(b.x-a.x+circumference)%circumference;
        if(gap<circumference*1e-12) gap=0;
        const hit=gap/2;
        if(hit<dt-1e-9){dt=hit;pairs=[i];}else if(Math.abs(hit-dt)<1e-9)pairs.push(i);
      }
    }
    ants.forEach(a=>{a.x=((a.x+a.v*dt)%circumference+circumference)%circumference;});
    time+=dt;
    for(const i of pairs){ants[i].v*=-1;ants[(i+1)%ants.length].v*=-1;collisions++;}
    trail.push({t:time,x:red.x});
    if(collisions>20000) throw new Error('The initial positions contain an unsupported multiple collision.');
    if(!pairs.length) break;
  }
  const distance=Math.min(Math.abs(red.x-start),circumference-Math.abs(red.x-start));
  return {value:Number(distance<1e-7),data:{initial,ants,start,finish:red.x,trail,collisions},description:`After 100 seconds, the red ant is ${distance<1e-7?'back at its starting point':`${distance.toFixed(2)} cm from its starting point along the shorter arc`}.`};
}
export function runTrial(random) {
  return simulateAnts(Array.from({length:16},(_,id)=>({id,x:random()*100,v:random()<.5?1:-1})));
}
export function draw(ctx,w,h,trial) {
  begin(ctx,w,h,'The track, 100 seconds later',`${trial.data.collisions} collisions · red identity preserved`);
  const cx=w/2,cy=(h+62)/2,r=Math.min(w*.32,(h-110)/2),pos=x=>[cx+r*Math.cos(x/100*Math.PI*2-Math.PI/2),cy+r*Math.sin(x/100*Math.PI*2-Math.PI/2)];
  ctx.beginPath();ctx.arc(cx,cy,r,0,Math.PI*2);ctx.strokeStyle=C.line;ctx.lineWidth=4;ctx.stroke();
  const start=pos(trial.data.start);ctx.beginPath();ctx.arc(...start,12,0,Math.PI*2);ctx.strokeStyle='#de5967';ctx.lineWidth=2;ctx.setLineDash([3,3]);ctx.stroke();ctx.setLineDash([]);
  trial.data.ants.filter(a=>a.id!==0).forEach(a=>dot(ctx,...pos(a.x),4,C.violet));
  const red=pos(trial.data.finish);dot(ctx,...red,7,'#de5967');
  text(ctx,trial.value?'Back home':'Not home',cx,cy,C.ink,20);text(ctx,'dashed ring = starting point',w/2,h-18,C.muted,11);
}
