const canvas=document.querySelector<HTMLCanvasElement>('#network');
const button=document.querySelector<HTMLButtonElement>('#motion');
const ctx=canvas?.getContext('2d');
if(canvas&&ctx&&button){
 const hero=canvas.closest('.hero')!;const mq=matchMedia('(prefers-reduced-motion: reduce)');let playing=!mq.matches,visible=true,w=0,h=0,frame=0,t=0,last=0;let pointer:{x:number,y:number}|null=null;
 function draw(){if(!ctx)return;ctx.clearRect(0,0,w,h);const step=w<600?38:48;
 for(let y=0;y<h;y+=step){for(let x=0;x<w;x+=step){const a=.08+.12*(.5+.5*Math.sin(x*.025+y*.04-t));ctx.fillStyle=`rgba(24,166,166,${a})`;ctx.fillRect(x,y,2,2);if((x/step+y/step)%5===0){ctx.strokeStyle='#176b9a55';ctx.strokeRect(x-5,y-5,12,12)}}}
 for(let i=0;i<(w<600?12:34);i++){const x=w*(.40+(i*37%101)/170),y=h*(.08+(i*61%97)/110);const len=step*(1+i%4);ctx.strokeStyle='#176b9a88';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+len,y);ctx.lineTo(x+len,y+step);ctx.stroke();const q=(t*.16+i*.17)%1;ctx.fillStyle='#18A6A6';ctx.fillRect(x+len*q-2,y-2,5,4);ctx.strokeStyle='#18A6A677';ctx.strokeRect(x-4,y-4,8,8);if(i%5===0){ctx.font='10px monospace';ctx.fillStyle='#18A6A699';ctx.fillText((i*173+Math.floor(t*2)%8).toString(16).padStart(4,'0').toUpperCase(),x,y-12)}}
 if(pointer&&playing){const g=ctx.createRadialGradient(pointer.x,pointer.y,0,pointer.x,pointer.y,220);g.addColorStop(0,'#18a6a650');g.addColorStop(.5,'#176b9a30');g.addColorStop(1,'#176b9a00');ctx.fillStyle=g;ctx.fillRect(0,0,w,h)} }
 function tick(now:number){if(last)t+=Math.min((now-last)/1000,.05);last=now;draw();frame=requestAnimationFrame(tick)}
 function update(){cancelAnimationFrame(frame);last=0;button!.textContent=playing?'Pause motion':'Play motion';draw();if(playing&&visible&&!document.hidden)frame=requestAnimationFrame(tick)}
 hero.addEventListener('pointermove',e=>{const event=e as PointerEvent;if(event.pointerType!=='mouse'||!playing)return;const r=canvas.getBoundingClientRect();pointer={x:event.clientX-r.left,y:event.clientY-r.top}});hero.addEventListener('pointerleave',()=>{pointer=null});
 new ResizeObserver(()=>{w=canvas.clientWidth;h=canvas.clientHeight;const d=Math.min(devicePixelRatio||1,1.5);canvas.width=w*d;canvas.height=h*d;ctx.setTransform(d,0,0,d,0,0);draw()}).observe(canvas);
 new IntersectionObserver(e=>{visible=e[0].isIntersecting;update()}).observe(canvas);document.addEventListener('visibilitychange',update);mq.addEventListener('change',()=>{playing=!mq.matches;update()});button.onclick=()=>{playing=!playing;update()};update();
}
