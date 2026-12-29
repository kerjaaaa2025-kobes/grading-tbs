// Laporan grading per truk -> canvas (siap dibagikan sebagai PNG)
function gambarLaporan(d){
  var S=2.5,X=[30,330,415,500,600],H=26,W=630,c=document.createElement('canvas'),g=c.getContext('2d'),T=d.pks;
  var p=function(v){return T?(v/T*100).toFixed(2).replace('.',','):'-'},n=function(v){return v?v.toLocaleString('id-ID'):''},q=function(v){return v?p(v):'-'};
  var KUN='#ffff00',BIR='#a6c9ec',TUA='#4f94d8',ABU='#bfbfbf',M='#e00000';
  var ab=d.partheno+d.keras,mt=T-ab-d.mentah-d.kurang-d.lewat-d.jangkos,sel=T-d.spb;
  var min=function(v,s){return v<0?'- '+s.replace('-',''):s};
  var sb=d.bpks-d.bspb,sm=Math.round(d.spb*.05),pb=function(a,b){return a&&b?(a/b*100).toFixed(2).replace('.',','):'-'};
  var R=[
   {h:1,v:['Kriteria','Jumlah','%','Target (%)'],b:ABU},{j:'Buah Normal'},
   {v:['Mentah',n(d.mentah),q(d.mentah),'0'],b:KUN,w:M,t:1},{v:['Kurang Matang',n(d.kurang),q(d.kurang),'< 5']},{v:['Matang',n(mt),q(mt),'> 85']},
   {v:['Lewat Matang',n(d.lewat),q(d.lewat),'< 5']},{v:['Jangkos',n(d.jangkos),q(d.jangkos),'< 1']},{v:['Jumlah Janjang Normal',n(T-ab),q(T-ab),'> 96'],t:1},
   {j:'Buah Abnormal'},{v:['Parthenocarpy',n(d.partheno),q(d.partheno),'< 1']},{v:['Buah Keras',n(d.keras),q(d.keras),'< 3']},{v:['Jumlah Janjang Abnormal',n(ab)||'-',q(ab),'< 4'],t:1},
   {s:1},{v:['Total Janjang',n(T),'100,00',''],b:TUA,t:1},{s:1},{j:'Lain-lain'},
   {v:['Buah Putus',n(d.putus),q(d.putus),'']},{v:['Buah Banci',n(d.banci),q(d.banci),'']},{v:['Buah Kurang Segar',n(d.segar),q(d.segar),'']},{v:['Tangkai Panjang',n(d.tangkai),q(d.tangkai),'']},
   {s:1},{v:['Janjang PKS',n(T),'',''],bj:KUN},{v:['Janjang SPB',n(d.spb),'','']},{v:['Selisih Jjg',min(sel,String(sel)),min(sel,p(sel)),'']},
   {v:['Brondolan PKS',n(d.bpks),pb(d.bpks,d.tonase),''],b:KUN,w:M,t:1},{v:['Brondolan SPB',n(d.bspb),pb(d.bspb,d.tonase),'']},{v:['Selisih Brondol',sb?min(sb,n(sb)):'-',sb&&d.bpks?min(sb,pb(sb,d.bpks)):'','']},
   {v:['Kontaminasi Dura Sampel 5%',n(sm),'','']},{v:['Kontaminasi Dura Terhadap TBS',d.dura===''?'':String(d.dura),d.dura===''||!sm?'-':(d.dura/sm*100).toFixed(2).replace('.',','),'0']}];
  var tinggi=R.reduce(function(a,r){return a+(r.s?9:H)},0),y0=d.pabrik?197:172;
  c.width=W*S;c.height=(y0+tinggi+30)*S;g.scale(S,S);g.fillStyle='#fff';g.fillRect(0,0,W,c.height);g.textBaseline='middle';
  var f=function(b){g.font=(b?'bold ':'')+'16px Arial,"Liberation Sans",sans-serif'};
  f(1);g.fillStyle='#000';(d.pabrik?[['Pabrik',d.pabrik]]:[]).concat([['Estate',d.estate],['Divisi',d.divisi],['Tanggal',d.tanggal],['No. Polisi',d.nopol],['Tonase',d.tonase.toLocaleString('id-ID')+' kg']]).forEach(function(r,i){var y=34+i*25;g.textAlign='left';g.fillText(r[0],55,y);g.fillText(':',250,y);g.fillText(r[1],268,y)});
  if(d.revisi){g.font='bold 22px Arial,sans-serif';g.fillStyle=M;g.textAlign='right';g.fillText('REVISI '+d.revisi,600,36)}
  var y=y0,kotak=function(x,w,b){if(b){g.fillStyle=b;g.fillRect(x,y,w,H)}g.strokeStyle='#000';g.lineWidth=1;g.strokeRect(x,y,w,H)};
  R.forEach(function(r){
    if(r.s){y+=9;return}
    if(r.j){kotak(X[0],X[4]-X[0],BIR);f(1);g.fillStyle='#000';g.textAlign='center';g.fillText(r.j,(X[0]+X[4])/2,y+H/2+1);y+=H;return}
    r.v.forEach(function(v,i){var x=X[i],w=X[i+1]-x,tg=i===0&&!r.h?'left':(i===3||r.h?'center':'right');kotak(x,w,i===1&&r.bj||r.b);f(r.t||r.h||(i===1&&r.bj));g.fillStyle=r.w||'#000';g.textAlign=tg;g.fillText(v,tg==='left'?x+6:tg==='right'?x+w-9:x+w/2,y+H/2+1)});
    y+=H});
  return c}


// Rekap harian per pabrik -> canvas. r: {pabrik, periode, kebun:[...], ttd:[nama,jabatan,nama,jabatan]}
function gambarRekap(r){
  var I=r.kebun.filter(function(k){return!k.plasma}),P=r.kebun.filter(function(k){return k.plasma}),A=I.concat(P);
  var tot={rit:0};A.forEach(function(k){for(var i in k)if(typeof k[i]==='number')tot[i]=(tot[i]||0)+k[i]});var C=[tot].concat(A);
  var KW=228,J=70,Q=58,CW=J+Q,H=24,X0=24,M='#c00000',W=Math.max(X0*2+KW+CW*C.length,700),Y0=106;
  var hit=function(k){var n=k.Mentah+k.Kurang_Matang+k.Matang+k.Lewat_Matang+k.Jangkos,a=k.Parthenocarpy+k.Buah_Keras;return{n:n,a:a,t:n+a,l:k.Buah_Putus+k.Buah_Banci+k.Buah_Kurang_Segar}};
  var j=function(f){return function(k){var h=hit(k);return[f(k,h),h.t]}},b=function(n){return j(function(k){return k[n]})};
  var R=[['Persentase Brondolan',function(k){return[k.Brondolan_PKS_Kg,k.Tonase_Kg]},2],['Mentah',b('Mentah'),2],['Kurang Matang',b('Kurang_Matang')],['Matang (Memuaskan)',b('Matang')],['Terlalu Matang',b('Lewat_Matang')],['Janjang Kosong',b('Jangkos'),2],
   ['Total Buah Normal',j(function(k,h){return h.n}),1],['Parthenocarpi',b('Parthenocarpy')],['Buah Keras',b('Buah_Keras')],['Total Buah Abnormal',j(function(k,h){return h.a}),1],['Grand Total',j(function(k,h){return h.t}),1],
   ['Buah Putus',b('Buah_Putus')],['Buah Banci',b('Buah_Banci')],['Buah Kurang Segar',b('Buah_Kurang_Segar')],['Total Buah Lain-lain',j(function(k,h){return h.l}),1],
   ['KG PKS',function(k){return[k.Tonase_Kg,-1]},1],['Persentase Sampel dura 5%',function(k){return[k.Kontaminasi_Dura_Sampel,-2]},1],['Kontaminasi Dura Terhadap TBS',function(k){return[k.dura,k.Kontaminasi_Dura_Sampel]},1]];
  var tinggi=Y0+H*(4+R.length)+165,S=Math.min(2.5,4000/W),c=document.createElement('canvas'),g=c.getContext('2d');
  c.width=Math.round(W*S);c.height=Math.round(tinggi*S);g.scale(S,S);g.fillStyle='#fff';g.fillRect(0,0,W+1,tinggi+1);g.textBaseline='middle';g.lineWidth=1;g.strokeStyle='#000';
  var tl=function(s,x,y,a,w,t,u){g.font=(t?'bold ':'')+(u||13.5)+'px Arial,"Liberation Sans",sans-serif';g.fillStyle=w||'#000';g.textAlign=a;g.fillText(s,x,y)};
  var kt=function(x,y,w,h,f){if(f){g.fillStyle=f;g.fillRect(x,y,w,h)}g.strokeRect(x,y,w,h)};
  var kep=function(s,x,y,w,h,f){kt(x,y,w,h,f);tl(s,x+w/2,y+h/2+1,'center',0,1)};
  var T0=(W-KW-CW*C.length)/2,KOP={PRSM:['PT. NUSANTARA SAWIT PERSADA','Persada Mill'],JMRM:['PT. BORNEO SAWIT PERDANA','Jemaras Mill']}[r.pabrik]||['',''];
  tl(KOP[0],T0,24,'left',0,1,13);tl(KOP[1],T0,41,'left',0,0,13);
  tl('REKAP GRADING '+r.pabrik+' TANGGAL '+r.periode,W/2,74,'center',0,1,18);
  var x1=T0+KW,ABU='#d9d9d9';
  kep('KRITERIA',T0,Y0,KW,H*4,ABU);kep('TOTAL PKS',x1,Y0,CW,H*2,ABU);
  if(I.length)kep('INTI',x1+CW,Y0,CW*I.length,H,'#c6e0b4');if(P.length)kep('PLASMA',x1+CW*(1+I.length),Y0,CW*P.length,H,'#ffe699');
  C.forEach(function(k,i){var x=x1+CW*i;if(i)kep(k.nama,x,Y0+H,CW,H,k.plasma?'#fff2cc':'#e2efda');kep('SAMPEL '+k.rit+' RIT',x,Y0+H*2,CW,H);kep('Jumlah',x,Y0+H*3,J,H);kep('%',x+J,Y0+H*3,Q,H)});
  var y=Y0+H*4;
  R.forEach(function(q){var w=q[2]===2?M:'#000',t=!!q[2];kt(T0,y,KW,H);tl(q[0],T0+5,y+H/2+1,'left',w,t);
    C.forEach(function(k,i){var x=x1+CW*i,v=q[1](k);kt(x,y,J,H);kt(x+J,y,Q,H);tl(v[0]?v[0].toLocaleString('id-ID'):'-',x+J-5,y+H/2+1,'right',w,t);
      tl(v[1]===-1?'':v[1]===-2?'-':v[1]?(v[0]/v[1]*100).toFixed(2).replace('.',','):'0,00',x+CW-5,y+H/2+1,'right',w,t)});y+=H});
  g.lineWidth=2;g.strokeRect(T0,Y0,KW+CW*C.length,y-Y0);[x1,x1+CW,x1+CW*(1+I.length)].forEach(function(x){g.beginPath();g.moveTo(x,Y0);g.lineTo(x,y);g.stroke()});
  [['Diketahui,',r.ttd[0],r.ttd[1],W/2-150],['Dibuat oleh,',r.ttd[2],r.ttd[3],W/2+150]].forEach(function(z){tl(z[0],z[3],y+30,'center',0,0,14);tl(z[1],z[3],y+112,'center',0,1,14);
    if(z[1]){var l=g.measureText(z[1]).width/2;g.lineWidth=1;g.beginPath();g.moveTo(z[3]-l,y+121);g.lineTo(z[3]+l,y+121);g.stroke()}tl(z[2],z[3],y+133,'center',0,0,14)});
  return c}


// Canvas -> PDF satu halaman A4 (berisi gambar laporan)
function jadiPdf(c){
  var b=atob(c.toDataURL('image/jpeg',.95).split(',')[1]),J=new Uint8Array(b.length),i;for(i=0;i<b.length;i++)J[i]=b.charCodeAt(i);
  var L=c.width>c.height,W=L?842:595,H=L?595:842,s=Math.min((W-40)/c.width,(H-40)/c.height),w=c.width*s,h=c.height*s,isi='q '+w.toFixed(2)+' 0 0 '+h.toFixed(2)+' '+((W-w)/2).toFixed(2)+' '+(H-20-h).toFixed(2)+' cm /G Do Q';
  var B=[],n=0,at=[],E=new TextEncoder(),t=function(x){var u=typeof x==='string'?E.encode(x):x;B.push(u);n+=u.length},o=function(k,x){at[k]=n;t(k+' 0 obj\n'+x)};
  t('%PDF-1.4\n');o(1,'<</Type/Catalog/Pages 2 0 R>>\nendobj\n');o(2,'<</Type/Pages/Kids[3 0 R]/Count 1>>\nendobj\n');
  o(3,'<</Type/Page/Parent 2 0 R/MediaBox[0 0 '+W+' '+H+']/Resources<</XObject<</G 5 0 R>>>>/Contents 4 0 R>>\nendobj\n');
  o(4,'<</Length '+isi.length+'>>\nstream\n'+isi+'\nendstream\nendobj\n');
  o(5,'<</Type/XObject/Subtype/Image/Width '+c.width+'/Height '+c.height+'/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length '+J.length+'>>\nstream\n');t(J);t('\nendstream\nendobj\n');
  var x=n;t('xref\n0 6\n0000000000 65535 f \n'+[1,2,3,4,5].map(function(k){return('000000000'+at[k]).slice(-10)+' 00000 n \n'}).join('')+'trailer\n<</Size 6/Root 1 0 R>>\nstartxref\n'+x+'\n%%EOF');
  return new Blob(B,{type:'application/pdf'})}
