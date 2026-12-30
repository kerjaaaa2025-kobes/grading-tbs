// Report kebun -> file Excel (.xlsx) berisi rumus, dibuat langsung di HP tanpa internet
function jadiZip(F){
  var E=new TextEncoder(),T=[],B=[],D=[],n=0,i,j,c;for(i=0;i<256;i++){c=i;for(j=0;j<8;j++)c=c&1?c>>>1^0xEDB88320:c>>>1;T[i]=c>>>0}
  var crc=function(u){var x=0xFFFFFFFF;for(var k=0;k<u.length;k++)x=T[(x^u[k])&255]^x>>>8;return(x^0xFFFFFFFF)>>>0};
  var a=function(L){var u=[];L.forEach(function(p){for(var k=0;k<p[1];k++)u.push(p[0]>>>8*k&255)});return new Uint8Array(u)};
  F.forEach(function(f){var m=E.encode(f[0]),u=E.encode(f[1]),k=[[20,2],[0,2],[0,2],[0,2],[0x5C21,2],[crc(u),4],[u.length,4],[u.length,4],[m.length,2],[0,2]];
    B.push(a([[0x04034b50,4]].concat(k)),m,u);D.push(a([[0x02014b50,4],[20,2]].concat(k,[[0,2],[0,2],[0,2],[0,4],[n,4]])),m);n+=30+m.length+u.length});
  var s=D.reduce(function(x,u){return x+u.length},0);return new Blob(B.concat(D,[a([[0x06054b50,4],[0,2],[0,2],[F.length,2],[F.length,2],[s,4],[n,4],[0,2]])]),{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'})}
function excelKebun(d){
  var esc=function(s){return String(s).replace(/[\x00-\x08\x0b\x0c\x0e-\x1f]/g,'').replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
  var FN=[],FL=['<fill><patternFill patternType="none"/></fill>','<fill><patternFill patternType="gray125"/></fill>'],BD=['<border/>'],XF=[],R={},MG=[],HT={};
  var cari=function(L,x){var i=L.indexOf(x);return i<0?L.push(x)-1:i};
  // gaya: b tebal, u garis bawah, w warna, f isi, k kotak, g garis bawah sel, a rata, n format angka
  var st=function(o){var f=cari(FN,'<font>'+(o.b?'<b/>':'')+(o.u?'<u/>':'')+'<sz val="10"/><color rgb="FF'+(o.w||'000000')+'"/><name val="Arial"/></font>'),i=o.f?cari(FL,'<fill><patternFill patternType="solid"><fgColor rgb="FF'+o.f+'"/></patternFill></fill>'):0,
    b=o.k?cari(BD,'<border><left'+(o.k===3?'':' style="thin"')+'/><right'+(o.k===2?'':' style="thin"')+'/><top style="thin"/><bottom style="thin"/></border>'):o.g?cari(BD,'<border><left/><right/><top/><bottom style="thin"/></border>'):0;
    return cari(XF,'<xf numFmtId="'+(o.n===2?2:o.n?3:0)+'" fontId="'+f+'" fillId="'+i+'" borderId="'+b+'" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="'+(o.a||'left')+'" vertical="center"/></xf>')};
  st({});
  var sel=function(k,v,o,h){var r=+k.slice(1),i=st(o||{});(R[r]=R[r]||{})[k[0]]=v==null||v===''?'<c r="'+k+'" s="'+i+'"/>':typeof v==='number'?'<c r="'+k+'" s="'+i+'"><v>'+v+'</v></c>':v[0]==='='&&h!==undefined?'<c r="'+k+'" s="'+i+'"><f>'+esc(v.slice(1))+'</f><v>'+h+'</v></c>':'<c r="'+k+'" s="'+i+'" t="inlineStr"><is><t xml:space="preserve">'+esc(v)+'</t></is></c>'};
  var gab=function(a,b){MG.push(a+':'+b)},BR='1F6F8F',T=d.pks,ton=d.tonase;
  var KOP={PRSM:['PT. NUSANTARA SAWIT PERSADA','PERSADA MILL'],JMRM:['PT. BORNEO SAWIT PERDANA','JEMARAS MILL']}[d.pabrik]||['',''];
  sel('A1',KOP[0],{b:1});sel('A2',KOP[1]);if(d.revisi)sel('F1','REVISI '+d.revisi,{b:1,w:'C00000',a:'right'});
  [['Kepada Yth','EM. '+d.estate],['','File'],['Dari','Mill Manager'],['Hal','Laporan Pemeriksaan Mutu Grading']].forEach(function(r,i){i+=4;if(r[0]){sel('A'+i,r[0]);sel('B'+i,':')}sel('C'+i,r[1])});
  sel('A9','Kami telah melaksanakan grading dengan hasil sebagai berikut :');
  var a=d.iso.split('-'),BL=['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
  [['Tanggal',+a[2]+' '+BL[a[1]-1]+' '+a[0],'Nopol Kendaraan',d.nopol],['Divisi/Estate',d.divisi===d.estate?d.estate:'Divisi '+(/^\d$/.test(d.divisi)?'0':'')+d.divisi+' / '+d.estate,'Jam Tiba/Grading',d.jam],['Blok/Thn Tanam',[d.blok,d.thn].filter(Boolean).join(' / ')||'-','Jumlah Janjang di SPB',d.spb],['Berat Bersih',ton,'Jumlah Janjang di PKS','='],['Bjr','=','No. Trip',d.trip||'-'],['No Kompleks',d.kompleks||'-','No. SPB',d.nospb||'-']].forEach(function(r,i){i+=10;
    sel('A'+i,r[0]);sel('B'+i,':');sel('D'+i,r[2]);sel('E'+i,':');if(i===14)sel('C14','=C13/F13',{n:2},T?ton/T:0);else sel('C'+i,r[1],{w:BR,n:typeof r[1]==='number'});if(i===13)sel('F13','=C28',{n:1},T);else sel('F'+i,r[3],{w:BR,n:typeof r[3]==='number'})});
  var baris=function(r,v,o){o=o||{};var k=function(x){x.k=x.k||1;x.b=x.b||o.b;return x};sel('A'+r,v[0],k({b:o.t,k:v[4]&&2}));sel('B'+r,v[4]||'',k({a:'center',k:v[4]&&3}));sel('C'+r,v[1],k({a:'center',n:o.d||1,w:o.i&&BR,b:o.c}),v[5]);sel('D'+r,v[2],k({a:o.s||'center',n:2}),v[6]);sel('E'+r,'',k({}));sel('F'+r,v[3],k({a:'center'}));if(!v[4])gab('A'+r,'B'+r);gab('D'+r,'E'+r)};
  var kepala=function(r,j,v){sel('A'+r,j,{b:1});r++;['A','C','D','F'].forEach(function(k,i){sel(k+r,v[i]||'',{b:1,f:'D4D3C8',k:1,a:'center'})});['B','E'].forEach(function(k){sel(k+r,'',{b:1,f:'D4D3C8',k:1})});gab('A'+r,'B'+r);gab('D'+r,'E'+r);HT[r]=20};
  var pj=function(v){return T?v/T*100:0},pt=function(v){return ton?v/ton*100:0},P=function(r){return'=IF($C$28=0,0,C'+r+'/$C$28*100)'},Q=function(r){return'=IF($C$13=0,0,C'+r+'/$C$13*100)'};
  var isi=function(r,m,v,t,w){baris(r,[m,v,P(r),t,w,0,pj(v)],{i:1})},jml=function(r,m,f,v,t,o){baris(r,[m,f,P(r),t,'',v,pj(v)],o||{b:1})};
  var ab=d.partheno+d.keras,mt=T-ab-d.mentah-d.kurang-d.lewat-d.jangkos,ut=T-d.ringan-d.berat,J3=['Kategori','Jumlah Janjang','Persentase (%) Jjg/Jjg PKS','Target'];
  kepala(17,'A. Kematangan dan Persentase Berondolan Lepas :',['Golongan'].concat(J3.slice(1)));
  isi(19,'Buah Mentah',d.mentah,'0','*');isi(20,'Buah Kurang Matang',d.kurang,'Max 5%');isi(21,'Buah Matang (Memuaskan)',mt,'Min 85%');isi(22,'Buah Terlalu Matang',d.lewat,'Max 5%');isi(23,'Buah Janjang Kosong',d.jangkos,'Max 1%','**');
  jml(24,'Total Buah Normal','=SUM(C19:C23)',T-ab,'Min 96%');isi(25,'Buah Parthenocarpi',d.partheno,'Max 1%','***');isi(26,'Buah Keras (Hard Bunch)',d.keras,'Max 3%');jml(27,'Total Buah Abnormal','=SUM(C25:C26)',ab,'Max 4%');jml(28,'Grand Total','=C24+C27',T,'Max 100%');
  isi(29,'Buah Putus',d.putus,'');isi(30,'Buah Banci',d.banci,'');isi(31,'Buah Busuk',d.busuk,'');jml(32,'','=SUM(C29:C31)',d.putus+d.banci+d.busuk,'');
  baris(33,['Bjr','=C14','=C14','Kg/Jjg','',T?ton/T:0,T?ton/T:0],{d:2});baris(34,['% Berondolan Lepas','=C50','=D50','7 s/d 12 %','',d.bpks,pt(d.bpks)],{c:1});baris(35,['*,**,*** dikembalikan','Kg','% Berat/TBS',''],{t:1});
  kepala(36,'B. Kerusakan Akibat Hama :',J3);jml(38,'Tidak Rusak','=C28-C39-C40',ut,'Min 95%',{});isi(39,'Kerusakan Ringan',d.ringan,'Max 5%');isi(40,'Kerusakan Berat',d.berat,'0');jml(41,'Total','=SUM(C38:C40)',T,'100',{});
  kepala(42,'C. Perbedaan Jumlah Janjang di SPB dengan Sampling :',J3.slice(0,3));jml(44,'Tercatat di SPB','=F12',d.spb,'',{});jml(45,'Terukur Saat Grading','=C28',T,'',{});jml(46,'Selisih','=C45-C44',T-d.spb,'',{});
  kepala(47,'D. Lain - Lain :',['Kategori','Kg/Potongan/Janjang','Persentase (%) Kg/Netto']);
  baris(49,['Jumlah Berondol di SPB',d.bspb,Q(49),'','',0,pt(d.bspb)],{i:1});baris(50,['Jumlah Berondol di PKS',d.bpks,Q(50),'','',0,pt(d.bpks)],{i:1});baris(51,['Selisih','=C50-C49',Q(51),'','',d.bpks-d.bspb,pt(d.bpks-d.bspb)]);
  isi(52,'Tangkai Panjang',d.tangkai,'');baris(53,['Potongan Tangkai (Bonggol)',d.bonggol,'Potong',''],{i:1,s:'left'});baris(54,['Tangkai Non V-cut',d.vcut,'Janjang',''],{i:1,s:'left'});
  sel('A55','Catatan',{a:'right'});var L=[''];(d.catatan||'-').split(/\s+/).forEach(function(k){var s=(L[L.length-1]+' '+k).trim();if(s.length>74&&L[L.length-1]&&L.length<3)L.push(k);else L[L.length-1]=s});
  [55,56,57].forEach(function(r,i){'CDEF'.split('').forEach(function(k){sel(k+r,k==='C'?L[i]||'':'',{g:1})})});
  // Tanda tangan: nama di atas, jabatan di bawah
  [['A','B','Hormat Kami,'],['C','D','Diperiksa oleh,'],['E','F','Dibuat oleh,']].forEach(function(z,i){var N=(d.ttd||[]).slice(i*2,i*2+2);[[59,z[2],{a:'center'}],[64,N[0]||'',{a:'center',b:1,u:1}],[65,N[1]||'',{a:'center'}]].forEach(function(q){sel(z[0]+q[0],q[1],q[2]);sel(z[1]+q[0],'',q[2]);gab(z[0]+q[0],z[1]+q[0])})});
  var X='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n',NS='http://schemas.openxmlformats.org/',M=NS+'spreadsheetml/2006/main',W=NS+'package/2006/',O=NS+'officeDocument/2006/relationships',K='application/vnd.openxmlformats-officedocument.spreadsheetml.';
  var data=Object.keys(R).map(Number).sort(function(x,y){return x-y}).map(function(r){return'<row r="'+r+'" ht="'+(HT[r]||15)+'" customHeight="1">'+Object.keys(R[r]).sort().map(function(k){return R[r][k]}).join('')+'</row>'}).join('');
  var kol=[26,5,25,25,3,27].map(function(w,i){return'<col min="'+(i+1)+'" max="'+(i+1)+'" width="'+w+'" customWidth="1"/>'}).join(''),grup=function(t,L){return'<'+t+' count="'+L.length+'">'+L.join('')+'</'+t+'>'};
  return jadiZip([['[Content_Types].xml',X+'<Types xmlns="'+W+'content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="'+K+'sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="'+K+'worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="'+K+'styles+xml"/></Types>'],
    ['_rels/.rels',X+'<Relationships xmlns="'+W+'relationships"><Relationship Id="rId1" Type="'+O+'/officeDocument" Target="xl/workbook.xml"/></Relationships>'],
    ['xl/workbook.xml',X+'<workbook xmlns="'+M+'" xmlns:r="'+O+'"><sheets><sheet name="Report Kebun" sheetId="1" r:id="rId1"/></sheets><definedNames><definedName name="_xlnm.Print_Area" localSheetId="0">\'Report Kebun\'!$A$1:$F$65</definedName></definedNames><calcPr calcId="0" fullCalcOnLoad="1"/></workbook>'],
    ['xl/_rels/workbook.xml.rels',X+'<Relationships xmlns="'+W+'relationships"><Relationship Id="rId1" Type="'+O+'/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="'+O+'/styles" Target="styles.xml"/></Relationships>'],
    ['xl/styles.xml',X+'<styleSheet xmlns="'+M+'">'+grup('fonts',FN)+grup('fills',FL)+grup('borders',BD)+'<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>'+grup('cellXfs',XF)+'<cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>'],
    ['xl/worksheets/sheet1.xml',X+'<worksheet xmlns="'+M+'"><sheetPr><pageSetUpPr fitToPage="1"/></sheetPr><sheetViews><sheetView showGridLines="0" workbookViewId="0"/></sheetViews><sheetFormatPr defaultRowHeight="15"/><cols>'+kol+'</cols><sheetData>'+data+'</sheetData><mergeCells count="'+MG.length+'">'+MG.map(function(m){return'<mergeCell ref="'+m+'"/>'}).join('')+'</mergeCells><printOptions horizontalCentered="1"/><pageMargins left="0.4" right="0.4" top="0.4" bottom="0.4" header="0.2" footer="0.2"/><pageSetup paperSize="9" orientation="portrait" fitToWidth="1" fitToHeight="1"/></worksheet>']])}
