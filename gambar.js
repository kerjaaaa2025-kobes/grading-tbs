// Laporan grading per truk -> canvas (siap dibagikan sebagai PNG)
function gambarLaporan(d){
  var S=2.5,X=[30,330,415,500,600],H=26,W=630,c=document.createElement('canvas'),g=c.getContext('2d'),T=d.pks;
  var p=function(v){return T?(v/T*100).toFixed(2).replace('.',','):'-'},n=function(v){return v?v.toLocaleString('id-ID'):'0'},q=function(v){return v?p(v):'-'};
  var KUN='#ffff00',BIR='#a6c9ec',TUA='#4f94d8',ABU='#bfbfbf',M='#e00000';
  var ab=d.partheno+d.keras,mt=T-ab-d.mentah-d.kurang-d.lewat-d.jangkos,sel=T-d.spb;
  var min=function(v,s){return v<0?'- '+s.replace('-',''):s};
  var sb=d.bpks-d.bspb,sm=Math.round(d.pks*.05),pb=function(a,b){return a&&b?(a/b*100).toFixed(2).replace('.',','):'-'};
  var R=[
   {h:1,v:['Kriteria','Jumlah','%','Target (%)'],b:ABU},{j:'Buah Normal'},
   {v:['Mentah',n(d.mentah),q(d.mentah),'0'],b:KUN,w:M,t:1},{v:['Kurang Matang',n(d.kurang),q(d.kurang),'< 5']},{v:['Matang',n(mt),q(mt),'> 85']},
   {v:['Lewat Matang',n(d.lewat),q(d.lewat),'< 5']},{v:['Jangkos',n(d.jangkos),q(d.jangkos),'< 1']},{v:['Jumlah Janjang Normal',n(T-ab),q(T-ab),'> 96'],t:1},
   {j:'Buah Abnormal'},{v:['Parthenocarpy',n(d.partheno),q(d.partheno),'< 1']},{v:['Buah Keras',n(d.keras),q(d.keras),'< 3']},{v:['Jumlah Janjang Abnormal',n(ab),q(ab),'< 4'],t:1},
   {s:1},{v:['Total Janjang',n(T),'100,00',''],b:TUA,t:1},{s:1},{j:'Lain-lain'},
   {v:['Buah Putus',n(d.putus),q(d.putus),'']},{v:['Buah Banci',n(d.banci),q(d.banci),'']},{v:['Buah Kurang Segar',n(d.segar),q(d.segar),'']},{v:['Tangkai Panjang',n(d.tangkai),q(d.tangkai),'']},
   {s:1},{v:['Janjang PKS',n(T),'',''],bj:KUN},{v:['Janjang SPB',n(d.spb),'','']},{v:['Selisih Jjg',min(sel,String(sel)),sel?min(sel,p(sel)):'-','']},
   {v:['Brondolan PKS',n(d.bpks),pb(d.bpks,d.tonase),''],b:KUN,w:M,t:1},{v:['Brondolan SPB',n(d.bspb),pb(d.bspb,d.tonase),'']},{v:['Selisih Brondol',min(sb,n(sb)),sb&&d.bpks?min(sb,pb(sb,d.bpks)):'-','']},
   {v:['Kontaminasi Dura Sampel 5%',n(sm),'','']},{v:['Kontaminasi Dura Terhadap TBS',String(d.dura||0),!+d.dura||!sm?'-':(d.dura/sm*100).toFixed(2).replace('.',','),'0']}];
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
  var hit=function(k){var n=k.Mentah+k.Kurang_Matang+k.Matang+k.Lewat_Matang+k.Jangkos,a=k.Parthenocarpy+k.Buah_Keras;return{n:n,a:a,t:n+a,l:k.Buah_Putus+k.Buah_Banci}};
  var j=function(f){return function(k){var h=hit(k);return[f(k,h),h.t]}},b=function(n){return j(function(k){return k[n]})};
  var R=[['Persentase Brondolan',function(k){return[k.Brondolan_PKS_Kg,k.Tonase_Kg]},2],['Mentah',b('Mentah'),2],['Kurang Matang',b('Kurang_Matang')],['Matang (Memuaskan)',b('Matang')],['Terlalu Matang',b('Lewat_Matang')],['Janjang Kosong',b('Jangkos'),2],
   ['Total Buah Normal',j(function(k,h){return h.n}),1],['Parthenocarpi',b('Parthenocarpy')],['Buah Keras',b('Buah_Keras')],['Total Buah Abnormal',j(function(k,h){return h.a}),1],['Grand Total',j(function(k,h){return h.t}),1],
   ['Buah Putus',b('Buah_Putus')],['Buah Banci',b('Buah_Banci')],['Tangkai Panjang',b('Tangkai_Panjang')],['Total Buah Lain-lain',j(function(k,h){return h.l}),1],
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
  [['Diketahui oleh,',r.ttd[0],r.ttd[1],W/2-150],['Dibuat oleh,',r.ttd[2],r.ttd[3],W/2+150]].forEach(function(z){tl(z[0],z[3],y+30,'center',0,0,14);tl(z[1],z[3],y+112,'center',0,1,14);
    if(z[1]){var l=g.measureText(z[1]).width/2;g.lineWidth=1;g.beginPath();g.moveTo(z[3]-l,y+121);g.lineTo(z[3]+l,y+121);g.stroke()}tl(z[2],z[3],y+133,'center',0,0,14)});
  return c}

// Report ke kebun (Laporan Pemeriksaan Mutu Grading) -> canvas
function gambarKebun(d){
  var S=2.2,X=[16,206,388,592,790],H=24,W=806,Y=1565,c=document.createElement('canvas'),g=c.getContext('2d'),T=d.pks,BR='#1f6f8f',ABU='#d4d3c8';
  var p=function(v,b){return b?(v/b*100).toFixed(2).replace('.',','):'0,00'},n=function(v){return v.toLocaleString('id-ID')},J=function(v){return p(v,T)};
  c.width=W*S;c.height=Y*S;g.scale(S,S);g.fillStyle='#fff';g.fillRect(0,0,W+1,Y+1);g.textBaseline='middle';g.lineWidth=1;g.strokeStyle='#000';
  var t=function(s,x,y,o){o=o||{};var u=15;s=String(s);do{g.font=(o.b?'bold ':'')+u+'px Arial,"Liberation Sans",sans-serif'}while(o.m&&g.measureText(s).width>o.m&&--u>8);g.fillStyle=o.w||'#000';g.textAlign=o.a||'left';g.fillText(s,x,y+1)};
  var KOP={PRSM:['PT. NUSANTARA SAWIT PERSADA','PERSADA MILL'],JMRM:['PT. BORNEO SAWIT PERDANA','JEMARAS MILL']}[d.pabrik]||['',''];
  t(KOP[0],20,24,{b:1});t(KOP[1],20,48);if(d.revisi)t('REVISI '+d.revisi,786,24,{b:1,a:'right',w:'#c00000'});
  [['Kepada Yth','EM. '+d.estate],['','File'],['Dari','Mill Manager'],['Hal','Laporan Pemeriksaan Mutu Grading']].forEach(function(r,i){var y=96+i*24;t(r[0],20,y);if(r[0])t(':',179,y);t(r[1],209,y)});
  t('Kami telah melaksanakan grading dengan hasil sebagai berikut :',20,216);
  var a=d.iso.split('-'),B=['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'],bjr=T?(d.tonase/T).toFixed(2).replace('.',','):'-';
  var dv=d.divisi===d.estate?d.estate:'Divisi '+(/^\d$/.test(d.divisi)?'0':'')+d.divisi+' / '+d.estate,bl=[d.blok,d.thn].filter(Boolean).join(' / ')||'-';
  [['Tanggal',+a[2]+' '+B[a[1]-1]+' '+a[0],1,'Nopol Kendaraan',d.nopol,1],['Divisi/Estate',dv,1,'Jam Tiba/Grading',d.jam,1],['Blok/Thn Tanam',bl,1,'Jumlah Janjang di SPB',n(d.spb),1],['Berat Bersih',n(d.tonase),1,'Jumlah Janjang di PKS',n(T)],['Bjr',bjr,0,'No. Trip',d.trip||'-',1],['No Kompleks',d.kompleks||'-',1,'No. SPB',d.nospb||'-',1]].forEach(function(r,i){
    var y=240+i*24;t(r[0],20,y);t(':',187,y);t(r[1],209,y,{w:r[2]&&BR,m:178});t(r[3],391,y);t(':',575,y);t(r[4],595,y,{w:r[5]&&BR,m:195})});
  var y=382,jd=function(s){t(s,20,y+H/2,{b:1});y+=H},kep=function(v){v.forEach(function(s,i){g.fillStyle=ABU;g.fillRect(X[i],y,X[i+1]-X[i],30);g.strokeRect(X[i],y,X[i+1]-X[i],30);t(s,(X[i]+X[i+1])/2,y+15,{b:1,a:'center'})});y+=30};
  // baris: [nama, jumlah, persen, target, tebal, biru, tanda]
  var br=function(r){for(var i=0;i<4;i++){g.strokeRect(X[i],y,X[i+1]-X[i],H);if(i)t(r[i],r[7]&&i===2?396:(X[i]+X[i+1])/2,y+H/2,{a:r[7]&&i===2?'left':'center',b:r[4]===1||r[4]===2&&i===1,w:i===1&&r[5]&&BR})}t(r[0],20,y+H/2,{b:r[4]===1||r[4]===3,m:182});if(r[6])t(r[6],r[8]||178,y+H/2,{a:'center'});y+=H};
  var ab=d.partheno+d.keras,mt=T-ab-d.mentah-d.kurang-d.lewat-d.jangkos,ll=d.putus+d.banci+d.busuk,b=function(m,v,s,w){return[m,n(v),J(v),s,0,1,w]},tb=function(m,v,s){return[m,n(v),J(v),s,1]};
  jd('A. Kematangan dan Persentase Berondolan Lepas :');kep(['Golongan','Jumlah Janjang','Persentase (%) Jjg/Jjg PKS','Target']);
  [b('Buah Mentah',d.mentah,'0','*'),b('Buah Kurang Matang',d.kurang,'Max 5%'),b('Buah Matang (Memuaskan)',mt,'Min 85%'),b('Buah Terlalu Matang',d.lewat,'Max 5%'),b('Buah Janjang Kosong',d.jangkos,'Max 1%','**'),tb('Total Buah Normal',T-ab,'Min 96%'),
   b('Buah Parthenocarpi',d.partheno,'Max 1%','***'),b('Buah Keras (Hard Bunch)',d.keras,'Max 3%'),tb('Total Buah Abnormal',ab,'Max 4%'),tb('Grand Total',T,'Max 100%'),b('Buah Putus',d.putus,''),b('Buah Banci',d.banci,''),b('Buah Busuk',d.busuk,''),tb('',ll,''),
   ['Bjr',bjr,bjr,'Kg/Jjg'],['% Berondolan Lepas',n(d.bpks),p(d.bpks,d.tonase),'7 s/d 12 %',2],['*,**,*** dikembalikan','Kg','% Berat/TBS','',3]].forEach(br);
  jd('B. Kerusakan Akibat Hama :');kep(['Kategori','Jumlah Janjang','Persentase (%) Jjg/Jjg PKS','Target']);
  var ut=T-d.ringan-d.berat;[['Tidak Rusak',n(ut),J(ut),'Min 95%'],b('Kerusakan Ringan',d.ringan,'Max 5%'),b('Kerusakan Berat',d.berat,'0'),['Total',n(T),J(T),'100']].forEach(br);
  jd('C. Perbedaan Jumlah Janjang di SPB dengan Sampling :');kep(['Kategori','Jumlah Janjang','Persentase (%) Jjg/Jjg PKS','']);
  [['Tercatat di SPB',n(d.spb),J(d.spb),''],['Terukur Saat Grading',n(T),J(T),''],['Selisih',n(T-d.spb),J(T-d.spb),'']].forEach(br);
  jd('D. Lain - Lain :');kep(['Kategori','Kg/Potongan/Janjang','Persentase (%) Kg/Netto','']);
  var N=function(v){return p(v,d.tonase)};[['Jumlah Berondol di SPB',n(d.bspb),N(d.bspb),'',0,1],['Jumlah Berondol di PKS',n(d.bpks),N(d.bpks),'',0,1],['Selisih',n(d.bpks-d.bspb),N(d.bpks-d.bspb),''],b('Tangkai Panjang',d.tangkai,''),['Potongan Tangkai (Bonggol)',n(d.bonggol),'Potong','',0,1,0,1],['Tangkai Non V-cut',n(d.vcut),'Janjang','',0,1,0,1]].forEach(br);
  // Catatan: paling banyak 3 baris
  t('Catatan',170,y+H/2,{a:'right'});g.font='15px Arial,"Liberation Sans",sans-serif';var L=[''];(d.catatan||'-').split(/\s+/).forEach(function(k){var s=(L[L.length-1]+' '+k).trim();if(g.measureText(s).width>570&&L[L.length-1])L.push(k);else L[L.length-1]=s});
  if(L.length>3){L=L.slice(0,3);L[2]+=' ...'}for(var i=0;i<3;i++){t(L[i]||'',209,y+H/2,{m:576});y+=H;g.beginPath();g.moveTo(206,y);g.lineTo(790,y);g.stroke()}
  // Tanda tangan: nama di atas, jabatan di bawah
  y+=34;[['Hormat Kami,',136],['Diperiksa oleh,',403],['Dibuat oleh,',670]].forEach(function(z,i){var N=(d.ttd||[]).slice(i*2,i*2+2);t(z[0],z[1],y,{a:'center'});if(!N[0])return;t(N[0],z[1],y+88,{a:'center',b:1,m:250});var l=g.measureText(N[0]).width/2;g.beginPath();g.moveTo(z[1]-l,y+98);g.lineTo(z[1]+l,y+98);g.stroke();t(N[1]||'',z[1],y+111,{a:'center',m:250})});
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
