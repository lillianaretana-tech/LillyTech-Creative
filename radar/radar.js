const RADAR_DATA = {
  "events": [
    [
      "2027-02-14",
      "San Valentín",
      45,
      "Regalos para parejas y amistad",
      "Parejas",
      "Taza, corazón, retablo",
      "Retratos personalizados y mensajes de amistad"
    ],
    [
      "2027-03-01",
      "Regreso a clases (MEP)",
      55,
      "Identificación y organización escolar",
      "Escolar",
      "Botella, bolso, cartuchera",
      "Colección por nombre, color e intereses",
      "https://www.mep.go.cr/noticias/mep-publica-calendario-escolar-2027-curso-lectivo-iniciara-1o-marzo"
    ],
    [
      "2027-03-08",
      "Día de la Mujer",
      35,
      "Reconocimiento y mensajes de inspiración",
      "Inspiración",
      "Taza, bolso, retablo",
      "Diseños botánicos y mensajes de reconocimiento"
    ],
    [
      "2027-04-23",
      "Día del Libro",
      30,
      "Lectura y regalos para lectores",
      "Geek y manga",
      "Taza, bolso, separador sublimable",
      "Ilustración original y frases de lectura"
    ],
    [
      "2027-06-20",
      "Día del Padre",
      45,
      "Regalos familiares y hobbies",
      "Familia",
      "Taza, retablo, llavero",
      "Fotos, deportes y frases familiares"
    ],
    [
      "2027-08-15",
      "Día de la Madre",
      55,
      "Recuerdos y fotos familiares",
      "Familia",
      "Corazón, retablo, taza",
      "Colección floral y retratos familiares"
    ],
    [
      "2027-09-09",
      "Día de la Niñez",
      40,
      "Personalización infantil",
      "Escolar",
      "Botella, bolso, camiseta",
      "Animales, espacio y aventuras originales"
    ],
    [
      "2027-10-31",
      "Halloween",
      35,
      "Diseños de temporada",
      "Geek y manga",
      "Taza, camiseta, bolso",
      "Calabazas y criaturas originales"
    ],
    [
      "2027-11-30",
      "Cierre escolar y graduaciones",
      45,
      "Reconocimiento y recuerdos",
      "Escolar",
      "Retablo, taza, llavero",
      "Nombres, generación y dedicatorias"
    ],
    [
      "2027-12-25",
      "Navidad",
      60,
      "Regalos familiares y corporativos",
      "Familia",
      "Taza, corazón, retablo",
      "Navidad tropical, fotos y dedicatorias"
    ]
  ],
  "ideas": [
    [
      "Parejas",
      "Taza",
      "Dúo de tazas: mi persona favorita",
      "Dos diseños complementarios con iniciales, líneas y corazones pequeños",
      "Rosa arcilla, vino y crema",
      "San Valentín"
    ],
    [
      "Parejas",
      "Corazón",
      "Nuestro recuerdo favorito",
      "Foto de pareja, fecha y dedicatoria breve",
      "Granate, rosa suave y dorado",
      "San Valentín"
    ],
    [
      "Parejas",
      "Retablo",
      "Mapa de nuestra historia",
      "Composición de lugares, fechas y pequeñas ilustraciones simbólicas",
      "Azul noche, arena, blanco",
      "San Valentín"
    ],
    [
      "Escolar",
      "Botella",
      "Mi nombre, mi aventura",
      "Nombre grande con dinosaurios o planetas originales",
      "Turquesa, amarillo, violeta",
      "Regreso a clases (MEP)"
    ],
    [
      "Escolar",
      "Bolso",
      "Exploradora de ideas",
      "Nombre y criaturas del bosque ilustradas",
      "Verde, lila y crema",
      "Regreso a clases (MEP)"
    ],
    [
      "Escolar",
      "Cartuchera",
      "Mi colección escolar",
      "Patrones de frutas, libros o robots originales y nombre",
      "Coral, azul, menta",
      "Regreso a clases (MEP)"
    ],
    [
      "Geek y manga",
      "Taza",
      "Guerrero de la luna",
      "Personaje original con vestuario propio, luna y bosque; sin franquicias",
      "Negro, índigo, dorado",
      "Todo el año"
    ],
    [
      "Geek y manga",
      "Camiseta",
      "Academia de criaturas cósmicas",
      "Criaturas originales estilo manga con insignias inventadas",
      "Lavanda, azul noche, coral",
      "Todo el año"
    ],
    [
      "Geek y manga",
      "Bolso",
      "Club de lectores manga",
      "Viñetas abstractas, líneas cinéticas y tipografía propia",
      "Blanco, negro y rojo",
      "Día del Libro"
    ],
    [
      "Mascotas",
      "Taza",
      "Bruno y compañía",
      "Retrato propio de mascota con nombre y huellas",
      "Arena, verde salvia, chocolate",
      "Todo el año"
    ],
    [
      "Mascotas",
      "Corazón",
      "Siempre en mi corazón",
      "Fotografía autorizada, huellas discretas y nombre",
      "Crema, rosa viejo y cobre",
      "Todo el año"
    ],
    [
      "Mascotas",
      "Retablo",
      "Mi mejor amigo",
      "Retrato de mascota en marco botánico",
      "Verde bosque, beige, marfil",
      "Todo el año"
    ],
    [
      "Familia",
      "Retablo",
      "Nuestra historia en una foto",
      "Foto familiar autorizada y dedicatoria",
      "Arena, verde y dorado",
      "Día de la Madre"
    ],
    [
      "Familia",
      "Corazón",
      "Mamá, mi hogar",
      "Botánica delicada, nombre y foto",
      "Malva, crema y verde",
      "Día de la Madre"
    ],
    [
      "Familia",
      "Taza",
      "Papá, mi compañero de aventuras",
      "Montañas, café y nombre personalizado",
      "Azul petróleo, nogal, crema",
      "Día del Padre"
    ],
    [
      "Corporativo",
      "Taza",
      "Bienvenida al equipo",
      "Logo autorizado, nombre y fecha de ingreso",
      "Colores de marca",
      "Todo el año"
    ],
    [
      "Corporativo",
      "Botella",
      "Kit de identidad empresarial",
      "Logo autorizado y nombre del colaborador",
      "Azul, acero y blanco",
      "Todo el año"
    ],
    [
      "Corporativo",
      "Retablo",
      "Gracias por tu compromiso",
      "Reconocimiento por aniversario de servicio",
      "Azul oscuro, marfil y dorado",
      "Todo el año"
    ],
    [
      "Inspiración",
      "Taza",
      "Un nuevo comienzo",
      "Mensaje original con amanecer y formas suaves",
      "Terracota, crema, dorado",
      "Todo el año"
    ],
    [
      "Inspiración",
      "Bolso",
      "Florezco a mi ritmo",
      "Ilustraciones florales originales y frase breve",
      "Verde oliva, rosa, arena",
      "Día de la Mujer"
    ],
    [
      "Inspiración",
      "Retablo",
      "Mi momento es ahora",
      "Frase original y paisaje de horizonte tropical",
      "Azul petróleo, coral, dorado",
      "Todo el año"
    ]
  ],
  "sources": [
    [
      "Oferta local",
      "Tienda de Regalos Monarca",
      "Ofrece tazas, termos, llaveros, cojines y personalización con foto o nombre. Esto muestra oferta existente, no ventas comprobadas.",
      "https://tiendaderegalosmonarca.com/",
      "Familia",
      "Taza"
    ],
    [
      "Oferta local",
      "Impresión Total",
      "Muestra jarras y botellas personalizadas para clientes empresariales. Útil para contrastar regalos corporativos.",
      "https://impresion-total.com/jarras-y-botellas/",
      "Corporativo",
      "Botella"
    ],
    [
      "Oferta local",
      "UNIPRO",
      "Tiene una botella sublimable que puede servir para evaluar materiales y formatos escolares o corporativos.",
      "https://uniprocr.com/producto/botella-con-boton-750ml-sublimable/",
      "Escolar",
      "Botella"
    ],
    [
      "Calendario oficial",
      "MEP 2027",
      "El curso lectivo comienza el 1 de marzo. Conviene preparar muestras escolares en enero y febrero.",
      "https://www.mep.go.cr/noticias/mep-publica-calendario-escolar-2027-curso-lectivo-iniciara-1o-marzo",
      "Escolar",
      "Botella"
    ],
    [
      "Oferta local",
      "WhatASheet",
      "Presenta productos personalizados de cultura pop. Investigar el público con diseños propios, sin usar personajes ni logos protegidos sin licencia.",
      "https://www.whatasheet.com/",
      "Geek y manga",
      "Taza"
    ]
  ],
  "samples": [
    [
      "Taza",
      4
    ],
    [
      "Corazón",
      2
    ],
    [
      "Retablo",
      2
    ],
    [
      "Camiseta",
      2
    ],
    [
      "Bolso",
      2
    ],
    [
      "Llavero",
      4
    ],
    [
      "Almohadón",
      1
    ]
  ]
};
export function mountRadar(root,request) {
 const D=RADAR_DATA,niches=['Parejas','Escolar','Geek y manga','Mascotas','Familia','Corporativo','Inspiración'],products=['Taza','Corazón','Retablo','Camiseta','Bolso','Botella','Cartuchera','Llavero','Almohadón'],evidence=['Hipótesis','Oferta observada','Interés de búsqueda','Consulta de cliente','Pedido real'],states=['Por explorar','Diseño preparado','Muestra lista','Publicado','Validado','Descartado'];
 const el=(tag,txt,cls)=>{let n=document.createElement(tag);if(txt!==undefined)n.textContent=txt;if(cls)n.className=cls;return n};
 const add=(parent,...els)=>{parent.append(...els);return parent};
 const div=(cls,...children)=>add(el('div',undefined,cls),...children);
 const button=(txt,fn,cls='')=>{const b=el('button',txt,cls);b.type='button';b.onclick=fn;return b};
 const anchor=(txt,url)=>{let a=el('a',txt,'rd-link');a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a};
 const field=(label,input)=>add(el('label',undefined,'rd-field'),el('span',label),input);
 const select=(arr,val)=>{let s=el('select');arr.forEach(x=>s.add(new Option(x,x)));s.value=val||arr[0];return s};
 const input=(value='',type='text',placeholder='')=>{let i=el('input');i.type=type;i.value=value;i.placeholder=placeholder;return i};
 const area=(value='',placeholder='')=>{let a=el('textarea');a.value=value;a.placeholder=placeholder;a.rows=3;return a};
 const num=(value=0,step='1')=>{let i=input(value,'number');i.min='0';i.step=step;return i};
 const cr=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Costa_Rica',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
 const dateLabel=date=>new Intl.DateTimeFormat('es-CR',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(date+'T12:00:00Z'));
 const days=(a,b)=>Math.round((Date.parse(a+'T12:00:00Z')-Date.parse(b+'T12:00:00Z'))/864e5);
 const crc=n=>new Intl.NumberFormat('es-CR',{style:'currency',currency:'CRC',maximumFractionDigits:0}).format(n);
 const searchUrl=q=>'https://www.google.com/search?q='+encodeURIComponent(q)+'&gl=cr&hl=es';
 const trends=q=>'https://trends.google.com/trends/explore?date=today%2012-m&geo=CR&q='+encodeURIComponent(q)+'&hl=es';
 const imageSearch=q=>'https://www.google.com/search?tbm=isch&q='+encodeURIComponent(q);
 const safeUrl=s=>{try{let u=new URL(s);return ['https:','http:'].includes(u.protocol)?u.href:null}catch{return null}};
 const status=el('p','','rd-status');status.setAttribute('role','status');
 function say(t){if(root.isConnected)status.textContent=t}
 async function copy(txt){try{await navigator.clipboard.writeText(txt);say('Copiado.')}catch{let a=area(txt);root.append(a);a.select();try{document.execCommand('copy');say('Copiado.')}catch{say('Seleccioná el texto y copialo manualmente.');return}a.remove()}}
 let tab='Radar de tendencias',rows=[],loaded=false,loading=false,filterN='Todos',filterP='Todos',query='',researchQuery='',editing=null,seed=null,selectedIdea=null,photo=null,photoName='',photoVersion=0;
 let aiConfigured,aiChecking=false,aiBusy=false,aiAnswer=null,aiError='',researchRegion='Costa Rica';
 let studio={nicho:'Parejas',producto:'Taza',titulo:'Mi persona favorita',sub:'Una historia que nos une',style:'Romántico',width:200,height:90,c1:'#772e49',c2:'#f9dccb',c3:'#ce8966'};
 root.classList.add('creative-radar');root.replaceChildren();
 const css=el('style');css.textContent=`.creative-radar{padding:0!important;background:transparent!important;color:#123c46}.creative-radar *{box-sizing:border-box}.creative-radar .rd-hero{background:linear-gradient(120deg,#123c46,#225d60);color:#fff;border-radius:18px;padding:24px;margin-bottom:16px}.creative-radar .rd-hero h2{margin:2px 0 8px;font-size:clamp(25px,5vw,38px);line-height:1.12;color:white}.creative-radar .rd-hero p{margin:0;color:#d5ece8}.creative-radar .rd-kicker{color:#a2ddd1;font-size:12px;letter-spacing:.12em;text-transform:uppercase;font-weight:700}.creative-radar .rd-tabs{display:flex;flex-wrap:wrap;gap:6px;margin:14px 0}.creative-radar button{padding:10px 14px;border:1px solid #779b93;border-radius:9px;background:#27a99d;color:#123c46;font-size:14px;line-height:1.25}.creative-radar button[aria-pressed=true],.creative-radar button.rd-primary{background:#123c46;color:white;border-color:#123c46}.creative-radar button.rd-light{background:#f1e9dc}.creative-radar button:disabled{opacity:.5;cursor:wait}.creative-radar .rd-status{font-size:13px;color:#123c46;min-height:1.3em;margin:8px 0}.creative-radar .rd-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,235px),1fr));gap:12px}.creative-radar .rd-2{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,320px),1fr));gap:14px;align-items:start}.creative-radar .rd-card{background:#e7dfd1;border:1px solid #aaa99b;border-radius:14px;padding:16px;min-width:0;overflow-wrap:anywhere}.creative-radar .rd-card h3{font-size:18px;margin:4px 0 8px;line-height:1.25}.creative-radar .rd-card p{font-size:14px;margin:8px 0;line-height:1.45}.creative-radar .rd-meta{font-size:12px;color:#426563;line-height:1.4}.creative-radar .rd-pill{display:inline-block;background:#c6e2d7;padding:4px 8px;border-radius:99px;font-size:12px;font-weight:700;color:#144740}.creative-radar .rd-alert{background:#ffdec9;color:#783c27}.creative-radar .rd-actions{display:flex;flex-wrap:wrap;gap:7px;margin-top:12px;align-items:center}.creative-radar .rd-link{color:#145a59;text-decoration:underline;font-size:14px;display:inline-block;padding:6px 3px}.creative-radar .rd-field{display:block;font-size:13px;font-weight:650;margin-bottom:8px}.creative-radar input,.creative-radar select,.creative-radar textarea{font:inherit;font-size:16px;background:#f5edde;color:#123c46;border:1px solid #9daaa1;border-radius:8px;width:100%;padding:10px;margin:5px 0;max-width:100%}.creative-radar textarea{resize:vertical;min-height:75px}.creative-radar input[type=color]{height:42px;padding:4px}.creative-radar input[type=checkbox]{width:auto;margin:0 8px 0 0}.creative-radar .rd-stat{font-size:28px;font-weight:750;color:#123c46;margin:0}.creative-radar .rd-inline{display:flex;justify-content:space-between;gap:8px;align-items:start;flex-wrap:wrap}.creative-radar canvas{display:block;width:100%;height:auto;background:#f3e9dc;border:1px solid #b2aaa0;border-radius:10px}.creative-radar h2{line-height:1.2}.creative-radar .rd-swatch{height:10px;margin:8px 0;border-radius:5px;background:linear-gradient(90deg,#1c5755,#da9c86,#f7e8cf)}.creative-radar .rd-section{margin:20px 0 10px}.creative-radar .rd-empty{padding:16px;border:1px dashed #829890;border-radius:10px}.creative-radar .rd-note{font-size:13px;color:#355c5d;line-height:1.45}.creative-radar .rd-form{margin-bottom:14px}.creative-radar .rd-img-file{background:transparent}.creative-radar .rd-hero small{color:#b9e1d9}@media(max-width:500px){.creative-radar .rd-card{padding:12px}.creative-radar .rd-hero{padding:18px}.creative-radar .rd-tabs button{flex:1 1 42%}}`;
 root.append(css);
 const hero=div('rd-hero',el('div','LILLYTECH CREATIVE · TALLER','rd-kicker'),el('h2','Radar de sublimación'),el('p','Investigar → diseñar → probar → vender.'));
 const tabs=el('div',undefined,'rd-tabs'),body=el('div');root.append(hero,tabs,status,body);
 function heading(title,sub){body.append(el('h2',title,'rd-section'),el('p',sub,'rd-note'))}
 function card(title,...c){return div('rd-card',el('h3',title),...c)}
 function go(t){tab=t;render();if(t==='Mis pruebas'&&!loaded)refresh()}
 function ideaSeed(x){return {idea:x[2],nicho:x[0],producto:x[1],temporada:x[5],notas:x[3]+'. Paleta: '+x[4],evidencia:'Hipótesis'}}
 function saveIdea(x){seed=x;editing=null;go('Mis pruebas')}
 function studioIdea(x){selectedIdea=x;studio.nicho=x[0];studio.producto=x[1];studio.titulo=x[2];studio.sub='';studio.style=x[0]==='Geek y manga'?'Manga abstracto':x[0]==='Escolar'?'Lúdico':x[0]==='Parejas'?'Romántico':x[0]==='Corporativo'?'Minimalista':'Botánico';setDims(x[1]);go('Diseño y mockup')}
 function setDims(p){const dims={'Taza':[200,90],'Corazón':[100,100],'Retablo':[150,100],'Camiseta':[210,297],'Bolso':[210,210],'Botella':[180,130],'Cartuchera':[180,80],'Llavero':[50,50],'Almohadón':[300,300]};[studio.width,studio.height]=dims[p]||[150,100]}
 function render(){
  if(!root.isConnected)return;
  tabs.replaceChildren(...['Radar de tendencias','Calendario','Inspiración','Diseño y mockup','Marketing','Mis pruebas'].map(t=>{let b=button(t,()=>go(t));b.setAttribute('aria-pressed',String(t===tab));return b}));
  body.replaceChildren();
  ({'Calendario':calendar,'Radar de tendencias':radar,'Inspiración':inspiration,'Diseño y mockup':design,'Marketing':marketing,'Mis pruebas':trials}[tab])();
 }
 function calendar(){
  const now=cr(), upcoming=D.events.filter(x=>x[0]>=now);
  heading('Calendario comercial 2027','Costa Rica · Fechas y ventanas sugeridas para preparar las colecciones. El inicio escolar del MEP está verificado.');
  const grid=div('rd-grid');body.append(grid);for(const x of upcoming.length?upcoming:D.events){
   let diff=days(x[0],now),active=diff>=0&&diff<=x[2],start=new Date(Date.parse(x[0]+'T12:00:00Z')-x[2]*864e5).toISOString().slice(0,10);
   const c=card(x[1],el('div',dateLabel(x[0]),'rd-meta'),el('span',diff<0?'Finalizada':active?'Preparar ahora':'En '+diff+' días','rd-pill'+(active?' rd-alert':'')),el('p',x[3]),el('p','Productos sugeridos: '+x[5]),el('p',x[6]),el('p','Inicio sugerido: '+dateLabel(start),'rd-meta'));
   const actions=div('rd-actions',button('Ver ideas',()=>{filterN=x[4];filterP='Todos';query='';go('Inspiración')}),button('Investigar mercado',()=>{researchQuery=x[1]+' regalos personalizados';go('Radar de tendencias')}));
   if(x[7])actions.append(anchor('Fuente oficial',x[7]),anchor('Buscar fuente oficial',searchUrl('MEP Costa Rica calendario escolar 2027')));c.append(actions);grid.append(c)
  }
  heading('Colecciones permanentes','Cumpleaños, aniversarios, mascotas, empresas y cultura geek se pueden probar durante todo el año.');
  body.append(div('rd-grid',...niches.map(n=>card(n,button('Explorar',()=>{filterN=n;filterP='Todos';query='';go('Inspiración')})))));
  heading('Primer inventario de muestras','Propuesta inicial, no orden de compra. Verificá cada material y accesorio antes de adquirirlo.');
  const sample=div('rd-card');D.samples.forEach(s=>sample.append(div('rd-inline',el('p',s[0]),el('strong',s[1]+' unidades'))));sample.append(button('Copiar lista (17 artículos)',()=>copy(D.samples.map(s=>s[1]+' × '+s[0]).join('\n'))));body.append(sample);
 }
 function radar(){
  heading('Investigación con IA','Consulta tendencias, productos, precios, temporadas o marketing. La IA buscará fuentes actuales cuando actives la conexión directa.');
  const form=div('rd-card'),q=area(researchQuery||'','Ej.: ¿Qué productos sublimados conviene preparar para San Valentín en Costa Rica?'),region=select(['Costa Rica','Internacional'],researchRegion);q.rows=4;q.maxLength=2000;
  const quick=div('rd-actions');
  for(const [caption,prompt] of [
   ['Qué vender este mes','¿Qué productos sublimados tienen potencial comercial este mes y el próximo? Sugiere cinco muestras económicas.'],
   ['San Valentín','Investiga regalos personalizados para San Valentín. Sugiere diseños originales, productos, precios observados y maneras de validar.'],
   ['Regreso a clases','Investiga productos personalizados para el regreso a clases y sugiere cinco diseños y precios observados.'],
   ['Manga y cultura geek','Investiga tendencias de cultura geek y manga para regalos sublimados con personajes e ilustraciones originales, sin copiar franquicias.'],
   ['Competencia y precios','Investiga la oferta y precios publicados por negocios de sublimación. Identifica oportunidades para un taller nuevo.'],
   ['Marketing','Investiga cómo promocionar un taller de sublimación y sugiere ideas de campañas y contenido para redes.']
  ])quick.append(button(caption,()=>{q.value=prompt;sync();q.oninput?.();q.focus();},'rd-light'));
  const connection=el('p','Verificando conexión…','rd-note');connection.setAttribute('role','status');
  const answerBox=div('rd-card');answerBox.hidden=!aiAnswer&&!aiBusy&&!aiError;
  const openChat=anchor('Abrir ChatGPT ↗','https://chatgpt.com/');
  const promptText=()=>('Actúa como asistente de investigación de LillyTech Creative, un taller de sublimación. Investiga en Internet con fuentes verificables y actuales. Fecha: '+cr()+'. Mercado: '+region.value+'. Distingue oferta publicada e interés de demanda o ventas confirmadas. No inventes datos ni precios. Sugiere opciones originales, pasos pequeños de validación y acciones prácticas. Consulta: '+(q.value.trim()||'¿Qué productos personalizados conviene probar este mes?'));
  function sync(){researchQuery=q.value;researchRegion=region.value;openChat.href='https://chatgpt.com/?q='+encodeURIComponent(promptText());}
  q.oninput=region.onchange=sync;sync();
  const investigate=button('Investigar con IA',run,'rd-primary');investigate.disabled=!aiConfigured||aiBusy;
  const check=button('Verificar conexión',checkConnection,'rd-light');
  function updateConnection(){
    connection.textContent=aiConfigured===true?'Conexión configurada · Hasta 10 consultas directas por día del taller. La API puede generar cargos.':aiConfigured===false?'IA directa pendiente de activación. Usa Abrir ChatGPT o copia la consulta mientras tanto.':'No se ha confirmado la conexión directa. Usa ChatGPT o verifica la conexión.';
    investigate.disabled=!aiConfigured||aiBusy;
    check.disabled=aiChecking||aiBusy;investigate.textContent=aiBusy?'Investigando…':'Investigar con IA';
  }
  async function checkConnection(){
    if(aiChecking)return;aiChecking=true;check.disabled=true;connection.textContent='Verificando conexión…';
    try{const s=await request('/functions/v1/creative-radar-ai','POST',{action:'status'});aiConfigured=s?.configured===true;}
    catch{aiConfigured=null;}
    finally{aiChecking=false;if(root.isConnected&&tab==='Radar de tendencias')render();}
  }
  function renderAnswer(){
    answerBox.replaceChildren();answerBox.hidden=!aiAnswer&&!aiBusy&&!aiError;
    if(aiBusy){answerBox.append(el('h3','Investigando en Internet…'),el('p','La consulta puede tardar hasta un minuto o más. No hace falta abrir otros sitios.'));return;}
    if(aiError){answerBox.append(el('h3','No se pudo completar la consulta'),el('p',aiError),el('p','Puedes copiar la consulta o abrir ChatGPT para continuar.','rd-note'));return;}
    if(!aiAnswer)return;
    const {result,question,market}=aiAnswer;
    answerBox.append(el('h3','Resultado de la investigación'),el('p',question,'rd-meta'),el('p',market+' · '+cr()+' · '+result.remaining+' consultas directas restantes hoy','rd-meta'));
    const sources=new Map();
    for(const part of result.parts||[]){
      const p=el('div',undefined,'rd-ai-answer');p.style.whiteSpace='pre-wrap';
      const str=String(part.text||'');let at=0;
      const citations=(part.citations||[]).slice().sort((a,b)=>a.start_index-b.start_index);
      for(const a of citations){const url=safeUrl(a.url);if(!url)continue;if(!sources.has(url))sources.set(url,{num:sources.size+1,title:a.title||url,url});
       const source=sources.get(url);
       const start=Math.max(at,Math.min(str.length,a.start_index)),end=Math.max(start,Math.min(str.length,a.end_index));
       if(start>at)p.append(document.createTextNode(str.slice(at,start)));
       if(end>at){p.append(anchor(' ['+source.num+'] ',url));at=end;}else p.append(anchor(' ['+source.num+'] ',url));
      }
      p.append(document.createTextNode(str.slice(at)));answerBox.append(p);
    }
    if(!result.searched||!sources.size)answerBox.append(el('p','No se devolvieron suficientes citas verificables. Trata las recomendaciones como hipótesis.','rd-note'));
    if(result.partial)answerBox.append(el('p','Respuesta parcial por límite de tiempo o extensión.','rd-note'));
    const refs=[...sources.values()];if(refs.length){answerBox.append(el('h3','Fuentes citadas'));for(const s of refs)answerBox.append(div('rd-source',anchor(s.num+'. '+s.title,s.url)));}
    const full=()=>result.parts.map(p=>p.text).join('\n\n')+(refs.length?'\n\nFuentes:\n'+refs.map(s=>s.num+'. '+s.title+' — '+s.url).join('\n'):'');
    answerBox.append(div('rd-actions',button('Copiar resultado',()=>copy(full())),button('Guardar como hallazgo',()=>saveIdea({idea:question.slice(0,180),nicho:'Familia',producto:'Taza',temporada:'Todo el año',evidencia:'Hipótesis',fuente:refs[0]?.url?.slice(0,1000)||'',notas:('Investigación IA · '+market+' · '+cr()+'\n'+full()).slice(0,4000)}),'rd-primary')));
  }
  async function run(){
    sync();const question=q.value.trim();if(question.length<3){say('Escribe la pregunta que deseas investigar.');q.focus();return;}
    if(!aiConfigured||aiBusy)return;
    const market=region.value;aiBusy=true;aiError='';aiAnswer=null;updateConnection();renderAnswer();
    try{const result=await request('/functions/v1/creative-radar-ai','POST',{action:'research',question,region:market});if(!Array.isArray(result?.parts))throw Error('Respuesta de IA inválida.');aiAnswer={result,question,market};}
    catch(e){aiError=e.message||'Error de conexión.';}
    finally{aiBusy=false;if(root.isConnected&&tab==='Radar de tendencias')render();}
  }
  form.append(field('¿Qué quieres investigar?',q),field('Mercado',region),el('p','Consultas rápidas','rd-meta'),quick,connection,div('rd-actions',investigate,check,openChat,button('Copiar consulta',()=>copy(promptText()),'rd-light')),el('p','Abrir ChatGPT utiliza tu sesión habitual en una pestaña aparte; si no aparece la pregunta, pégala con Copiar consulta. No envíes datos personales ni claves.','rd-note'));
  body.append(form,answerBox);renderAnswer();if(aiConfigured===undefined&&!aiChecking)checkConnection();else updateConnection();
  const manual=el('details',undefined,'rd-card');manual.style.marginTop='14px';manual.append(el('summary','Fuentes y búsqueda manual (opcional)'));
  const links=div('rd-actions');const linkWord=()=>q.value.trim()||'regalos personalizados';
  links.append(anchor('Google Trends ↗','https://trends.google.com/trends/'),anchor('Buscar competencia ↗',searchUrl(linkWord()+' '+region.value)),anchor('Ideas visuales ↗',imageSearch(linkWord()+' diseño sublimación')),button('Registrar un hallazgo',()=>saveIdea({idea:linkWord().slice(0,180),nicho:'Familia',producto:'Taza',temporada:'Todo el año',evidencia:'Hipótesis'})));
  const oldSync=q.oninput;q.oninput=()=>{oldSync();links.children[1].href=searchUrl(linkWord()+' '+region.value);links.children[2].href=imageSearch(linkWord()+' diseño sublimación')};
  const oldRegion=region.onchange;region.onchange=()=>{oldRegion();links.children[1].href=searchUrl(linkWord()+' '+region.value)};
  manual.append(links,el('p','Si una página no abre, usa Buscar fuente para localizar su versión actual.','rd-note'));
  const grid=div('rd-grid');
  for(const x of D.sources)grid.append(card(x[1],el('span',x[0],'rd-pill'),el('p',x[2]),div('rd-actions',anchor('Abrir fuente ↗',x[3]),anchor('Buscar fuente ↗',searchUrl(x[1]+' Costa Rica '+x[5])),button('Guardar referencia',()=>saveIdea({idea:x[1]+' · '+x[5],nicho:x[4],producto:x[5],evidencia:x[0]==='Oferta local'?'Oferta observada':'Hipótesis',fuente:x[3],notas:x[2],temporada:'Todo el año'})))));
  manual.append(grid);body.append(manual);
 }
 function inspiration(){
  heading('Biblioteca de inspiración','21 conceptos originales para comenzar; son hipótesis de diseño, no productos con demanda confirmada.');
  let n=select(['Todos',...niches],filterN),p=select(['Todos',...products],filterP),q=input(query,'search','Nombre, estilo o temporada');
  const controls=div('rd-card',div('rd-grid',field('Nicho',n),field('Producto',p),field('Buscar idea',q))),grid=div('rd-grid');body.append(controls,grid);
  const update=()=>{filterN=n.value;filterP=p.value;query=q.value;grid.replaceChildren();let found=D.ideas.filter(x=>(filterN==='Todos'||x[0]===filterN)&&(filterP==='Todos'||x[1]===filterP)&&x.join(' ').toLocaleLowerCase().includes(query.toLocaleLowerCase()));if(!found.length)grid.append(el('p','Sin resultados. Probá otra combinación.','rd-empty'));for(const x of found){const c=card(x[2],el('span',x[0]+' · '+x[1],'rd-pill'),el('div',undefined,'rd-swatch'),el('p',x[3]),el('p','Paleta: '+x[4],'rd-meta'),el('p','Temporada: '+x[5],'rd-meta'),div('rd-actions',button('Crear diseño',()=>studioIdea(x),'rd-primary'),button('Guardar en pruebas',()=>saveIdea(ideaSeed(x))),anchor('Referencias visuales ↗',imageSearch(x[0]+' '+x[1]+' '+x[3]+' diseño original'))));grid.append(c)}};
  n.onchange=p.onchange=q.oninput=update;update();
 }
 function drawArtwork(canvas,w,h){
  canvas.width=w;canvas.height=h;let c=canvas.getContext('2d');let a=studio.c1,b=studio.c2,d=studio.c3;
  let grd=c.createLinearGradient(0,0,w,h);grd.addColorStop(0,b);grd.addColorStop(1,d);c.fillStyle=grd;c.fillRect(0,0,w,h);
  const unit=Math.min(w,h);c.save();c.translate(w/2,h/2);c.strokeStyle=a;c.fillStyle=a;c.globalAlpha=.25;c.lineWidth=unit*.008;
  if(studio.style==='Romántico'){for(let i=0;i<16;i++){let xx=(i%4-1.5)*w*.26,yy=(Math.floor(i/4)-1.5)*h*.28,s=unit*.04;c.beginPath();c.moveTo(xx,yy+s);c.bezierCurveTo(xx-2*s,yy-s,xx-s,yy-2*s,xx,yy-s/2);c.bezierCurveTo(xx+s,yy-2*s,xx+2*s,yy-s,xx,yy+s);c.fill()}}
  else if(studio.style==='Botánico'){for(let side of [-1,1])for(let i=0;i<7;i++){let x=side*w*.42,y=(i-3)*h*.13;c.beginPath();c.ellipse(x,y,unit*.09,unit*.025,side*(i%2?-.6:.6),0,Math.PI*2);c.stroke()}}
  else if(studio.style==='Manga abstracto'){for(let i=0;i<32;i++){let theta=i*Math.PI/16;c.beginPath();c.moveTo(Math.cos(theta)*unit*.24,Math.sin(theta)*unit*.24);c.lineTo(Math.cos(theta)*Math.hypot(w,h),Math.sin(theta)*Math.hypot(w,h));c.stroke()}}
  else if(studio.style==='Lúdico'){for(let i=0;i<24;i++){let x=((i*73)%100)/100*w-w/2,y=((i*47)%97)/97*h-h/2;c.beginPath();c.arc(x,y,unit*(.018+(i%3)*.012),0,Math.PI*2);c.fill()}}
  else {c.strokeRect(-w*.46,-h*.44,w*.92,h*.88);c.strokeRect(-w*.44,-h*.41,w*.88,h*.82)}
  c.restore();let panelX=w*.1,panelY=h*.1,panelW=w*.8,panelH=h*.8;
  c.fillStyle=b;c.globalAlpha=.94;c.fillRect(panelX,panelY,panelW,panelH);c.globalAlpha=1;c.strokeStyle=a;c.lineWidth=Math.max(2,unit*.004);c.strokeRect(panelX,panelY,panelW,panelH);
  if(photo){const pw=panelW*.86,ph=panelH*.54,x=(w-pw)/2,y=panelY+panelH*.055,scale=Math.max(pw/photo.width,ph/photo.height);c.save();c.beginPath();c.rect(x,y,pw,ph);c.clip();c.drawImage(photo,x+(pw-photo.width*scale)/2,y+(ph-photo.height*scale)/2,photo.width*scale,photo.height*scale);c.restore()}
  const lines=(txt,size,bold,maxW)=>{c.font=(bold?'bold ':'')+size+'px system-ui, sans-serif';let result=[],line='';for(const word of txt.trim().split(/\s+/)){if(!word)continue;let next=line?line+' '+word:word;if(c.measureText(next).width>maxW&&line){result.push(line);line=word}else line=next}if(line)result.push(line);return result};
  c.fillStyle=a;c.textAlign='center';c.textBaseline='middle';let fs=unit*(photo ? .085 : .13),maxW=panelW*.86,L=lines(studio.titulo,fs,true,maxW);
  while((L.length>3||L.some(l=>c.measureText(l).width>maxW))&&fs>unit*.025){fs*=.88;L=lines(studio.titulo,fs,true,maxW)}
  L=L.slice(0,3);let subsize=unit*.052,S=lines(studio.sub,subsize,false,maxW).slice(0,2),cy=photo?h*.74:h*.46,base=cy-(L.length-1)*fs*.59;
  c.font='bold '+fs+'px system-ui, sans-serif';L.forEach((l,i)=>c.fillText(l,w/2,base+i*fs*1.18,maxW));c.font=subsize+'px system-ui, sans-serif';S.forEach((l,i)=>c.fillText(l,w/2,base+L.length*fs*1.18+subsize*.65+i*subsize*1.25,maxW))
 }
 function drawMock(canvas,art){
  canvas.width=800;canvas.height=580;let c=canvas.getContext('2d'),bg=c.createLinearGradient(0,0,800,580);bg.addColorStop(0,'#e4d2bd');bg.addColorStop(1,'#b7b4a0');c.fillStyle=bg;c.fillRect(0,0,800,580);c.fillStyle='rgba(35,45,37,.16)';c.beginPath();c.ellipse(400,487,230,30,0,0,Math.PI*2);c.fill();
  let p=studio.producto,x=170,y=105,w=460,h=360;const fit=(x,y,w,h)=>{let s=Math.min(w/art.width,h/art.height),iw=art.width*s,ih=art.height*s;c.drawImage(art,x+(w-iw)/2,y+(h-ih)/2,iw,ih)};
  c.save();c.fillStyle='#fcfbf3';c.strokeStyle='#c5c2b3';c.lineWidth=4;
  if(p==='Taza'){x=223;y=130;w=320;h=300;c.beginPath();c.ellipse(x+w+26,y+130,80,90,0,0,6.283);c.lineWidth=28;c.strokeStyle='#faf9f2';c.stroke();c.lineWidth=4;c.beginPath();c.roundRect(x,y,w,h,23);c.fill();c.stroke();c.save();c.beginPath();c.roundRect(x+8,y+10,w-16,h-16,16);c.clip();fit(x+15,y+30,w-30,h-60);c.restore();c.beginPath();c.ellipse(x+w/2,y+5,w/2,23,0,0,6.283);c.fillStyle='#d7d5cd';c.fill();c.strokeStyle='#faf9f2';c.stroke()}
  else if(p==='Corazón'){c.beginPath();c.moveTo(400,462);c.bezierCurveTo(80,265,155,40,300,115);c.bezierCurveTo(350,110,380,150,400,180);c.bezierCurveTo(450,60,620,60,635,210);c.bezierCurveTo(650,310,520,405,400,462);c.fill();c.stroke();c.clip();fit(170,105,460,360)}
  else if(p==='Camiseta'){c.beginPath();c.moveTo(285,100);c.lineTo(230,105);c.lineTo(125,195);c.lineTo(190,285);c.lineTo(240,245);c.lineTo(240,478);c.lineTo(560,478);c.lineTo(560,245);c.lineTo(610,285);c.lineTo(675,195);c.lineTo(570,105);c.lineTo(515,100);c.quadraticCurveTo(400,230,285,100);c.closePath();c.fill();c.stroke();fit(285,200,230,240)}
  else if(p==='Bolso'){c.strokeStyle='#fbf8ec';c.lineWidth=22;c.beginPath();c.arc(400,170,103,Math.PI,0);c.stroke();c.lineWidth=4;c.strokeStyle='#c5c2b3';c.beginPath();c.roundRect(220,190,360,280,15);c.fill();c.stroke();fit(245,210,310,230)}
  else if(p==='Botella'){c.beginPath();c.roundRect(300,120,200,350,70);c.fill();c.stroke();c.fillStyle='#405653';c.fillRect(350,75,100,55);fit(315,185,170,230)}
  else{if(p==='Cartuchera'){y=200;h=180}if(p==='Llavero'){x=285;y=150;w=230;h=230;c.beginPath();c.arc(400,105,35,0,6.283);c.stroke()}c.beginPath();c.roundRect(x,y,w,h,p==='Almohadón'?45:16);c.fill();c.stroke();fit(x+14,y+14,w-28,h-28)}
  c.restore();
 }
 function design(){
  heading('Laboratorio creativo','Generá una composición gráfica original y una vista aproximada sobre el artículo. Podés incorporar una imagen propia o autorizada.');
  const form=div('rd-card'),preview=div('rd-card'),art=el('canvas'),mock=el('canvas');
  let n=select(niches,studio.nicho),p=select(products,studio.producto),title=input(studio.titulo),sub=input(studio.sub),style=select(['Romántico','Botánico','Manga abstracto','Lúdico','Minimalista'],studio.style),w=num(studio.width,'0.5'),h=num(studio.height,'0.5'),c1=input(studio.c1,'color'),c2=input(studio.c2,'color'),c3=input(studio.c3,'color'),f=input('','file');f.accept='image/png,image/jpeg,image/webp';title.maxLength=100;sub.maxLength=100;w.min=h.min='20';w.max=h.max='400';
  const pnote=el('p',photoName?'Imagen: '+photoName:'Sin imagen cargada','rd-meta');
  const prompt=area('');prompt.readOnly=true;prompt.rows=5;
  form.append(div('rd-grid',field('Nicho',n),field('Artículo',p)),field('Texto principal',title),field('Dedicatoria',sub),field('Estilo',style),div('rd-grid',field('Ancho diseño (mm)',w),field('Alto diseño (mm)',h)),el('p','Medidas de ejemplo; ajustá a la superficie y plantilla real del proveedor.','rd-note'),div('rd-grid',field('Texto',c1),field('Fondo',c2),field('Acento',c3)),field('Cargar imagen propia o autorizada',f),pnote,button('Quitar imagen',()=>{photoVersion++;photo=null;photoName='';f.value='';update()}),field('Prompt para crear otra imagen original con IA',prompt),div('rd-actions',button('Copiar prompt',()=>copy(prompt.value)),anchor('Abrir ChatGPT ↗','https://chatgpt.com/')));
  preview.append(el('h3','Vista del diseño'),art,el('h3','Simulación del artículo'),mock,el('p','Simulación ilustrativa, no fotografía ni prueba de ajuste físico.','rd-note'),div('rd-actions',button('Descargar diseño PNG',()=>downloadArt(),'rd-primary'),button('Descargar simulación',()=>download(mock,'mockup.png')),button('Guardar idea',()=>saveIdea({idea:studio.titulo||'Diseño original',nicho:studio.nicho,producto:studio.producto,temporada:selectedIdea?.[5]||'Todo el año',notas:prompt.value,estado:'Diseño preparado'}))));
  body.append(div('rd-2',form,preview));
  function attrs(){studio={nicho:n.value,producto:p.value,titulo:title.value,sub:sub.value,style:style.value,width:Math.max(20,Math.min(400,+w.value||100)),height:Math.max(20,Math.min(400,+h.value||100)),c1:c1.value,c2:c2.value,c3:c3.value}}
  function update(){attrs();let scale=800/Math.max(studio.width,studio.height);drawArtwork(art,Math.round(studio.width*scale),Math.round(studio.height*scale));drawMock(mock,art);pnote.textContent=photoName?'Imagen: '+photoName:'Sin imagen cargada';prompt.value='Crea una ilustración original para sublimación en '+studio.producto+'. Temática: '+studio.nicho+'. Estilo: '+studio.style+'. Concepto: '+studio.titulo+'. '+(selectedIdea?.[3]||'Composición limpia y personalizada')+'. Paleta: '+[studio.c1,studio.c2,studio.c3].join(', ')+'. Formato proporcional '+studio.width+' × '+studio.height+' mm, arte plano sin mockup, sin marcas de agua, sin personajes ni marcas de terceros. Deja espacio para añadir el nombre y dedicatoria posteriormente.'}
  function download(canvas,filename){canvas.toBlob(blob=>{if(!blob){say('No se pudo exportar la imagen.');return}let url=URL.createObjectURL(blob),a=el('a');a.href=url;a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(url),3000)},'image/png')}
  function downloadArt(){attrs();if(!w.checkValidity()||!h.checkValidity()){say('Ingresá medidas válidas entre 20 y 400 mm.');return}let c=el('canvas');drawArtwork(c,Math.round(studio.width/25.4*300),Math.round(studio.height/25.4*300));download(c,'diseno-lillytech-'+Math.round(studio.width)+'x'+Math.round(studio.height)+'mm-300ppi.png');say('PNG exportado con dimensiones de píxeles a 300 ppp equivalentes. Configurá tamaño y espejo en tu software de impresión.')}
  [n,title,sub,style,w,h,c1,c2,c3].forEach(x=>x.oninput=update);p.onchange=()=>{studio.producto=p.value;setDims(p.value);w.value=studio.width;h.value=studio.height;update()};
  f.onchange=()=>{let file=f.files[0];if(!file)return;if(file.size>20*1024*1024){say('Usá una imagen de máximo 20 MB.');return}let v=++photoVersion,url=URL.createObjectURL(file),im=new Image();im.onload=()=>{URL.revokeObjectURL(url);if(v!==photoVersion)return;photo=im;photoName=file.name;update()};im.onerror=()=>{URL.revokeObjectURL(url);say('No se pudo leer la imagen.')};im.src=url};
  update();
 }
 function marketing(){
  heading('Marketing y precio de prueba','Prepará una publicación que puedas copiar y calculá un precio orientativo a partir de costos reales. No es una cotización ni un registro contable.');
  let product=select(products,studio.producto),occasion=select(['Todo el año',...D.events.map(x=>x[1])],'San Valentín'),audience=input('','text','Ej.: parejas, familias, docentes'),name=input(studio.titulo),base=num(0,'0.01'),print=num(0,'0.01'),labor=num(0,'0.01'),pack=num(0,'0.01'),extra=num(0,'0.01'),margin=num(30,'1'),tax=num(0,'1');margin.max='95';tax.max='100';
  let result=el('div'),post=area('');post.rows=7;
  const c=card('Costos por unidad (CRC)',...[[ 'Artículo en blanco',base],['Tinta, papel y electricidad',print],['Mano de obra',labor],['Empaque',pack],['Merma / otros',extra],['Margen sobre precio antes de impuestos (%)',margin],['Impuesto aplicable (%) — verificar',tax]].map(([l,i])=>field(l,i)),result);
  const m=card('Publicación de muestra',field('Producto',product),field('Ocasión',occasion),field('Colección',name),field('Público',audience),field('Texto editable',post),div('rd-actions',button('Copiar publicación',()=>copy(post.value),'rd-primary'),button('Guardar prueba',()=>saveIdea({idea:name.value||product.value,nicho:studio.nicho,producto:product.value,temporada:occasion.value,notas:post.value,costo:cost(),precio:sale()||0}))));
  body.append(div('rd-2',c,m));
  function cost(){return [base,print,labor,pack,extra].reduce((a,x)=>a+Math.max(0,Number(x.value)||0),0)}
  function sale(){let rate=+margin.value/100;return rate>=0&&rate<1&&+tax.value>=0?Math.ceil(cost()/(1-rate)*(1+Number(tax.value)/100)/50)*50:null}
  function update(){let s=sale();result.replaceChildren(el('p','Costo unitario: '+crc(cost())),el('div',s===null?'Revisá el margen':crc(s),'rd-stat'),el('p','Precio orientativo con margen e impuesto indicados; redondeado a ₡50.','rd-note'));post.value=`🎁 ${name.value||'Regalos personalizados'}\n${product.value} personalizada para ${occasion.value==='Todo el año'?'cada ocasión':occasion.value}.\n${audience.value?'Ideal para '+audience.value+'.\n':''}Elegí tu nombre, foto autorizada o mensaje. Consultá disponibilidad y aprobá el diseño antes de producir.\n${cost()>0&&s!==null?'Precio de referencia: '+crc(s)+' por unidad.\n':''}Escribinos para conocer las opciones. | LillyTech Creative`}
  [product,occasion,audience,name,base,print,labor,pack,extra,margin,tax].forEach(x=>x.oninput=update);update()
 }
 async function refresh(){
  if(loading)return;loading=true;say('Cargando pruebas guardadas…');
  try{let data=await request('/rest/v1/creative_radar_ideas?select=id,idea,nicho,producto,temporada,evidencia,fuente,notas,estado,muestras,consultas,pedidos,costo,precio,fecha&order=creado.desc');if(!root.isConnected)return;rows=Array.isArray(data)?data:[];loaded=true;say('Pruebas sincronizadas.');if(tab==='Mis pruebas')render()}catch(e){say('No se pudieron cargar las pruebas: '+e.message)}finally{loading=false}
 }
 function trials(){
  heading('Mis pruebas y hallazgos','Registro compartido del taller. Guardá evidencia con fecha y fuente; los pedidos deben ser reales.');
  const stat=div('rd-grid',...[[rows.length,'Ideas registradas'],[rows.reduce((s,r)=>s+Number(r.consultas),0),'Consultas registradas'],[rows.reduce((s,r)=>s+Number(r.pedidos),0),'Pedidos registrados']].map(([n,t])=>div('rd-card',el('p',t),el('div',String(n),'rd-stat'))));body.append(stat);
  if(!loaded){body.append(el('p','Cargá primero los registros existentes para evitar perder cambios o duplicar pruebas.','rd-note'),button('Cargar pruebas',refresh));return;}
  let v=editing||seed||{},form=el('form',undefined,'rd-card rd-form'),i=input(v.idea||'','text','Ej.: taza con retrato de mascota'),n=select(niches,v.nicho),p=select(products,v.producto),season=input(v.temporada||'Todo el año'),ev=select(evidence,v.evidencia),source=input(v.fuente||'','url','https://...'),notes=area(v.notas||'','Qué observé, qué diseño probaré, comentarios...'),state=select(states,v.estado),date=input(v.fecha||cr(),'date'),m=num(v.muestras||0),q=num(v.consultas||0),orders=num(v.pedidos||0),cost=num(v.costo||0,'0.01'),price=num(v.precio||0,'0.01'),save=el('button',editing?'Guardar cambios':'Guardar en radar','rd-primary');save.type='submit';i.required=true;i.maxLength=180;source.maxLength=1000;notes.maxLength=4000;season.maxLength=120;date.required=true;[m,q,orders].forEach(e=>e.max='100000');[cost,price].forEach(e=>e.max='9999999999.99');
  form.append(el('h3',editing?'Editar prueba':'Nueva prueba o hallazgo'),field('Idea o hallazgo',i),div('rd-grid',field('Nicho',n),field('Producto',p),field('Temporada',season),field('Fecha de observación',date),field('Tipo de evidencia',ev),field('Estado',state)),field('Fuente (URL, cuando corresponda)',source),field('Detalles / notas',notes),div('rd-grid',field('Muestras producidas',m),field('Consultas recibidas',q),field('Pedidos confirmados',orders),field('Costo unitario (₡)',cost),field('Precio unitario (₡)',price)),div('rd-actions',save,button('Limpiar formulario',()=>{editing=seed=null;render()},'rd-light')));
  form.onsubmit=async e=>{
   e.preventDefault();if(!i.value.trim()){say('Escribí una idea.');return}if(source.value&&!safeUrl(source.value)){say('La fuente debe ser una URL https o http.');return}if(['Oferta observada','Interés de búsqueda'].includes(ev.value)&&!source.value){say('Agregá un enlace de evidencia para esta observación.');return}if(ev.value==='Pedido real'&&+orders.value<1){say('Registrá al menos un pedido confirmado.');return}if(ev.value==='Consulta de cliente'&&+q.value<1){say('Registrá al menos una consulta real.');return}
   save.disabled=true;let record={idea:i.value.trim(),nicho:n.value,producto:p.value,temporada:season.value.trim(),evidencia:ev.value,fuente:source.value.trim(),notas:notes.value,estado:state.value,fecha:date.value,muestras:+m.value||0,consultas:+q.value||0,pedidos:+orders.value||0,costo:+cost.value||0,precio:+price.value||0};
   try{let result=await request('/rest/v1/creative_radar_ideas'+(editing?'?id=eq.'+encodeURIComponent(editing.id):''),editing?'PATCH':'POST',record);if(!Array.isArray(result)||!result.length)throw Error('No se confirmó el guardado. Verificá permisos.');editing=seed=null;await refresh();say('Prueba guardada.')}catch(err){say('No se pudo guardar: '+err.message)}finally{save.disabled=false}
  };
  body.append(form,div('rd-inline',el('h3','Hallazgos guardados'),button('Actualizar',refresh,'rd-light')));
  if(!rows.length)body.append(el('p','Todavía no hay pruebas registradas. Guardá la primera desde inspiración o radar.','rd-empty'));
  const list=div('rd-grid');for(const r of rows){let c=card(r.idea,el('span',r.estado+' · '+r.evidencia,'rd-pill'),el('p',r.nicho+' · '+r.producto+' · '+r.temporada,'rd-meta'),el('p',dateLabel(r.fecha),'rd-meta'),el('p',r.notas||'Sin notas'),el('p',r.muestras+' muestras · '+r.consultas+' consultas · '+r.pedidos+' pedidos'),el('p','Costo '+crc(r.costo)+' · Precio '+crc(r.precio)));let actions=div('rd-actions',button('Editar',()=>{editing=r;seed=null;render();body.querySelector('form')?.scrollIntoView({block:'start'})}),button('Eliminar',async()=>{if(!confirm('¿Eliminar esta prueba?'))return;try{let result=await request('/rest/v1/creative_radar_ideas?id=eq.'+encodeURIComponent(r.id),'DELETE');if(!Array.isArray(result)||!result.length)throw Error('No se confirmó la eliminación.');if(editing?.id===r.id)editing=null;await refresh();say('Prueba eliminada.')}catch(e){say(e.message)}},'rd-light'));let url=safeUrl(r.fuente);if(url)actions.append(anchor('Ver fuente ↗',url));c.append(actions);list.append(c)}body.append(list)
 }
 render();
}
