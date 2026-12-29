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
