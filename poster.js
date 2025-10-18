// Export HD poster with responsive on-screen fit (same as v2)
function drawPoster({name, college, mbti}){
  const canvas = document.getElementById('posterCanvas');
  const exportW = 1080, exportH = 1920;
  const dpr = Math.max(2, Math.min(3, window.devicePixelRatio || 1));
  canvas.width = exportW * (dpr/2);
  canvas.height = exportH * (dpr/2);
  canvas.style.aspectRatio = `${exportW} / ${exportH}`;
  const ctx = canvas.getContext('2d');
  const w = canvas.width, h = canvas.height;
  const g = ctx.createLinearGradient(0,0,w,h);
  g.addColorStop(0,'#ffe5ef');
  g.addColorStop(.6,'#f7e9ff');
  g.addColorStop(1,'#e6f0ff');
  ctx.fillStyle = g; ctx.fillRect(0,0,w,h);
  function heart(x,y,s,a=0.12){
    ctx.save(); ctx.translate(x,y); ctx.rotate(-Math.PI/10); ctx.scale(s,s);
    ctx.globalAlpha = a; ctx.fillStyle = '#ff6f91';
    ctx.beginPath(); ctx.moveTo(0,0);
    ctx.bezierCurveTo(-50,-50,-110,30,0,120);
    ctx.bezierCurveTo(110,30,50,-50,0,0);
    ctx.fill(); ctx.restore(); ctx.globalAlpha = 1;
  }
  for(let i=0;i<20;i++){ heart(Math.random()*w, Math.random()*h, 0.6+Math.random()*1.4, 0.05+Math.random()*0.1); }
  function text(txt, size, y, opts={}){
    ctx.fillStyle = opts.color || '#2e2a2a';
    ctx.font = `${opts.bold?'700 ':''}${size}px "ZCOOL XiaoWei", serif`;
    ctx.textAlign = opts.align || 'center';
    ctx.fillText(txt, w/2, y);
  }
  text('MBTI 浪漫测评', Math.min(w, h)/18, h*0.12, {bold:true});
  text(name, Math.min(w,h)/12, h*0.22, {bold:true});
  text(college, Math.min(w,h)/20, h*0.28);
  const badgeW = w*0.52, badgeH = h*0.14, bx = (w-badgeW)/2, by = h*0.36;
  ctx.fillStyle = '#fff'; ctx.strokeStyle = '#ffb6c1'; ctx.lineWidth = Math.max(4, w/260);
  roundRect(ctx, bx, by, badgeW, badgeH, 24, true, true);
  text(mbti, Math.min(w,h)/8.5, by + badgeH*0.64, {bold:true, color:'#ff4f82'});
  ctx.globalAlpha = .22; text('湖北大学', Math.min(w,h)/10, h*0.94, {align:'right'}); ctx.globalAlpha = 1;
  return canvas.toDataURL('image/png');
}
function roundRect(ctx, x, y, w, h, r, fill, stroke) {
  if (typeof r === 'number') r = {tl:r, tr:r, br:r, bl:r};
  ctx.beginPath();
  ctx.moveTo(x + r.tl, y);
  ctx.lineTo(x + w - r.tr, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r.tr);
  ctx.lineTo(x + w, y + h - r.br);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r.br, y + h);
  ctx.lineTo(x + r.bl, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r.bl);
  ctx.lineTo(x, y + r.tl);
  ctx.quadraticCurveTo(x, y, x + r.tl, y);
  ctx.closePath();
  if (fill) ctx.fill();
  if (stroke) ctx.stroke();
}
window.Poster = { drawPoster };
