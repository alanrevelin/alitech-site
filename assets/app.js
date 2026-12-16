

(function(){
var views=document.querySelectorAll('.view'),nav=document.getElementById('nav');
function route(){var h=location.hash.slice(1),el=h?document.getElementById(decodeURIComponent(h)):null;if(el)el.scrollIntoView();nav.classList.remove('open')}route();

var STUB={addEventListener:function(){},classList:{add:function(){},remove:function(){},toggle:function(){}},style:{},value:'',innerHTML:'',textContent:'',setAttribute:function(){},querySelector:function(){return STUB},querySelectorAll:function(){return []}};function $(i){return document.getElementById(i)||STUB}
function brl(v){return v.toLocaleString('pt-BR',{style:'currency',currency:'BRL'})}
function hm(m){m=Math.round(m);return Math.floor(m/60)+'h'+String(m%60).padStart(2,'0')}
$('t1').addEventListener('submit',function(e){
  e.preventDefault();
  var a=$('h1a').value.split(':'),b=$('h1b').value.split(':'),s=+a[0]*60+ +a[1],f=+b[0]*60+ +b[1],br=+$('h1i').value||0,d=+$('h1d').value||1;
  if(f<=s)f+=1440;
  var tot=Math.max(0,f-s-br),n=0;
  [[0,300],[1320,1740],[2760,3180]].forEach(function(w){n+=Math.max(0,Math.min(f,w[1])-Math.max(s,w[0]))});
  var r=$('r1');r.hidden=false;
  r.innerHTML='<p>Por dia: <strong>'+hm(tot)+'</strong></p><p>No período ('+d+' dia'+(d>1?'s':'')+'): <strong>'+hm(tot*d)+'</strong></p><p>Em horário noturno (por dia): '+hm(n)+' = '+hm(n*60/52.5)+' em horas noturnas reduzidas (52min30s)</p>';
});
$('t2').addEventListener('submit',function(e){
  e.preventDefault();
  var v=(+$('he_s').value)/(+$('he_j').value||220),a=+$('he_a').value||0,b=+$('he_b').value||0,t1=v*1.5*a,t2=v*2*b;
  var r=$('r2');r.hidden=false;
  r.innerHTML='<p>Valor da hora normal: '+brl(v)+'</p><p>Extras a 50%: '+brl(t1)+'</p><p>Extras a 100%: '+brl(t2)+'</p><p>Total de horas extras: <strong>'+brl(t1+t2)+'</strong></p>';
});
$('t3').addEventListener('submit',function(e){
  e.preventDefault();
  var m=$('es_m').value.split('-'),y=+m[0],mo=+m[1]-1,n=new Date(y,mo+1,0).getDate(),first=new Date(y,mo,1).getDay(),w=0,o=0,g='';
  ['D','S','T','Q','Q','S','S'].forEach(function(x){g+='<div class="h">'+x+'</div>'});
  for(var i=0;i<first;i++)g+='<div style="border:0;background:none"></div>';
  for(var k=1;k<=n;k++){var dw=new Date(y,mo,k).getDay();if(dw===0||dw===6){o++;g+='<div class="off">'+k+'</div>'}else{w++;g+='<div>'+k+'</div>'}}
  var h=+$('es_h').value||8.8,r=$('r3');r.hidden=false;
  r.innerHTML='<p>Dias de trabalho: <strong>'+w+'</strong> · Folgas (sáb. e dom.): <strong>'+o+'</strong></p><p>Total de horas no mês: <strong>'+hm(w*h*60)+'</strong></p><div class="cal">'+g+'</div>';
});

function inss(b){var f=[[1621,.075],[2902.84,.09],[4354.27,.12],[8475.55,.14]],t=0,p=0;b=Math.min(b,8475.55);f.forEach(function(x){if(b>p){t+=(Math.min(b,x[0])-p)*x[1]}p=x[0]});return t}
function irrf(g,i,dep){var base=g-Math.max(i+dep*189.59,607.20),t;
  if(base<=2428.80)t=0;else if(base<=2826.65)t=base*.075-182.16;else if(base<=3751.05)t=base*.15-394.16;else if(base<=4664.68)t=base*.225-675.49;else t=base*.275-908.73;
  t=Math.max(0,t);var red=0;if(g<=5000)red=t;else if(g<=7350)red=Math.max(0,978.62-0.133145*g);return Math.max(0,t-red)}
function L(a,b,t){return '<div class="l'+(t?' t':'')+'"><span>'+a+'</span><span>'+b+'</span></div>'}
function show(id,html,note){var r=$(id);r.hidden=false;r.innerHTML='<div class="out">'+html+'</div>'+(note?'<p class="note" style="margin:10px 0 0">'+note+'</p>':'')}
var TAB='Tabelas de INSS e IRRF de 2026. Estimativa para apoio.';
$('f-ferias').addEventListener('submit',function(e){e.preventDefault();
  var base=(+$('fe_s').value)+(+$('fe_v').value||0),d=+$('fe_d').value,dep=+$('fe_dep').value||0,ab=d===20;
  var fer=base/30*d,terco=fer/3,trib=fer+terco,i=inss(trib),ir=irrf(trib,i,dep),abv=ab?base/30*10:0,abt=abv/3;
  var bruto=trib+abv+abt,liq=bruto-i-ir;
  show('r_fe',L('Férias ('+d+' dias)',brl(fer))+L('1/3 constitucional',brl(terco))+(ab?L('Abono pecuniário (10 dias)',brl(abv))+L('1/3 do abono',brl(abt)):'')+L('Total bruto',brl(bruto))+L('INSS','- '+brl(i))+L('IRRF','- '+brl(ir))+L('Valor líquido',brl(liq),1),TAB+' O abono não sofre desconto de INSS e IRRF.')});
$('f-13-salario').addEventListener('submit',function(e){e.preventDefault();
  var base=(+$('d_s').value)+(+$('d_v').value||0),m=+$('d_m').value,dep=+$('d_dep').value||0;
  var tot=base*m/12,p1=tot/2,i=inss(tot),ir=irrf(tot,i,dep),p2=tot-i-ir-p1;
  show('r_d13',L('13º bruto ('+m+'/12)',brl(tot))+L('1ª parcela (sem descontos)',brl(p1))+L('INSS','- '+brl(i))+L('IRRF','- '+brl(ir))+L('2ª parcela líquida',brl(p2),1)+L('Total líquido do 13º',brl(p1+p2)),TAB+' O INSS e o IRRF são descontados na 2ª parcela.')});
$('f-salario-liquido').addEventListener('submit',function(e){e.preventDefault();
  var g=+$('sl_s').value,dep=+$('sl_dep').value||0,o=+$('sl_o').value||0,i=inss(g),ir=irrf(g,i,dep);
  show('r_sl',L('Salário bruto',brl(g))+L('INSS','- '+brl(i))+L('IRRF','- '+brl(ir))+(o?L('Outros descontos','- '+brl(o)):'')+L('Salário líquido',brl(g-i-ir-o),1)+L('FGTS do empregador (8%)',brl(g*.08)),TAB+' O FGTS é depositado pela empresa e não reduz o salário.')});
function pd(v){var p=v.split('-');return new Date(+p[0],+p[1]-1,+p[2])}
$('f-rescisao').addEventListener('submit',function(e){e.preventDefault();
  var t=$('rs_t').value,ad=pd($('rs_a').value),dm=pd($('rs_d').value),s=+$('rs_s').value,fg=+$('rs_f').value||0,ind=$('rs_av').value==='ind';
  if(dm<=ad){show('r_rs','<p>A data de desligamento precisa ser depois da admissão.</p>');return}
  var anos=dm.getFullYear()-ad.getFullYear();if(dm.getMonth()<ad.getMonth()||(dm.getMonth()===ad.getMonth()&&dm.getDate()<ad.getDate()))anos--;
  var avd=Math.min(90,30+3*Math.max(0,anos)),usaAviso=(t==='sjc'||t==='acd')&&ind;
  var fim=new Date(dm.getTime());if(usaAviso)fim.setDate(fim.getDate()+avd);
  var saldo=s/30*dm.getDate(),aviso=0;
  if(usaAviso)aviso=s/30*avd*(t==='acd'?0.5:1);
  var ini=(ad.getFullYear()===fim.getFullYear())?ad.getMonth()+(ad.getDate()>15?1:0):0,
      fimM=fim.getFullYear()>dm.getFullYear()?11:fim.getMonth()-(fim.getDate()<15?1:0);
  var avos13=Math.max(0,Math.min(12,fimM-ini+1)),d13=s/12*avos13;
  var an=new Date(ad.getTime());an.setFullYear(fim.getFullYear());if(an>fim)an.setFullYear(fim.getFullYear()-1);
  var meses=(fim.getFullYear()-an.getFullYear())*12+fim.getMonth()-an.getMonth(),dias=fim.getDate()-an.getDate();
  if(dias<0){meses--;}
  var avosF=Math.max(0,Math.min(12,meses+((dias<0?dias+30:dias)>=15?1:0))),fp=s/12*avosF,fpt=fp/3;
  var fv=$('rs_v').checked?s:0,fvt=fv/3,multa=t==='sjc'?fg*.4:(t==='acd'?fg*.2:0);
  var tot=saldo+aviso+d13+fp+fpt+fv+fvt+multa;
  show('r_rs',L('Saldo de salário ('+dm.getDate()+' dias)',brl(saldo))+(usaAviso?L('Aviso prévio indenizado ('+avd+' dias)',brl(aviso)):'')+L('13º proporcional ('+avos13+'/12)',brl(d13))+L('Férias proporcionais ('+avosF+'/12)',brl(fp))+L('1/3 das férias proporcionais',brl(fpt))+(fv?L('Férias vencidas',brl(fv))+L('1/3 das férias vencidas',brl(fvt)):'')+(multa?L('Multa do FGTS ('+(t==='sjc'?'40':'20')+'%)',brl(multa)):'')+L('Total estimado (bruto)',brl(tot),1),
   'Estimativa. Não inclui descontos de INSS e imposto de renda, nem o saldo de FGTS do mês da rescisão. O aviso prévio indenizado projeta o tempo de serviço para 13º e férias. Confira com o departamento pessoal.')});
function ext(v){var u=['','um','dois','três','quatro','cinco','seis','sete','oito','nove','dez','onze','doze','treze','quatorze','quinze','dezesseis','dezessete','dezoito','dezenove'],dz=['','','vinte','trinta','quarenta','cinquenta','sessenta','setenta','oitenta','noventa'],ct=['','cento','duzentos','trezentos','quatrocentos','quinhentos','seiscentos','setecentos','oitocentos','novecentos'];
  function g(n){if(n===100)return'cem';var a=[],x=Math.floor(n/100),r=n%100;if(x)a.push(ct[x]);if(r){if(r<20)a.push(u[r]);else{var o=r%10;a.push(o?dz[Math.floor(r/10)]+' e '+u[o]:dz[Math.floor(r/10)])}}return a.join(' e ')}
  function num(n){if(n===0)return'zero';var p=[],b=Math.floor(n/1e6),m=Math.floor(n%1e6/1e3),r=n%1e3;if(b)p.push(g(b)+(b>1?' milhões':' milhão'));if(m)p.push(m===1?'mil':g(m)+' mil');if(r)p.push(g(r));var out=p[0];for(var i=1;i<p.length;i++){var last=i===p.length-1,small=r<100||r%100===0;out+=(last&&small?' e ':' ')+p[i]}return out}
  var reais=Math.floor(v+1e-9),c=Math.round((v-reais)*100),t='';
  if(reais)t=num(reais)+(reais===1?' real':' reais');if(c)t+=(t?' e ':'')+g(c)+(c===1?' centavo':' centavos');return t||'zero'}
$('f-recibo').addEventListener('submit',function(e){e.preventDefault();
  var v=+$('rc_v').value,dt=$('rc_dt').value?pd($('rc_dt').value):new Date(),c=$('rc_c').value;
  var ds=dt.toLocaleDateString('pt-BR',{day:'numeric',month:'long',year:'numeric'});
  function esc(x){return String(x).replace(/[&<>]/g,function(m){return{'&':'&amp;','<':'&lt;','>':'&gt;'}[m]})}
  var o=$('rc_out');o.hidden=false;
  o.innerHTML='<h3>RECIBO</h3><p><b>Valor: '+brl(v)+'</b></p><p>Recebi de <b>'+esc($('rc_p').value)+'</b> a importância de <b>'+brl(v)+'</b> ('+ext(v)+'), referente a '+esc($('rc_ref').value)+', pelo que dou plena e geral quitação.</p><p>'+(c?esc(c)+', ':'')+ds+'.</p><div class="sig">'+esc($('rc_r').value)+'</div>';
  $('rc_btn').hidden=false});
$('rc_print').addEventListener('click',function(){try{window.print()}catch(e){}});
})();


(function(){
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var tb=document.getElementById('tbx');if(tb)tb.addEventListener('click',function(){document.getElementById('topbar').style.display='none'});
  var nv=document.getElementById('nav'),ov=document.getElementById('ov'),mb=document.getElementById('menu');
  function tg(o){nv.classList.toggle('open',o);ov.classList.toggle('on',o);mb.textContent=o?'×':'☰'}
  mb.addEventListener('click',function(){tg(!nv.classList.contains('open'))});ov.addEventListener('click',function(){tg(false)});
  nv.addEventListener('click',function(e){if(e.target.closest('a'))tg(false)});window.addEventListener('hashchange',function(){tg(false)});
  // modal
  var md=document.getElementById('modal');function cm(){md.hidden=true}
  document.addEventListener('click',function(e){var a=e.target.closest('a.btn');if(a&&a.textContent.trim()==='Falar com especialista'){e.preventDefault();md.hidden=false}});
  document.getElementById('mx').addEventListener('click',cm);md.addEventListener('click',function(e){if(e.target===md)cm()});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')cm()});
  // abas antigas
  document.querySelectorAll('.tab').forEach(function(b){b.addEventListener('click',function(){
    document.querySelectorAll('.tab').forEach(function(x){x.setAttribute('aria-selected',x===b)});
    document.querySelectorAll('.tpanel').forEach(function(x){x.classList.toggle('on',x.id==='tp-'+b.dataset.tab)})})});
  // formulários -> WhatsApp
  function lead(id,intro){var form=document.getElementById(id);if(!form)return;
    form.addEventListener('submit',function(e){e.preventDefault();
      var lab={n:'Nome',e:'Empresa',t:'Telefone',m:'Mensagem'},msg=intro,d=new FormData(form);
      d.forEach(function(v,k){if(v)msg+='\n'+(lab[k]||k)+': '+v});
      var box=form.nextElementSibling;if(!box||!box.classList.contains('sent')){box=document.createElement('div');box.className='sent';form.parentNode.insertBefore(box,form.nextSibling)}
      box.innerHTML='<h3>Falta só um passo</h3><p>Toque no botão para enviar sua mensagem pelo WhatsApp. Se preferir, escreva para <b>suporte@alitechgpa.com.br</b> ou ligue para <b>(14) 3333-3203</b>.</p><p><a class="btn" target="_blank" rel="noopener" href="https://wa.me/551433333203?text='+encodeURIComponent(msg)+'">Enviar pelo WhatsApp</a></p><p><button type="button" class="btn ghost" data-back>Corrigir dados</button></p>';
      form.hidden=true;box.hidden=false;
      box.querySelector('[data-back]').addEventListener('click',function(){form.hidden=false;box.hidden=true})})}
  lead('f','Olá! Gostaria de uma proposta da Alitech.');lead('tf','Olá! Quero testar um sistema de ponto da Alitech.');lead('mf','Olá! Gostaria de falar com um especialista da Alitech.');
  // SEO por rota: título e descrição
  var SEO={"inicio": ["Alitech | Sistema de Ponto, Relógio de Ponto e Controle de Acesso", "Sistema de ponto online, relógio de ponto biométrico e facial, controle de acesso e catraca. RHiD, iPonto Plus e EzPoint com instalação e suporte. Teste grátis."], "rhid": ["RHiD: sistema de ponto em nuvem para relógios Control iD | Alitech", "RHiD é o sistema de ponto em nuvem da Control iD. Banco de horas, regras de cálculo, aplicativo e integração com relógio de ponto. Teste grátis com a Alitech."], "iponto-plus": ["iPonto Plus: sistema de ponto, escalas e banco de horas | Alitech", "iPonto Plus e iPonto Web Connect: sistema de ponto com escalas, banco de horas, horas extras e registro pelo celular. Teste grátis com a Alitech."], "ezpoint": ["EzPoint Web: ponto online e assinatura digital do espelho | Alitech", "EzPoint Web é um sistema de ponto online com controle de horários, horas extras e assinatura digital do espelho de ponto, sem papel. Teste grátis."], "icontrol": ["iControl: controle de acesso para condomínios e empresas | Alitech", "Controle de acesso para condomínios e empresas: moradores, visitantes e prestadores, com catraca, cancela, facial e biometria. Peça uma demonstração."], "idsecure": ["iDSecure: software de controle de acesso | Alitech", "iDSecure é um software de controle de acesso com regras por grupo, horário e tipo de pessoa, para catracas e leitores faciais. Peça uma demonstração."], "ifitness": ["iFitness: sistema para academias com catraca | Alitech", "Sistema para academia: cadastro de alunos, planos, mensalidades e acesso pela catraca com facial, biometria ou cartão. Peça uma demonstração."], "school-control": ["School Control: controle de entrada de alunos em escolas | Alitech", "Controle de acesso escolar com catraca e aplicativo que avisa os pais quando o filho entra ou sai da escola. Peça uma demonstração."], "docaccess": ["DocAccess: gestão de documentos de terceiros em obras | Alitech", "Gestão de documentos de equipes e terceiros em obras, ligada à catraca: só entra quem está com a documentação em dia. Peça uma demonstração."], "consultoria-de-ponto": ["Consultoria de ponto para o RH | Alitech", "Consultoria de ponto: a Alitech auxilia o RH na configuração de jornadas, escalas, banco de horas e no fechamento da folha de ponto."], "manutencao": ["Manutenção de relógio de ponto e controle de acesso | Alitech", "Manutenção de relógio de ponto, catraca e leitores, com planos de manutenção preventiva para a sua operação nunca parar. Control iD, DIMEP, Topdata, EVO e Henry."], "suporte-tecnico": ["Suporte técnico de sistema de ponto | Alitech", "Suporte técnico para sistema de ponto e controle de acesso, por telefone e WhatsApp (14) 3333-3203."], "controle-de-acesso": ["Catraca expedidora de comanda e controle de acesso | Alitech", "Catraca expedidora de comanda para restaurantes e postos, e equipamentos de controle de acesso com instalação e suporte da Alitech."], "rh-central": ["RH Central: calculadoras e artigos sobre ponto e acesso | Alitech", "Calculadoras gratuitas de horas extras, férias, 13º salário, rescisão e INSS, e artigos sobre ponto, escala 5x2 e controle de acesso."], "artigos": ["Artigos sobre ponto, escala 5x2 e controle de acesso | Alitech", "Artigos do RH Central: fim da escala 6x1, Portaria 671, banco de horas, fechamento da folha de ponto e controle de acesso."], "contato": ["Contato e proposta | Alitech", "Fale com a Alitech pelo telefone e WhatsApp (14) 3333-3203 ou pelo e-mail suporte@alitechgpa.com.br e peça uma proposta."], "teste": ["Teste grátis de sistema de ponto | Alitech", "Peça o teste grátis do sistema de ponto da Alitech e veja o RHiD, o iPonto Plus ou o EzPoint funcionando na sua rotina."]};
  function seo(){var h=(location.hash||'#inicio').slice(1)||'inicio';var s=SEO[h];
    if(!s&&h.indexOf('artigo-')===0){var t=document.querySelector('#v-'+h+' h1');if(t)s=[t.textContent.trim()+' | Alitech','Artigo do RH Central da Alitech sobre ponto e controle de acesso: '+t.textContent.trim()+'.']}
    if(!s)s=SEO.inicio;document.title=s[0];var m=document.querySelector('meta[name=description]');if(m)m.setAttribute('content',s[1])}
  
  // pop-up de teste grátis
  var tp=document.getElementById('tpop');function ctp(){tp.hidden=true}function otp(){tp.hidden=false;try{sessionStorage.setItem('tpop','1')}catch(x){}var f=tp.querySelector('select');if(f)setTimeout(function(){f.focus()},50)}
  document.addEventListener('click',function(e){var a=e.target.closest('a[href="/teste/"]');if(a&&!a.closest('#v-teste')){e.preventDefault();otp()}});
  document.getElementById('tpx').addEventListener('click',ctp);tp.addEventListener('click',function(e){if(e.target===tp)ctp()});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')ctp()});
  lead('pf','Olá! Quero testar um sistema de ponto da Alitech.');
  var seen=false;try{seen=sessionStorage.getItem('tpop')}catch(x){}
  if(!seen&&!/^\/(teste|contato)\//.test(location.pathname))setTimeout(function(){if(md.hidden)otp()},5000);
  // terminal da home
  var people=[['Ana Paula','08:02'],['Carlos Mendes','08:05'],['Juliana Rocha','08:07']],pi=0,tr=document.getElementById('tres');
  if(tr&&!reduce){setInterval(function(){tr.classList.add('scan');document.getElementById('tnm').textContent='Identificando...';document.getElementById('tst').textContent='lendo o rosto';
    setTimeout(function(){pi=(pi+1)%people.length;tr.classList.remove('scan');document.getElementById('tnm').textContent=people[pi][0];document.getElementById('tst').textContent='Ponto registrado às '+people[pi][1];document.getElementById('tclk').textContent=people[pi][1]},1300)},4200)}
  // seletor
  var R={ponto:['Para controlar o ponto, estes são os sistemas','rhid','iponto-plus','ezpoint'],
    empresa:['Para controlar a entrada na empresa','idsecure','icontrol'],
    condo:['Para organizar a portaria do condomínio','icontrol','idsecure'],
    academia:['Para gerir alunos e catraca','ifitness'],
    comanda:['Para comandas, a solução é a catraca expedidora','#controle-de-acesso']};
  var INFO={'rhid':['RHiD','#0E7C86','Ponto em nuvem para relógios Control iD'],'iponto-plus':['iPonto Plus','#1F5FE0','Escalas, banco de horas e registro pelo celular'],'ezpoint':['EzPoint','#D9480F','Ponto simples, do registro ao fechamento'],'icontrol':['iControl','#6D3AD6','Portaria de condomínios e empresas'],'idsecure':['iDSecure','#C2255C','Regras de acesso para pessoas e veículos'],'ifitness':['iFitness','#4C9A0A','Alunos, planos e catraca da academia']};
  var o2=document.getElementById('out2');
  function pick(k){var r=R[k],h='<h3>'+r[0]+'</h3>';
    if(r[1].charAt(0)==='#'){h+='<a class="rec" href="#controle-de-acesso" style="--c:#0A58D6"><i></i><div><b>Catraca expedidora de comanda</b><span>Feita para restaurantes e postos de combustível. Veja como funciona.</span></div><svg class="i"><use href="#i-arrow"/></svg></a>'}
    else for(var i=1;i<r.length;i++){var f=INFO[r[i]];h+='<a class="rec" href="#'+r[i]+'" style="--c:'+f[1]+'"><i></i><div><b>'+f[0]+'</b><span>'+f[2]+'</span></div><svg class="i"><use href="#i-arrow"/></svg></a>'}
    o2.innerHTML=h;o2.classList.remove('flash');void o2.offsetWidth;o2.classList.add('flash')}
  if(o2){pick('ponto');document.querySelectorAll('#opts .opt').forEach(function(b){b.addEventListener('click',function(){document.querySelectorAll('#opts .opt').forEach(function(x){x.setAttribute('aria-pressed',x===b)});pick(b.dataset.o)})})}
  // passo a passo das páginas de sistema
  document.querySelectorAll('[data-how]').forEach(function(box){
    var bs=box.querySelectorAll('.stp button'),sc=box.querySelectorAll('.sc'),dt=box.querySelectorAll('.dots i'),cur=0,tm=null,vis=false,hov=false;
    function set(n){cur=n;bs.forEach(function(b,i){b.classList.toggle('on',i===n)});sc.forEach(function(s,i){s.classList.toggle('on',i===n)});dt.forEach(function(s,i){s.classList.toggle('on',i===n)})}
    function play(){clearInterval(tm);if(reduce||!vis||hov)return;tm=setInterval(function(){set((cur+1)%bs.length)},3400)}
    bs.forEach(function(b,i){b.addEventListener('click',function(){set(i);play()})});
    box.addEventListener('mouseenter',function(){hov=true;clearInterval(tm)});box.addEventListener('mouseleave',function(){hov=false;play()});
    if('IntersectionObserver' in window)new IntersectionObserver(function(es){vis=es[0].isIntersecting;play()},{threshold:.3}).observe(box)});
})();

