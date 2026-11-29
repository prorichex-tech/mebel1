import * as THREE from 'three';
import { OrbitControls } from 'https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/controls/OrbitControls.js';

const photos={
 sofa:'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=900&q=85',
 wardrobe:'https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=900&q=85',
 kitchen:'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1100&q=85',
 bed:'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=900&q=85',
 table:'https://images.unsplash.com/photo-1499933374294-4584851497cc?w=900&q=85',
 living:'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900&q=85',
 project1:'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1100&q=85',
 project2:'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=900&q=85',
 project3:'https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=900&q=85'
};
const products=[
{id:1,name:'Диван «Линия»',category:'Диваны',desc:'Лаконичный диван с глубоким посадочным местом и мягкими съёмными подушками.',material:'Рогожка, массив бука',price:'от 485 000 ₸',dimensions:'220 × 92 × 84 см',image:photos.sofa,color:'#b8a58d',kind:'sofa'},
{id:2,name:'Диван «Тихий берег»',category:'Диваны',desc:'Модульная композиция для просторной гостиной. Мягкая геометрия и спокойный силуэт.',material:'Букле, фанера',price:'от 620 000 ₸',dimensions:'280 × 105 × 78 см',image:photos.living,color:'#d0c6b8',kind:'sofa'},
{id:3,name:'Шкаф «Контур»',category:'Шкафы',desc:'Встроенная система хранения с лаконичными фасадами и продуманным наполнением.',material:'МДФ, шпон дуба',price:'Стоимость по запросу',dimensions:'240 × 60 × 260 см',image:photos.wardrobe,color:'#98785a',kind:'wardrobe'},
{id:4,name:'Кровать «Норд»',category:'Кровати',desc:'Мягкое изголовье, визуально лёгкое основание и комфортная высота.',material:'Текстиль, массив',price:'от 395 000 ₸',dimensions:'180 × 210 × 105 см',image:photos.bed,color:'#b9aa9a',kind:'bed'},
{id:5,name:'Кухня «Тёплый минимализм»',category:'Кухни',desc:'Фасады с натуральной текстурой и функциональная организация рабочей зоны.',material:'МДФ, шпон, камень',price:'Стоимость по запросу',dimensions:'Индивидуальные размеры',image:photos.kitchen,color:'#a58b70',kind:'kitchen'},
{id:6,name:'Комод «Тактильность»',category:'Комоды',desc:'Чистые линии, выразительная фактура дерева и аккуратная фурнитура.',material:'Шпон дуба, металл',price:'от 185 000 ₸',dimensions:'160 × 45 × 78 см',image:photos.table,color:'#a67d57',kind:'wardrobe'},
{id:7,name:'Стол «Равновесие»',category:'Столы',desc:'Столешница с мягко скруглёнными краями на устойчивом основании.',material:'Массив дуба',price:'от 210 000 ₸',dimensions:'180 × 90 × 75 см',image:photos.table,color:'#a67d57',kind:'table'},
{id:8,name:'Гостиная «Монолит»',category:'Гостиные',desc:'Единая композиция хранения с открытыми нишами и закрытыми фасадами.',material:'МДФ, шпон',price:'Стоимость по запросу',dimensions:'По проекту',image:photos.living,color:'#aa9b8b',kind:'wardrobe'}
];
const projects=[
{title:'Кухня в спокойных тонах',type:'Кухня · Алматы',desc:'Фасады под натуральный дуб, каменная рабочая поверхность и скрытая система хранения.',image:photos.project1},
{title:'Гардеробная в спальне',type:'Шкафы · Усть-Каменогорск',desc:'Встроенная система до потолка с открытыми секциями и мягкой подсветкой.',image:photos.project2},
{title:'Гостиная для загородного дома',type:'Комплексный проект · Восточный Казахстан',desc:'Мягкая зона и мебель для хранения в единой природной палитре.',image:photos.project3}
];
const cats=['Шкафы','Диваны','Кровати','Кухни','Комоды','Столы','Гостиные'];
const catPhotos={'Шкафы':photos.wardrobe,'Диваны':photos.sofa,'Кровати':photos.bed,'Кухни':photos.kitchen,'Комоды':photos.table,'Столы':photos.table,'Гостиные':photos.living};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function card(p){return `<article class="product-card"><button class="product-image" data-product="${p.id}" aria-label="Открыть 3D-просмотр: ${esc(p.name)}"><div class="brand-image"><img src="${p.image}" alt="${esc(p.name)}" loading="lazy"><span class="product-view-label">Смотреть в 3D ↗</span></div></button><div class="product-meta"><span>${p.category}</span><span>${p.price}</span></div><button class="product-title product-title-static" data-product="${p.id}">${esc(p.name)} <span>↗</span></button><p>${p.desc}</p></article>`}
function initHome(){
 document.querySelector('#newProducts').innerHTML=products.slice(0,6).map(card).join('');
 document.querySelector('#worksGrid').innerHTML=projects.map((p,i)=>`<button class="work-card work-${i}" data-project="${i}"><div class="brand-image"><img src="${p.image}" alt="${esc(p.title)}" loading="lazy"></div><div class="work-caption"><div><span>${p.type}</span><h3>${p.title}</h3></div><span class="round-arrow">↗</span></div></button>`).join('');
 document.querySelector('#menuToggle').addEventListener('click',()=>document.querySelector('#nav').classList.toggle('open'));
 document.querySelectorAll('#nav a').forEach(a=>a.addEventListener('click',()=>document.querySelector('#nav').classList.remove('open')));
 document.querySelector('#contactForm').addEventListener('submit',e=>{e.preventDefault();const d=new FormData(e.currentTarget);const msg=`Заявка с сайта «Ваш проект»\nИмя: ${d.get('name')}\nТелефон: ${d.get('phone')}\nИнтересует: ${d.get('interest')}\nКомментарий: ${d.get('comment')||'Не указан'}`;window.open(`https://wa.me/77000000000?text=${encodeURIComponent(msg)}`,'_blank','noopener');document.querySelector('#formStatus').textContent='Заявка подготовлена. Если WhatsApp не открылся, свяжитесь с нами по телефону.'});
 document.body.addEventListener('click',e=>{const p=e.target.closest('[data-product]');if(p){showProduct(products.find(x=>x.id===Number(p.dataset.product)));return}const w=e.target.closest('[data-project]');if(w)showProject(Number(w.dataset.project))});
}
function initCatalog(){
 const main=document.querySelector('#catalogMain');const chosen=new URLSearchParams(location.search).get('category');const valid=cats.includes(chosen);
 if(valid){const items=products.filter(p=>p.category===chosen);main.innerHTML=`<a class="catalog-back" href="./catalog.html">← Все каталоги</a><div class="catalog-title-row"><div><div class="eyebrow">КАТАЛОГ МЕБЕЛИ</div><h1>${chosen}</h1></div></div><div class="product-grid catalog-products">${items.map(card).join('')}</div>`}
 else{main.innerHTML=`<div class="eyebrow">ВАШ ПРОЕКТ</div><h1>Каталоги мебели</h1><div class="catalog-index-grid">${cats.map(c=>`<a class="catalog-index-card" href="./catalog.html?category=${encodeURIComponent(c)}"><div class="brand-image"><img src="${catPhotos[c]}" alt="${c}" loading="lazy"></div><span>${c}<b>↗</b></span></a>`).join('')}</div>`}
}
function showProduct(p){
 const root=document.querySelector('#modalRoot');
 root.innerHTML=`<div class="modal-backdrop" id="productBackdrop"><div class="product-modal"><button class="modal-close" id="closeModal" aria-label="Закрыть">×</button><div class="modal-visual"><div class="viewer-wrap"><div class="viewer-top"><span>✥ Интерактивный просмотр</span><button id="resetView" type="button">⟲ Сбросить</button></div><div class="three-mount" id="threeMount" aria-label="Интерактивная 3D-модель мебели"></div><div class="viewer-hint"><span class="hint-desktop">Поворачивайте мышью · Колесо для масштаба</span><span class="hint-mobile">Проведите пальцем, чтобы повернуть · Сведите пальцы, чтобы приблизить</span></div></div></div><div class="modal-info"><div class="eyebrow">${p.category} / КОЛЛЕКЦИЯ</div><h2>${esc(p.name)}</h2><p class="modal-desc">${p.desc}</p><div class="price">${p.price}</div><div class="spec-grid"><div><small>Габариты</small><b>${p.dimensions}</b></div><div><small>Конструкция</small><b>Индивидуальное исполнение</b></div></div><div class="option-block"><span class="option-title">Материал</span><select id="material"><option>${p.material}</option><option>Натуральный шпон и массив</option><option>Плотная мебельная ткань</option><option>МДФ с матовым покрытием</option></select></div><div class="option-block"><span class="option-title">Оттенок</span><div class="swatches">${['#b8a58d','#d0c6b8','#927b66','#55534d'].map((c,i)=>`<button type="button" data-color="${c}" class="${i===0?'selected':''}" style="background:${c}" aria-label="Выбрать оттенок ${i+1}"></button>`).join('')}</div></div><div class="modal-actions"><a class="btn btn-dark" id="orderLink" href="#">Заказать ↗</a><a class="text-link" href="./index.html#contacts" id="consultLink">Получить консультацию →</a></div><p class="fineprint">Итоговая стоимость зависит от размеров, материалов и комплектации.</p></div></div></div>`;
 let viewerCleanup=()=>{};
 const close=()=>{viewerCleanup();document.removeEventListener('keydown',escKey);root.innerHTML='';document.body.classList.remove('modal-open')};
 document.body.classList.add('modal-open');
 document.querySelector('#closeModal').onclick=close;
 document.querySelector('#productBackdrop').addEventListener('click',e=>{if(e.target.id==='productBackdrop')close()});
 const escKey=e=>{if(e.key==='Escape'){close();document.removeEventListener('keydown',escKey)}};
 document.addEventListener('keydown',escKey);
 const updateOrder=()=>{const material=document.querySelector('#material').value;document.querySelector('#orderLink').href=`https://wa.me/77000000000?text=${encodeURIComponent(`Здравствуйте! Интересует ${p.name}. Материал: ${material}.`)}`};
 document.querySelector('#material').onchange=updateOrder;updateOrder();
 let chosen=p.color;
 document.querySelectorAll('[data-color]').forEach(b=>b.onclick=()=>{chosen=b.dataset.color;document.querySelectorAll('[data-color]').forEach(x=>x.classList.toggle('selected',x===b));if(window.updateFurnitureColor)window.updateFurnitureColor(chosen)});
 viewerCleanup=startViewer(p);
 document.querySelector('#resetView').onclick=()=>window.resetFurnitureView?.();
}
function showProject(i){const p=projects[i],root=document.querySelector('#modalRoot');root.innerHTML=`<div class="modal-backdrop" id="projectBackdrop"><div class="portfolio-modal"><button class="modal-close" id="closeProject">×</button><div class="brand-image"><img src="${p.image}" alt="${esc(p.title)}"></div><div class="portfolio-modal-copy"><div class="eyebrow">${p.type}</div><h2>${p.title}</h2><p>${p.desc}</p><button class="text-link" id="nextProject">Следующий проект →</button></div></div></div>`;document.querySelector('#closeProject').onclick=()=>root.innerHTML='';document.querySelector('#projectBackdrop').onclick=e=>{if(e.target.id==='projectBackdrop')root.innerHTML=''};document.querySelector('#nextProject').onclick=()=>showProject((i+1)%projects.length)}
let renderer,controls,scene,camera,animation,viewerResizeObserver,viewerCleanupCurrent;
function startViewer(p){
 const el=document.querySelector('#threeMount');if(!el)return ()=>{};
 // Dispose any previous viewer before creating another one.
 viewerCleanupCurrent?.();
 scene=new THREE.Scene();scene.background=new THREE.Color('#eeeae3');
 const isSmall=window.matchMedia('(max-width: 760px)').matches || window.matchMedia('(pointer: coarse)').matches;
 camera=new THREE.PerspectiveCamera(38,1,.05,200);
 let target=new THREE.Vector3(0,.95,0);
 let fitDistance=6;
 const viewDirection=new THREE.Vector3(1,.62,1).normalize();
 const setCameraForSize=()=>{
   const w=Math.max(1,el.clientWidth),h=Math.max(1,el.clientHeight),aspect=w/h;
   camera.aspect=aspect;
   camera.fov=aspect<.72?39:35;
   camera.updateProjectionMatrix();
   const verticalFov=THREE.MathUtils.degToRad(camera.fov);
   const horizontalFov=2*Math.atan(Math.tan(verticalFov/2)*aspect);
   const limitingFov=Math.min(verticalFov,horizontalFov);
   const distance=fitDistance/Math.sin(limitingFov/2)*1.16;
   camera.position.copy(target).addScaledVector(viewDirection,distance);
   camera.lookAt(target);
   if(controls){controls.target.copy(target);controls.minDistance=fitDistance*1.08;controls.maxDistance=fitDistance*4.5;controls.update()}
   renderer.setSize(w,h,false);
 };
 renderer=new THREE.WebGLRenderer({antialias:!isSmall,alpha:false,powerPreference:'high-performance'});
 renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,isSmall?1.35:1.75));
 renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.12;
 renderer.shadowMap.enabled=!isSmall;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
 renderer.domElement.setAttribute('aria-label','Вращайте 3D-модель пальцем или мышью');
 renderer.domElement.style.touchAction='none';renderer.domElement.style.display='block';renderer.domElement.style.width='100%';renderer.domElement.style.height='100%';
 el.appendChild(renderer.domElement);
 scene.add(new THREE.HemisphereLight(0xffffff,0xb2a99b,2.1));
 const key=new THREE.DirectionalLight(0xffffff,isSmall?2.3:3.0);key.position.set(4,7,5);key.castShadow=!isSmall;scene.add(key);
 const fill=new THREE.DirectionalLight(0xffead2,.9);fill.position.set(-4,3,-3);scene.add(fill);
 const floor=new THREE.Mesh(new THREE.PlaneGeometry(200,200),new THREE.MeshStandardMaterial({color:'#e4dfd6',roughness:.92}));floor.rotation.x=-Math.PI/2;floor.position.y=-.04;scene.add(floor);
 const group=new THREE.Group();scene.add(group);
 const fabric=new THREE.MeshStandardMaterial({color:p.color,roughness:.88});
 const wood=new THREE.MeshStandardMaterial({color:'#947456',roughness:.65});
 const metal=new THREE.MeshStandardMaterial({color:'#554e45',metalness:.45,roughness:.45});
 const dark=new THREE.MeshStandardMaterial({color:'#705c49',roughness:.7});
 const box=(w,h,d,x,y,z,mat)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);m.position.set(x,y,z);m.castShadow=!isSmall;m.receiveShadow=!isSmall;group.add(m);return m};
 const cyl=(r,h,x,y,z,mat)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,20),mat);m.position.set(x,y,z);m.castShadow=!isSmall;group.add(m)};
 if(p.kind==='sofa'){
   box(2.5,.48,1.05,0,.55,0,fabric);box(2.42,.82,.24,0,1.05,-.43,fabric);box(.34,.68,1.05,-1.08,.76,0,fabric);box(.34,.68,1.05,1.08,.76,0,fabric);
   [-.72,0,.72].forEach(x=>{box(.72,.2,.77,x,.91,.06,fabric);box(.72,.58,.22,x,1.28,-.29,fabric)});[-.95,.95].forEach(x=>[-.38,.38].forEach(z=>cyl(.045,.24,x,.14,z,wood)));
 }else if(p.kind==='bed'){
   box(2.35,.34,2.5,0,.45,0,wood);box(2.25,.24,2.38,0,.72,.03,fabric);box(2.38,1.12,.2,0,1,-1.2,wood);box(2.2,.22,2.28,0,.91,.02,new THREE.MeshStandardMaterial({color:'#e4ddd2'}));[-1,1].forEach(x=>[-1,1].forEach(z=>cyl(.05,.35,x,.18,z,wood)));
 }else if(p.kind==='table'){
   box(2.1,.16,1,0,.95,0,wood);[-.82,.82].forEach(x=>[-.32,.32].forEach(z=>box(.12,.9,.12,x,.47,z,metal)));
 }else{
   box(2,2.1,.62,0,1.08,0,wood);box(.94,2,.045,-.49,1.1,.34,fabric);box(.94,2,.045,.49,1.1,.34,fabric);box(.025,1.9,.04,0,1.1,.38,metal);for(let y=.55;y<1.9;y+=.42)box(1.82,.035,.52,0,y,-.015,dark);if(p.kind==='kitchen')box(2.2,.12,.78,0,2.18,.05,dark);
 }
 const bounds=new THREE.Box3().setFromObject(group);
 if(!bounds.isEmpty()){
   const sphere=bounds.getBoundingSphere(new THREE.Sphere());
   target.copy(sphere.center);
   fitDistance=Math.max(sphere.radius,1);
 }
 controls=new OrbitControls(camera,renderer.domElement);
 controls.enableDamping=true;controls.dampingFactor=.085;controls.enablePan=false;controls.rotateSpeed=isSmall?.62:.85;controls.zoomSpeed=isSmall?.72:.8;
 controls.minDistance=fitDistance*1.08;controls.maxDistance=fitDistance*4.5;controls.maxPolarAngle=Math.PI/2.02;controls.target.copy(target);controls.update();
 setCameraForSize();const initialPosition=camera.position.clone();
 window.resetFurnitureView=()=>{camera.position.copy(initialPosition);controls.target.copy(target);controls.update()};
 window.updateFurnitureColor=c=>{fabric.color.set(c)};
 const resize=()=>{if(!el.isConnected)return;setCameraForSize()};
 if('ResizeObserver' in window){viewerResizeObserver=new ResizeObserver(resize);viewerResizeObserver.observe(el)}
 window.addEventListener('resize',resize,{passive:true});window.addEventListener('orientationchange',resize,{passive:true});
 let active=true;
 const animate=()=>{if(!active)return;animation=requestAnimationFrame(animate);controls.update();renderer.render(scene,camera)};animate();
 const cleanup=()=>{
   if(!active)return;active=false;cancelAnimationFrame(animation);viewerResizeObserver?.disconnect();viewerResizeObserver=null;
   window.removeEventListener('resize',resize);window.removeEventListener('orientationchange',resize);
   controls.dispose();scene.traverse(o=>{if(o.isMesh){o.geometry.dispose();if(Array.isArray(o.material))o.material.forEach(m=>m.dispose());else o.material.dispose()}});
   renderer.dispose();renderer.domElement.remove();window.resetFurnitureView=undefined;window.updateFurnitureColor=undefined;
   if(viewerCleanupCurrent===cleanup)viewerCleanupCurrent=null;
 };
 viewerCleanupCurrent=cleanup;return cleanup;
}
if(document.body.dataset.page==='home')initHome();else initCatalog();
