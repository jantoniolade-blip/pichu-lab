/* GALOIS LEGACY · álbum de cartas (un libro: una página por pueblo, casi sin texto)
   Las cartas conseguidas se pueden volver doradas respondiendo su pregunta (coleccion/saber.js). */
(function(){'use strict';
var D=window.GALOIS_CAMPINA,A=window.GaloisColeccion,ART=window.GaloisArte;if(!D||!A)return;
var $=function(id){return document.getElementById(id)},esc=function(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
var CATS=D.categorias,RAR=D.rarezas,src={
'1':'https://www.andalucia.org/listing/fuentes-de-andaluc%C3%ADa/20016102/',
'2':'https://en.andalucia.org/listing/roman-towns-of-baetica-seville/21417101/',
'3':'https://www.andalucia.org/listing/ruta-de-las-once-torres-de-%C3%89cija/21482102/',
'4':'https://www.andalucia.org/listing/ruta-de-washington-irving/21470102/',
'5':'https://www.andalucia.org/listing/ruta-de-washington-irving/21470102/',
'6':'https://www.andalucia.org/listing/ruta-de-washington-irving/21470102/',
'7':'https://visitasevilla.es/semana-santa-en-los-barrios/',
'8':'https://www.andalucia.org/listing/ruta-de-washington-irving/21470102/',
'9':'https://en.andalucia.org/listing/roman-towns-of-baetica-seville/21417101/',
'10':'https://visitasevilla.es/basilica-y-murallas-de-la-macarena/'};
var GLIFO={1:'√',2:'÷',3:'±',4:'½',5:'%',6:'x',7:'=',8:'ƒ',9:'x̄',10:'P',11:'▭',12:'m',13:','};
var VISTAS='galoisLegacy.album.vistas.v1',PAG='galoisLegacy.album.pagina';
var pag=1,nuevas=[];
function vistas(){try{var v=JSON.parse(localStorage.getItem(VISTAS)||'{}');return v&&typeof v==='object'?v:{}}catch(e){return {}}}
function marcarVistas(ids){var v=vistas();v[A.activo()]=ids;try{localStorage.setItem(VISTAS,JSON.stringify(v))}catch(e){}}
function art(c){return ART?ART.carta(c):''}
function rev(m){return ART?ART.reverso(m):''}
function datosPerfil(){var db=A.leer();return db.perfiles[A.activo()]||{retos:{},cartas:[]}}
function guardadas(){var p=datosPerfil();return Array.isArray(p.cartas)?p.cartas:[]}
function doradas(){return A.rpg?A.rpg.estado().doradas||[]:[]}
function cartasDe(m){return D.cartas.filter(function(c){return c.mundo===m}).sort(function(a,b){return a.etapa-b.etapa})}

function pintarPueblos(){
 var ids=guardadas(),oro=doradas();
 $('pueblos').innerHTML=D.mundos.map(function(w){var cs=cartasDe(w.id),n=cs.filter(function(c){return ids.indexOf(c.id)>=0}).length,o=cs.filter(function(c){return oro.indexOf(c.id)>=0}).length,nu=cs.some(function(c){return nuevas.indexOf(c.id)>=0});
  return '<button type="button" class="pb'+(n===cs.length?' lleno':'')+(o===cs.length?' oro':'')+'" style="--p:'+Math.round(100*n/cs.length)+'" data-m="'+w.id+'" aria-current="'+(w.id===pag)+'" title="'+esc(w.lugar)+' · '+n+'/'+cs.length+'" aria-label="'+esc(w.lugar)+', '+n+' de '+cs.length+' cartas"><span>'+esc(GLIFO[w.id])+'</span>'+(nu?'<i class="nuevo" aria-hidden="true"></i>':'')+'</button>'}).join('');
 var act=$('pueblos').querySelector('[aria-current="true"]');if(act&&act.scrollIntoView)act.scrollIntoView({block:'nearest',inline:'center'});
}
function pintarPagina(dir){
 var w=D.mundos[pag-1],cs=cartasDe(pag),ids=guardadas(),oro=doradas(),n=cs.filter(function(c){return ids.indexOf(c.id)>=0}).length,o=cs.filter(function(c){return oro.indexOf(c.id)>=0}).length;
 var P=$('pagina');
 P.innerHTML='<div class="p-cab"><span class="p-glifo" aria-hidden="true">'+esc(GLIFO[pag])+'</span><div><h2>'+esc(w.lugar)+'</h2><p>'+esc(w.tema)+'</p></div><span class="p-num">🃏 '+n+' / '+cs.length+'<br>★ '+o+'</span></div>'+
 '<div class="huecos">'+cs.map(function(c){var own=ids.indexOf(c.id)>=0,dor=oro.indexOf(c.id)>=0,nu=nuevas.indexOf(c.id)>=0,sab=own&&!dor&&A.rpg.puedeSaber(c.id);
  if(!own)return '<button type="button" class="hueco falta" data-id="'+c.id+'" aria-label="Carta '+c.etapa+' por descubrir"><span class="marco"><img src="'+rev(c.mundo)+'" alt=""><span class="n" aria-hidden="true">'+c.etapa+'</span></span><span class="nom">?</span></button>';
  return '<button type="button" class="hueco r-'+c.rareza+(dor?' dorada':'')+(nu?' nueva':'')+'" data-id="'+c.id+'" aria-label="'+esc(c.nombre)+(dor?', dorada':'')+'"><span class="marco"><img src="'+art(c)+'" alt="">'+(sab?'<span class="saber" title="¿Sabías que…?" aria-hidden="true">✦</span>':'')+'</span><span class="nom">'+esc(c.nombre)+'</span></button>'}).join('')+'</div>';
 P.classList.remove('gira-sig','gira-ant');if(dir){void P.offsetWidth;P.classList.add(dir>0?'gira-sig':'gira-ant')}
}
function irA(m,dir){pag=((m-1+D.mundos.length)%D.mundos.length)+1;try{localStorage.setItem(PAG,String(pag))}catch(e){}pintarPueblos();pintarPagina(dir)}
function actualizar(){
 var ids=guardadas(),vAntes=vistas()[A.activo()];nuevas=Array.isArray(vAntes)?ids.filter(function(i){return vAntes.indexOf(i)<0}):[];
 $('nCards').textContent=ids.length;$('nCards').nextElementSibling.textContent='/'+D.cartas.length;$('nOro').textContent=doradas().length;
 pintarPueblos();pintarPagina();marcarVistas(ids);
}
function mostrar(id){
 var c=D.cartas.find(function(x){return x.id===id});if(!c)return;var ok=guardadas().indexOf(id)>=0;if(!ok)return;
 var dor=doradas().indexOf(id)>=0,sab=!dor&&A.rpg.puedeSaber(id),w=D.mundos[c.mundo-1];
 $('dialogContent').innerHTML='<div class="ficha"><div class="flip'+(dor?' dorada':'')+'" id="flip" role="button" tabindex="0" aria-label="Girar la carta"><img src="'+art(c)+'" alt="'+esc(c.nombre)+'"><img src="'+rev(c.mundo)+'" alt=""></div>'+
 '<h3>'+esc(c.nombre)+'</h3><div class="chips"><span>'+esc(CATS[c.categoria])+'</span><span>'+esc(RAR[c.rareza])+'</span><span>'+esc(w.lugar)+'</span></div>'+
 '<p class="desc">'+esc(c.descripcion)+'</p>'+
 '<div class="acc">'+(dor?'<span class="estado-oro">★ Dorada</span>':sab?'<button type="button" class="saber" id="bSaber">✦ ¿Sabías que…?</button>':'<span class="estado-espera">✦ ↻ mañana</span>')+(src[String(w.id)]?'<a href="'+src[String(w.id)]+'" target="_blank" rel="noopener noreferrer" title="Conocer el lugar">↗</a>':'')+'</div></div>';
 var f=$('flip');f.onclick=function(){f.classList.toggle('girada')};f.onkeydown=function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();f.click()}};
 var b=$('bSaber');if(b)b.onclick=function(){$('detalle').close();window.GaloisSaber.abrir(c,function(){actualizar();mostrar(id)})};
 $('detalle').showModal();
}
function pintarLogros(){
 if(!A.rpg)return;var e=A.rpg.estado(),pct=Math.round(100*(e.xp-e.xpNivel)/Math.max(1,e.xpSiguiente-e.xpNivel)),L=A.LOGROS||{};
 $('rpg').innerHTML='<span>Nv '+e.nivel+' <span class="barra-xp" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+pct+'" aria-label="Experiencia"><i style="width:'+pct+'%"></i></span></span><span>● '+e.monedas+'</span><span>✦ '+e.logros.length+' / '+Object.keys(L).length+'</span>';
 $('logros').innerHTML=Object.keys(L).map(function(k){var ok=e.logros.indexOf(k)>=0;return '<li class="'+(ok?'ok':'')+'" title="'+esc(L[k].nombre+' · '+L[k].desc)+'" aria-label="'+esc(L[k].nombre+(ok?', conseguido':', pendiente')+'. '+L[k].desc)+'">'+(ok?L[k].icono:'🔒')+'</li>'}).join('');
}
function exportar(){var data=datosPerfil();var out={app:'galoisLegacyColeccion',version:2,perfil:A.activo(),cartas:guardadas(),retos:data.retos||{},rpg:data.rpg||null,flujo:data.flujo||null};var blob=new Blob([JSON.stringify(out,null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='galois-progreso-'+A.activo().replace(/[^a-z0-9-]/gi,'-')+'.json';document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(url)},300)}
function fusionarRPG(p,r){if(!r||typeof r!=='object')return;var m=p.rpg&&typeof p.rpg==='object'?p.rpg:{};
 m.xp=Math.max(+m.xp||0,Math.min(1e6,+r.xp||0));m.monedas=Math.max(+m.monedas||0,Math.min(1e6,+r.monedas||0));
 m.insignias=[...new Set((m.insignias||[]).concat((Array.isArray(r.insignias)?r.insignias:[]).filter(function(x){return x>=1&&x<=D.mundos.length})))];
 var L=A.LOGROS||{};m.logros=[...new Set((m.logros||[]).concat((Array.isArray(r.logros)?r.logros:[]).filter(function(x){return L[x]})))];
 m.aventuras=m.aventuras||{};if(r.aventuras&&typeof r.aventuras==='object')Object.keys(r.aventuras).forEach(function(k){if(/^(1[0-3]|[1-9])-[1-5]$/.test(k)&&r.aventuras[k]&&r.aventuras[k].hecha)m.aventuras[k]={hecha:true,mejor:Math.max(0,+r.aventuras[k].mejor||0),dificultad:String(r.aventuras[k].dificultad||'aventurero').slice(0,12)}});
 m.cofres=m.cofres||{};if(r.cofres&&typeof r.cofres==='object')Object.keys(r.cofres).forEach(function(k){if(k.length<=40)m.cofres[k]=true});
 var known2=new Set(D.cartas.map(function(x){return x.id}));m.doradas=[...new Set((m.doradas||[]).concat((Array.isArray(r.doradas)?r.doradas:[]).filter(function(x){return known2.has(x)})))];if(r.final&&typeof r.final==='object'){var f0=m.final||{};m.final={hecho:!!(f0.hecho||r.final.hecho),verdadero:!!(f0.verdadero||r.final.verdadero),mejor:Math.max(0,Math.min(+f0.mejor||99,+r.final.mejor||99)),veces:Math.max(+f0.veces||0,+r.final.veces||0)}}m.inv=m.inv||{};m.inv.pocion=Math.max(+m.inv.pocion||0,Math.min(99,+(r.inv&&r.inv.pocion)||0));p.rpg=m}
function importar(file){if(!file)return;var r=new FileReader();r.onload=function(){try{var obj=JSON.parse(String(r.result)),known=new Set(D.cartas.map(function(x){return x.id}));if(obj.app!=='galoisLegacyColeccion'||!Array.isArray(obj.cartas))throw Error('Formato incorrecto');var db=A.leer(),key=A.activo(),p=db.perfiles[key]||{retos:{},cartas:[]};p.retos=p.retos||{};p.cartas=[...new Set((p.cartas||[]).concat(obj.cartas.filter(function(x){return known.has(x)})))];if(obj.retos&&typeof obj.retos==='object'){Object.entries(obj.retos).forEach(function(pair){if(!/^(1[0-3]|[1-9])$/.test(pair[0])||!pair[1]||typeof pair[1]!=='object')return;var existing=p.retos[pair[0]]||{};Object.keys(pair[1]).filter(function(k){return k.length<=70}).forEach(function(k){if(pair[1][k]===true)existing[k]=true});p.retos[pair[0]]=existing})}fusionarRPG(p,obj.rpg);fusionarFlujo(p,obj.flujo);db.perfiles[key]=p;localStorage.setItem('galoisLegacy.coleccion.v1',JSON.stringify(db));actualizar();$('feedback').textContent='Progreso importado a '+key+' correctamente.'}catch(e){$('feedback').textContent='No se pudo importar: '+e.message}};r.readAsText(file)}
function fusionarFlujo(p,f){if(!f||typeof f!=='object')return;var m=p.flujo&&typeof p.flujo==='object'?p.flujo:{};
 m.stats=m.stats||{};if(f.stats&&typeof f.stats==='object')Object.keys(f.stats).forEach(function(k){var a=f.stats[k];if(!/^(1[0-3]|[1-9])$/.test(k)||!a||typeof a!=='object')return;if(!m.stats[k]||(+a.i||0)>(+m.stats[k].i||0))m.stats[k]={i:Math.max(0,+a.i||0),a:Math.max(0,+a.a||0),ult:(Array.isArray(a.ult)?a.ult:[]).slice(-20).map(function(x){return x?1:0})}});
 var ids={};m.cuaderno=(Array.isArray(m.cuaderno)?m.cuaderno:[]).concat(Array.isArray(f.cuaderno)?f.cuaderno:[]).filter(function(c){if(!c||typeof c!=='object'||ids[c.id]||!(+c.m>=1&&+c.m<=D.mundos.length))return false;ids[c.id]=1;return true}).map(function(c){return {id:String(c.id).slice(0,60),m:+c.m,e:Math.max(1,Math.min(5,+c.e||1)),fase:+c.fase||0,texto:String(c.texto||'').slice(0,400),respuesta:String(c.respuesta||'').slice(0,80),tuya:String(c.tuya||'').slice(0,60),explicacion:String(c.explicacion||'').slice(0,600),caja:Math.max(0,Math.min(2,+c.caja||0)),prox:+c.prox||Date.now(),fecha:String(c.fecha||'').slice(0,10)}}).slice(0,40);
 var d0=m.diario||{},d1=f.diario||{};m.diario={ultimo:String((d1.ultimo||'')>(d0.ultimo||'')?d1.ultimo:d0.ultimo||'').slice(0,10),racha:Math.max(+d0.racha||0,+d1.racha||0),mejor:Math.max(+d0.mejor||0,+d1.mejor||0)};
 m.mejorCombo=Math.max(+m.mejorCombo||0,+f.mejorCombo||0);m.corregidos=Math.max(+m.corregidos||0,+f.corregidos||0);
 m.voces=[...new Set((m.voces||[]).concat((Array.isArray(f.voces)?f.voces:[]).filter(function(x){return [0,1,4,7,10,13].indexOf(x)>=0})))];p.flujo=m}
$('alias').value=A.activo();$('saveAlias').onclick=function(){A.seleccionar($('alias').value);$('alias').value=A.activo();$('feedback').textContent='✔ '+A.activo();actualizar()};
$('pueblos').addEventListener('click',function(e){var b=e.target.closest('[data-m]');if(b){var m=+b.dataset.m;irA(m,m>pag?1:-1)}});
$('pagina').addEventListener('click',function(e){var b=e.target.closest('[data-id]');if(b)mostrar(b.dataset.id)});
$('ant').onclick=function(){irA(pag-1,-1)};$('sig').onclick=function(){irA(pag+1,1)};
addEventListener('keydown',function(e){if(document.querySelector('dialog[open]')||/INPUT/.test(e.target.tagName))return;if(e.key==='ArrowLeft')irA(pag-1,-1);if(e.key==='ArrowRight')irA(pag+1,1)});
(function(){var x0=null;$('pagina').addEventListener('touchstart',function(e){x0=e.touches[0].clientX},{passive:true});$('pagina').addEventListener('touchend',function(e){if(x0==null)return;var dx=e.changedTouches[0].clientX-x0;x0=null;if(Math.abs(dx)>60)irA(pag+(dx<0?1:-1),dx<0?1:-1)})})();
$('close').onclick=function(){$('detalle').close()};
document.querySelectorAll('[data-cierra]').forEach(function(b){b.onclick=function(){b.closest('dialog').close()}});
$('bAjustes').onclick=function(){$('feedback').textContent='';$('ajustes').showModal()};
$('bLogros').onclick=function(){pintarLogros();$('dLogros').showModal()};
$('export').onclick=exportar;$('importFile').addEventListener('change',function(e){importar(e.target.files[0]);e.target.value=''});
// página inicial: la del pueblo con cartas nuevas, si no la última vista
(function(){var ids=guardadas(),vAntes=vistas()[A.activo()],nu=Array.isArray(vAntes)?ids.filter(function(i){return vAntes.indexOf(i)<0}):[];var c=nu.length&&D.cartas.find(function(x){return x.id===nu[nu.length-1]});var g=0;try{g=+localStorage.getItem(PAG)||0}catch(e){}pag=c?c.mundo:(g>=1&&g<=D.mundos.length?g:1)})();
actualizar();
if(ART&&ART.precargar)ART.precargar().then(function(){if(Object.keys((window.GALOIS_IMAGENES||{}).cartas||{}).length)pintarPagina()});
window.__Album={irA:irA,mostrar:mostrar};
})();
