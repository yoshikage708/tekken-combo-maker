function canvasArrow(c,x,y,size,dir,filled,masked=false){const angles={'6':0,'3':45,'2':90,'1':135,'4':180,'7':225,'8':270,'9':315};c.save();c.translate(x+size/2,y+size/2);c.rotate((angles[dir]||0)*Math.PI/180);c.beginPath();c.moveTo(-size*.42,-size*.15);c.lineTo(size*.08,-size*.15);c.lineTo(size*.08,-size*.34);c.lineTo(size*.43,0);c.lineTo(size*.08,size*.34);c.lineTo(size*.08,size*.15);c.lineTo(-size*.42,size*.15);c.closePath();if(filled){c.fillStyle='#f5f7fa';c.fill()}else{if(masked){c.fillStyle='#171d24';c.fill()}c.strokeStyle='#f5f7fa';c.lineWidth=2;c.stroke()}c.restore()}
function canvasNumpad(c,x,y,size,label,held=false){c.fillStyle=held?'#f1b84b':'#f5f7fa';const scale=label==='☆'?0.76:1.08;c.font=`800 ${Math.round(size*scale)}px Arial,"Yu Gothic",sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText(label,x+size/2,y+size/2+2);c.textAlign='left';c.textBaseline='alphabetic'}
function canvasAttack(c,x,y,label){const dots=attackDots[label]||[0,0,0,0],r=8,gap=20;dots.forEach((on,i)=>{const cx=x+(i%2)*gap+r,cy=y+Math.floor(i/2)*gap+r;c.beginPath();c.arc(cx,cy,r,0,Math.PI*2);c.fillStyle=on?'#f5f7fa':'#171d24';c.fill();c.strokeStyle='#f5f7fa';c.lineWidth=1.8;c.stroke()});c.fillStyle='#b8c0cc';c.font=`800 ${label.length>6?10:14}px "Yu Gothic",sans-serif`;c.textAlign='center';c.fillText(label,x+18,y+50);c.textAlign='left'}
function canvasAttackMini(c,x,y,label){const dots=attackDots[label]||[0,0,0,0],r=3.5,gap=9;dots.forEach((on,i)=>{c.beginPath();c.arc(x+(i%2)*gap+r,y+Math.floor(i/2)*gap+r,r,0,Math.PI*2);c.fillStyle=on?'#f5f7fa':'#171d24';c.fill();c.strokeStyle='#f5f7fa';c.lineWidth=1;c.stroke()});c.fillStyle='#c6ced8';c.font='800 8px "Yu Gothic",sans-serif';c.textAlign='center';c.fillText(label,x+8,y+22);c.textAlign='left'}
function canvasTag(c,x,y,label,color){c.font='800 18px "Yu Gothic",sans-serif';const w=c.measureText(label).width+34;c.fillStyle=color;c.beginPath();c.roundRect(x,y,w,34,17);c.fill();c.fillStyle='#fff';c.textAlign='center';c.fillText(label,x+w/2,y+23);c.textAlign='left';return w}
function counterHitCanvasWidth(c,item){c.font='900 14px "Yu Gothic",sans-serif';return c.measureText(counterHitLabel(item)).width+20+6}function canvasCounterHit(c,x,y,item){const label=counterHitLabel(item),gap=6,width=counterHitCanvasWidth(c,item)-gap;c.fillStyle='#4a1d22';c.beginPath();c.roundRect(x,y+14,width,27,7);c.fill();c.strokeStyle='#d94a55';c.lineWidth=1.2;c.stroke();c.fillStyle='#ffbcc2';c.font='900 14px "Yu Gothic",sans-serif';c.textAlign='center';c.fillText(label,x+width/2,y+33);c.textAlign='left';return width+gap}
function drawMemoCanvas(c,text,startX,startY,maxWidth,lineHeight,maxLines=2){let x=startX,y=startY,line=0;c.font='500 21px "Yu Gothic",sans-serif';const newline=()=>{x=startX;y+=lineHeight;line++};for(const part of memoParts(text||'')){if(line>=maxLines)break;if(part.type==='text'){for(const ch of [...part.text]){if(ch==='\n'){newline();continue}const w=c.measureText(ch).width;if(x+w>startX+maxWidth)newline();if(line>=maxLines)break;c.fillStyle='#f5f7fa';c.fillText(ch,x,y);x+=w}}else{const w=part.type==='footnote'?38:part.type==='direction'?29:30;if(x+w>startX+maxWidth)newline();if(line>=maxLines)break;if(part.type==='footnote'){c.fillStyle='#173d49';c.beginPath();c.roundRect(x-2,y-21,w,24,12);c.fill();c.strokeStyle='#58bfd8';c.lineWidth=1.2;c.stroke();c.fillStyle='#a8efff';c.font='900 12px "Yu Gothic",sans-serif';c.textAlign='center';c.fillText(`※${part.label}`,x-2+w/2,y-5);c.textAlign='left'}else{if(!(part.type==='direction'&&directionDisplay==='numpad')){c.fillStyle='#151b22';c.beginPath();c.roundRect(x-2,y-22,w,27,5);c.fill()}if(part.type==='direction'){if(directionDisplay==='numpad')canvasNumpad(c,x+2,y-20,20,part.label,false);else if(part.label==='☆'){c.fillStyle='#f5f7fa';c.font='20px "Yu Gothic",sans-serif';c.fillText('☆',x+3,y-2)}else canvasArrow(c,x+2,y-20,20,part.label,false)}else canvasAttackMini(c,x+5,y-19,part.label)}x+=w+4;c.font='500 21px "Yu Gothic",sans-serif'}}}
function numpadCanvasFont(c,atom){const neutral=atom.item.type==='direction'&&atom.item.label==='☆',size=Math.round(numpadLayoutConfig.pngFontSize*(neutral?numpadLayoutConfig.neutralScale:1));c.font=`${numpadLayoutConfig.fontWeight} ${size}px ${numpadLayoutConfig.fontFamily}`}
function measureNamedCanvas(c,item){const code=item.code||named[item.label]?.[0]||item.label,caption=item.caption||named[item.label]?.[1]||'';c.font='900 29px "Yu Gothic",sans-serif';const codeWidth=c.measureText(code).width;c.font='700 13px "Yu Gothic",sans-serif';const captionWidth=c.measureText(caption).width;return{code,caption,baseWidth:Math.max(52,codeWidth+12,captionWidth+12)}}
function measureNumpadCanvasAtom(c,atom){const item=atom.item,annotations=item.annotations||[];let baseWidth=0,code='',caption='';if(atom.kind!=='rich'){numpadCanvasFont(c,atom);baseWidth=c.measureText(atom.text).width}else if(item.type==='stateTag'||item.type==='state'){c.font='800 17px "Yu Gothic",sans-serif';baseWidth=c.measureText(item.label).width+36}else{const namedMetrics=measureNamedCanvas(c,item);baseWidth=namedMetrics.baseWidth;code=namedMetrics.code;caption=namedMetrics.caption}const countWidth=item.count>1?50:0,annotationWidths=annotations.map(note=>{c.font='800 14px "Yu Gothic",sans-serif';return Math.min(180,c.measureText(note).width+24)+8}),chWidth=counterHitDisplayEnabled()&&(item.counterHitPart||item.counterHit)?counterHitCanvasWidth(c,item):0;return{baseWidth,countWidth,annotationWidths,chWidth,groupWidth:baseWidth+countWidth+annotationWidths.reduce((sum,width)=>sum+width,0)+chWidth,code,caption}}
function drawNumpadComboIcons(c,startX,startY,maxX){let x=startX,y=startY;const rowHeight=numpadLayoutConfig.lineHeight,rangeSegments=new Map,layout=buildNumpadLayout(combo);const newline=()=>{x=startX;y+=rowHeight};const drawAtom=(atom,metrics)=>{const item=atom.item,groupX=x,groupY=y,groupWidth=metrics.groupWidth;if(item.footnote&&!item.footnoteGroup){c.fillStyle='rgba(40,118,136,.12)';c.beginPath();c.roundRect(groupX-4,groupY-3,groupWidth+8,62,9);c.fill();c.strokeStyle='#58bfd8';c.lineWidth=1.5;c.stroke()}if(atom.kind!=='rich'){numpadCanvasFont(c,atom);c.fillStyle=atom.kind==='direction'?(item.hold?numpadLayoutConfig.holdColor:numpadLayoutConfig.tapColor):atom.kind==='separator'?numpadLayoutConfig.separatorColor:numpadLayoutConfig.attackColor;c.textAlign='left';c.textBaseline='alphabetic';c.fillText(atom.text,x,y+40)}else if(item.type==='stateTag'||item.type==='state')canvasTag(c,x,y+10,item.label,'#326f78');else{c.fillStyle='#f5f7fa';c.font='900 29px "Yu Gothic",sans-serif';c.textAlign='center';c.fillText(metrics.code,x+metrics.baseWidth/2,y+30);c.fillStyle='#b8c0cc';c.font='700 13px "Yu Gothic",sans-serif';c.fillText(metrics.caption,x+metrics.baseWidth/2,y+52);c.textAlign='left'}x+=metrics.baseWidth;if(item.count>1){c.fillStyle='#f1b84b';c.font='900 23px "Yu Gothic",sans-serif';c.fillText(`×${item.count}`,x+2,y+35);x+=metrics.countWidth}(item.annotations||[]).forEach((note,index)=>{const total=metrics.annotationWidths[index],w=total-8;c.fillStyle='#543b18';c.beginPath();c.roundRect(x,y+14,w,27,7);c.fill();c.fillStyle='#ffd98a';c.font='800 14px "Yu Gothic",sans-serif';c.textAlign='center';c.fillText(note,x+w/2,y+33);c.textAlign='left';x+=total});if(counterHitDisplayEnabled()&&(item.counterHitPart||item.counterHit))x+=canvasCounterHit(c,x,y,item);if(item.footnote&&!item.footnoteGroup){c.font='900 13px "Yu Gothic",sans-serif';const mark=`※${item.footnote}`,mw=c.measureText(mark).width+14,mx=groupX+1,my=groupY-15;c.fillStyle='#173d49';c.beginPath();c.roundRect(mx,my,mw,24,12);c.fill();c.strokeStyle='#58bfd8';c.lineWidth=1.5;c.stroke();c.fillStyle='#a8efff';c.textAlign='center';c.fillText(mark,mx+mw/2,my+16);c.textAlign='left'}if(item.footnoteGroup){if(!rangeSegments.has(item.footnoteGroup))rangeSegments.set(item.footnoteGroup,{number:item.footnote,rows:new Map});const group=rangeSegments.get(item.footnoteGroup),row=group.rows.get(groupY);if(row){row.left=Math.min(row.left,groupX);row.right=Math.max(row.right,groupX+groupWidth)}else group.rows.set(groupY,{left:groupX,right:groupX+groupWidth,top:groupY})}};layout.forEach(segment=>{const entries=segment.atoms.map(atom=>({atom,metrics:measureNumpadCanvasAtom(c,atom)})),segmentWidth=entries.reduce((sum,entry)=>sum+entry.metrics.groupWidth,0);if(segmentWidth<=maxX-startX){if(x+segmentWidth>maxX&&x>startX)newline();entries.forEach(entry=>drawAtom(entry.atom,entry.metrics))}else entries.forEach(entry=>{if(x+entry.metrics.groupWidth>maxX&&x>startX)newline();drawAtom(entry.atom,entry.metrics)})});rangeSegments.forEach(group=>{[...group.rows.values()].sort((a,b)=>a.top-b.top).forEach((row,index)=>{c.fillStyle='rgba(40,118,136,.12)';c.beginPath();c.roundRect(row.left-4,row.top-3,row.right-row.left+8,62,9);c.fill();c.strokeStyle='#58bfd8';c.lineWidth=1.5;c.stroke();if(index===0){c.font='900 13px "Yu Gothic",sans-serif';const mark=`※${group.number}`,mw=c.measureText(mark).width+14,mx=row.left-3,my=row.top-15;c.fillStyle='#173d49';c.beginPath();c.roundRect(mx,my,mw,24,12);c.fill();c.strokeStyle='#58bfd8';c.stroke();c.fillStyle='#a8efff';c.textAlign='center';c.fillText(mark,mx+mw/2,my+16);c.textAlign='left'}})});if(!combo.length){c.fillStyle='#9ca6b5';c.font='700 28px "Yu Gothic",sans-serif';c.fillText('コンボ未入力',startX,startY+36)}return y+62}
function measureArrowCanvasAtom(c,atom){
  const item=atom.item;let baseWidth=0,code='',caption='';
  if(item.type==='direction')baseWidth=46;
  else if(item.type==='attack'){c.font=`800 ${item.label.length>6?10:14}px "Yu Gothic",sans-serif`;baseWidth=Math.max(44,c.measureText(item.label).width+8)}
  else if(item.type==='separator'){c.font='900 40px "Yu Gothic",sans-serif';baseWidth=c.measureText('›').width+12}
  else if(item.type==='slide'){c.font='900 42px "Yu Gothic",sans-serif';baseWidth=c.measureText(item.label).width+6}
  else if(item.type==='movement'&&(item.label==='前ステ'||item.label==='バクステ'))baseWidth=64;
  else if(item.type==='stateTag'||item.type==='state'){c.font='800 17px "Yu Gothic",sans-serif';baseWidth=c.measureText(item.label).width+36}
  else{const namedMetrics=measureNamedCanvas(c,item);baseWidth=namedMetrics.baseWidth;code=namedMetrics.code;caption=namedMetrics.caption}
  const countWidth=item.count>1?54:0,annotationWidths=(item.annotations||[]).map(note=>{c.font='800 14px "Yu Gothic",sans-serif';return Math.min(180,c.measureText(note).width+24)+8}),chWidth=counterHitDisplayEnabled()&&(item.counterHitPart||item.counterHit)?counterHitCanvasWidth(c,item):0;
  return{baseWidth,countWidth,annotationWidths,chWidth,groupWidth:baseWidth+countWidth+annotationWidths.reduce((sum,width)=>sum+width,0)+chWidth+2,code,caption}
}
function measureArrowCanvasEntries(c,atoms){return atoms.map((atom,index)=>{const metrics=measureArrowCanvasAtom(c,atom),leadingOverlap=index>0&&atom.item.type==='direction'&&atoms[index-1].item.type==='direction'?4:0;metrics.leadingOverlap=leadingOverlap;metrics.groupWidth-=leadingOverlap;return{atom,metrics}})}
function drawComboIcons(c,startX,startY,maxX){
  if(directionDisplay==='numpad')return drawNumpadComboIcons(c,startX,startY,maxX);
  let x=startX,y=startY;const rowHeight=70,rangeSegments=new Map,layout=buildCommandLayout(combo),newline=()=>{x=startX;y+=rowHeight};
  const drawAtom=(atom,metrics)=>{
    if(metrics.leadingOverlap&&x>startX)x-=metrics.leadingOverlap;
    const item=atom.item,{baseWidth,countWidth,annotationWidths,groupWidth,code,caption}=metrics,groupX=x,groupY=y;
    if(item.footnote&&!item.footnoteGroup){c.fillStyle='rgba(40,118,136,.12)';c.beginPath();c.roundRect(groupX-6,groupY-3,groupWidth+12,62,12);c.fill();c.strokeStyle='#58bfd8';c.lineWidth=1.5;c.stroke()}
    let tx=x,ty=y;
    if(item.type==='direction'){
      if(directionDisplay==='numpad')canvasNumpad(c,tx-7,ty+1,36,item.label,item.hold)
      else if(item.label==='☆'){c.fillStyle='#f5f7fa';c.font='400 44px "Yu Gothic",sans-serif';c.fillText('☆',tx,ty+42)}else canvasArrow(c,tx+1,ty+4,42,item.label,item.hold)
    }else if(item.type==='attack'){
      canvasAttack(c,tx+3,ty+2,item.label)
    }else if(item.type==='separator'){
      c.fillStyle='#e6333e';c.font='900 40px "Yu Gothic",sans-serif';c.fillText('›',tx+4,ty+40)
    }else if(item.type==='slide'){
      c.fillStyle='#f5f7fa';c.font='900 42px "Yu Gothic",sans-serif';c.fillText(item.label,tx+1,ty+42)
    }else if(item.type==='movement'&&(item.label==='前ステ'||item.label==='バクステ')){
      const dir=item.label==='前ステ'?'6':'4';if(directionDisplay==='numpad'){c.fillStyle='#f5f7fa';c.font='900 30px Inter,"Yu Gothic",sans-serif';c.textAlign='center';c.fillText(`${dir}${dir}`,tx+32,ty+34)}else{canvasArrow(c,tx,ty+3,34,dir,false);canvasArrow(c,tx+20,ty+3,34,dir,false,true)}c.fillStyle='#b8c0cc';c.font='700 12px "Yu Gothic",sans-serif';c.textAlign='center';c.fillText(item.label,tx+32,ty+57);c.textAlign='left'
    }else if(item.type==='stateTag'||item.type==='state'){
      canvasTag(c,tx,ty+10,item.label,'#326f78')
    }else{
      c.fillStyle='#f5f7fa';c.font='900 29px "Yu Gothic",sans-serif';c.textAlign='center';c.fillText(code,tx+baseWidth/2,ty+30);c.fillStyle='#b8c0cc';c.font='700 13px "Yu Gothic",sans-serif';c.fillText(caption,tx+baseWidth/2,ty+52);c.textAlign='left'
    }
    x+=baseWidth;
    if(item.count>1){c.fillStyle='#f1b84b';c.font='900 23px "Yu Gothic",sans-serif';c.fillText(`×${item.count}`,x+2,y+35);x+=countWidth}
    (item.annotations||[]).forEach((note,index)=>{const total=annotationWidths[index],w=total-8;c.fillStyle='#543b18';c.beginPath();c.roundRect(x,y+14,w,27,7);c.fill();c.fillStyle='#ffd98a';c.font='800 14px "Yu Gothic",sans-serif';c.textAlign='center';c.fillText(note,x+w/2,y+33);c.textAlign='left';x+=total})
    if(counterHitDisplayEnabled()&&(item.counterHitPart||item.counterHit))x+=canvasCounterHit(c,x,y,item);
    if(item.footnote&&!item.footnoteGroup){c.font='900 13px "Yu Gothic",sans-serif';const mark=`※${item.footnote}`,mw=c.measureText(mark).width+14,mx=groupX+3,my=groupY-15;c.fillStyle='#173d49';c.beginPath();c.roundRect(mx,my,mw,24,12);c.fill();c.strokeStyle='#58bfd8';c.lineWidth=1.5;c.stroke();c.fillStyle='#a8efff';c.textAlign='center';c.fillText(mark,mx+mw/2,my+16);c.textAlign='left'}
    if(item.footnoteGroup){if(!rangeSegments.has(item.footnoteGroup))rangeSegments.set(item.footnoteGroup,{number:item.footnote,rows:new Map});const group=rangeSegments.get(item.footnoteGroup),row=group.rows.get(groupY);if(row){row.left=Math.min(row.left,groupX);row.right=Math.max(row.right,groupX+groupWidth)}else group.rows.set(groupY,{left:groupX,right:groupX+groupWidth,top:groupY})}
    x+=2;
  };
  layout.forEach(segment=>{
    const entries=measureArrowCanvasEntries(c,segment.atoms),segmentWidth=entries.reduce((sum,entry)=>sum+entry.metrics.groupWidth,0);
    if(segmentWidth<=maxX-startX){
      if(x+segmentWidth>maxX&&x>startX)newline();
      entries.forEach(entry=>drawAtom(entry.atom,entry.metrics));
    }else entries.forEach(entry=>{
      const lineWidth=entry.metrics.groupWidth+(x===startX?entry.metrics.leadingOverlap:0);
      if(x+lineWidth>maxX&&x>startX)newline();
      drawAtom(entry.atom,entry.metrics);
    });
  });
  rangeSegments.forEach(group=>{[...group.rows.values()].sort((a,b)=>a.top-b.top).forEach((row,index)=>{c.fillStyle='rgba(40,118,136,.12)';c.beginPath();c.roundRect(row.left-6,row.top-3,row.right-row.left+12,62,12);c.fill();c.strokeStyle='#58bfd8';c.lineWidth=1.5;c.stroke();if(index===0){c.font='900 13px "Yu Gothic",sans-serif';const mark=`※${group.number}`,mw=c.measureText(mark).width+14,mx=row.left-3,my=row.top-15;c.fillStyle='#173d49';c.beginPath();c.roundRect(mx,my,mw,24,12);c.fill();c.strokeStyle='#58bfd8';c.stroke();c.fillStyle='#a8efff';c.textAlign='center';c.fillText(mark,mx+mw/2,my+16);c.textAlign='left'}})});
  if(!combo.length){c.fillStyle='#9ca6b5';c.font='700 28px "Yu Gothic",sans-serif';c.fillText('コンボ未入力',startX,startY+36)}
  return y+62;
}
function renderComboLayerForCard(){
  const targetWidth=1020,availableHeight=215,edgeReserve=15,render=width=>{const layer=document.createElement('canvas');layer.width=Math.ceil(width);layer.height=1400;const context=layer.getContext('2d'),bottom=drawComboIcons(context,10,20,layer.width-edgeReserve),contentHeight=Math.max(82,bottom+10);return{layer,contentHeight,width:layer.width}};
  let result=render(targetWidth),scale=Math.min(1,availableHeight/result.contentHeight);
  if(scale<1)result=render(targetWidth/scale);
  return{...result,scale};
}
const qrQuietZone=4,qrModuleScale=3,qrMaxModules=149;
function createExportQr(){
  if(!$('#includeShareQr')?.checked)return null;
  if(typeof qrcode!=='function'||typeof createShareUrl!=='function')throw new Error('QRコード生成機能を読み込めませんでした');
  if(!combo.length)throw new Error(`QRコードにする${currentMode==='string'?'連携':'コンボ'}を入力してください`);
  const share=createShareUrl(),qr=qrcode(0,'M');qr.addData(share.url,'Byte');
  try{qr.make()}catch(error){throw new Error(`共有URLが長く、QRコードへ変換できません。QRをOFFにして通常画像を保存するか、「${currentMode==='string'?'連携':'コンボ'}を共有」でURLを送ってください。`)}
  const modules=qr.getModuleCount();
  if(modules>qrMaxModules)throw new Error(`共有URLが長く、読み取りやすいQRコードに収まりません（${share.urlLength.toLocaleString()}文字）。QRをOFFにして通常画像を保存するか、「${currentMode==='string'?'連携':'コンボ'}を共有」でURLを送ってください。`);
  return{qr,modules,urlLength:share.urlLength,pixelSize:(modules+qrQuietZone*2)*qrModuleScale};
}
function drawExportQrPanel(c,qrInfo,accent,font){
  const panelY=610,panelH=qrInfo.pixelSize+74,panelX=63,panelW=1082,boxX=panelX+panelW-qrInfo.pixelSize-34,boxY=panelY+34;
  c.fillStyle=accent;c.fillRect(55,panelY,8,panelH);c.fillStyle='#171d24';c.beginPath();c.roundRect(panelX,panelY,panelW,panelH,22);c.fill();
  c.fillStyle='#f5f7fa';c.font=`900 29px ${font}`;c.fillText('共有用QRコード',105,panelY+72);c.fillStyle='#b8c0cc';c.font=`700 18px ${font}`;c.fillText('読み取ると、このカードをCCMで開けます',105,panelY+108);c.fillStyle='#8893a2';c.font=`600 14px ${font}`;c.fillText(`共有URL ${qrInfo.urlLength.toLocaleString()}文字`,105,panelY+140);
  c.fillStyle='#fff';c.fillRect(boxX,boxY,qrInfo.pixelSize,qrInfo.pixelSize);c.fillStyle='#000';
  for(let row=0;row<qrInfo.modules;row++)for(let col=0;col<qrInfo.modules;col++)if(qrInfo.qr.isDark(row,col))c.fillRect(boxX+(col+qrQuietZone)*qrModuleScale,boxY+(row+qrQuietZone)*qrModuleScale,qrModuleScale,qrModuleScale);
  c.fillStyle='#f5f7fa';c.font=`900 16px ${font}`;c.textAlign='center';c.fillText('CCMで開く',boxX+qrInfo.pixelSize/2,boxY+qrInfo.pixelSize+27);c.textAlign='left';
}
function savePngIcons(){
  let qrInfo=null;try{qrInfo=createExportQr()}catch(error){alert(error.message||'QRコードを作成できませんでした');say('QRコード付き画像の作成を中止しました');return false}
  const canvas=document.createElement('canvas');canvas.width=1200;canvas.height=qrInfo?684+qrInfo.pixelSize:630;
  const c=canvas.getContext('2d'),font='"Noto Sans JP","Yu Gothic",sans-serif',stringMode=currentMode==='string';
  const accent=stringMode?'#2aa6a4':'#e6333e',glowColor=stringMode?'#123f46':'#52171d';
  c.fillStyle='#080a0d';c.fillRect(0,0,canvas.width,canvas.height);
  const glow=c.createRadialGradient(1050,0,0,1050,0,520);glow.addColorStop(0,glowColor);glow.addColorStop(1,'#080a0d');c.fillStyle=glow;c.fillRect(0,0,canvas.width,canvas.height);
  c.fillStyle=accent;c.fillRect(55,50,8,530);c.fillStyle='#171d24';c.beginPath();c.roundRect(63,50,1082,530,22);c.fill();
  c.fillStyle='#f5f7fa';c.font=`900 44px ${font}`;c.fillText($('#character').value.trim()||'CHARACTER',105,125);
  c.fillStyle='#9ca6b5';c.font=`700 17px ${font}`;c.fillText(stringMode?'STRING GUIDE':'COMBO GUIDE',105,155);
  const damageValue=visibleDamageValue();if(!stringMode&&damageValue){c.textAlign='right';c.fillText('DAMAGE',1095,92);c.fillStyle='#f1b84b';c.font=`900 58px ${font}`;c.fillText(damageValue,1095,148);c.textAlign='left'}
  const context=activeContextTag();canvasTag(c,360,116,context.label,context.color);
  c.strokeStyle='#2d3540';c.beginPath();c.moveTo(105,184);c.lineTo(1100,184);c.stroke();
  const comboRender=renderComboLayerForCard(),comboLayer=comboRender.layer,contentHeight=comboRender.contentHeight,comboScale=comboRender.scale;c.drawImage(comboLayer,0,0,comboRender.width,contentHeight,105,195,comboRender.width*comboScale,contentHeight*comboScale);
  c.beginPath();c.moveTo(105,420);c.lineTo(1100,420);c.stroke();c.fillStyle='#9ca6b5';c.font=`700 16px ${font}`;
  if(stringMode){c.fillText('連携メモ',105,462);drawMemoCanvas(c,$('#notes').value.trim()||'メモなし',105,500,990,30,2)}else{c.fillText('難易度',105,462);c.fillText('MEMO',340,462);c.fillStyle='#f5f7fa';c.font=`800 25px ${font}`;c.fillText($('#difficulty').value,105,503);drawMemoCanvas(c,$('#notes').value.trim()||'メモなし',340,500,755,30,2)}
  c.fillStyle=accent;c.font=`900 18px ${font}`;c.fillText('TEKKEN 8 COMBO CARD MAKER / CCM',105,555);
  if(qrInfo)drawExportQrPanel(c,qrInfo,accent,font);
  const a=document.createElement('a'),safe=($('#character').value.trim()||'card').replace(/[\\/:*?"<>|]/g,'-'),kind=stringMode?'string':'combo';a.download=`${safe}-${kind}.png`;a.href=canvas.toDataURL('image/png');a.click();say(`${stringMode?'連携':'コンボ'}画像を作成しました`)
  return true
}
const isIOS=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1),isMobile=isIOS||/Android/i.test(navigator.userAgent);
async function savePngForDevice(){let captured=null;const originalClick=HTMLAnchorElement.prototype.click;HTMLAnchorElement.prototype.click=function(){captured=this};try{savePngIcons()}finally{HTMLAnchorElement.prototype.click=originalClick}if(!captured)return;const kind=currentMode==='string'?'連携':'コンボ';if(!isMobile||!navigator.share){captured.click();say(`${kind}画像をダウンロードしました`);return}try{const blob=await fetch(captured.href).then(r=>r.blob()),file=new File([blob],captured.download||'ccm-card.png',{type:'image/png'});if(navigator.canShare?.({files:[file]})){await navigator.share({files:[file],title:`CCM ${kind}カード`});say('共有メニューを開きました。保存先を選べます');return}}catch(error){if(error?.name==='AbortError'){say('保存をキャンセルしました');return}}captured.click();say(`${kind}画像をダウンロードしました`)}
