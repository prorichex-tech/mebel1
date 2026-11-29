import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { ArrowUpRight, Menu, X, ArrowRight, ChevronDown, ChevronLeft, ChevronRight, RotateCcw, Move3D, Check, Phone, MapPin, Clock, Send } from 'lucide-react';

type Product = {id:number; name:string; category:string; desc:string; material:string; price:string; dimensions:string; image:string; color:string; kind:string};
const photos = {
  hero:'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1800&q=88',
  sofa:'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=900&q=85',
  wardrobe:'https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=900&q=85',
  kitchen:'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1100&q=85',
  bed:'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=900&q=85',
  table:'https://images.unsplash.com/photo-1499933374294-4584851497cc?w=900&q=85',
  living:'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900&q=85',
  production:'https://images.unsplash.com/photo-1620626011761-996317b8d101?w=1000&q=85',
  project1:'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1100&q=85',
  project2:'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=900&q=85',
  project3:'https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=900&q=85',
  material:'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1000&q=85'
};
const products: Product[] = [
 {id:1,name:'Диван «Линия»',category:'Диваны',desc:'Лаконичный диван с глубоким посадочным местом и мягкими съёмными подушками.',material:'Рогожка, массив бука',price:'от 485 000 ₸',dimensions:'220 × 92 × 84 см',image:photos.sofa,color:'#b8a58d',kind:'sofa'},
 {id:2,name:'Диван «Тихий берег»',category:'Диваны',desc:'Модульная композиция для просторной гостиной. Мягкая геометрия и спокойный силуэт.',material:'Букле, фанера',price:'от 620 000 ₸',dimensions:'280 × 105 × 78 см',image:photos.living,color:'#d0c6b8',kind:'sofa'},
 {id:3,name:'Шкаф «Контур»',category:'Шкафы',desc:'Встроенная система хранения с лаконичными фасадами и продуманным наполнением.',material:'МДФ, шпон дуба',price:'Стоимость по запросу',dimensions:'240 × 60 × 260 см',image:photos.wardrobe,color:'#98785a',kind:'wardrobe'},
 {id:4,name:'Кровать «Норд»',category:'Кровати',desc:'Мягкое изголовье, визуально лёгкое основание и комфортная высота.',material:'Текстиль, массив',price:'от 395 000 ₸',dimensions:'180 × 210 × 105 см',image:photos.bed,color:'#b9aa9a',kind:'bed'},
 {id:5,name:'Кухня «Тёплый минимализм»',category:'Кухни',desc:'Фасады с натуральной текстурой и функциональная организация рабочей зоны.',material:'МДФ, шпон, камень',price:'Стоимость по запросу',dimensions:'Индивидуальные размеры',image:photos.kitchen,color:'#a58b70',kind:'kitchen'},
 {id:6,name:'Комод «Тактильность»',category:'Комоды',desc:'Чистые линии, выразительная фактура дерева и аккуратная фурнитура.',material:'Шпон дуба, металл',price:'от 185 000 ₸',dimensions:'160 × 45 × 78 см',image:photos.table,color:'#a67d57',kind:'wardrobe'},
 {id:7,name:'Стол «Равновесие»',category:'Столы',desc:'Столешница с мягко скруглёнными краями на устойчивом основании.',material:'Массив дуба',price:'от 210 000 ₸',dimensions:'180 × 90 × 75 см',image:photos.table,color:'#a67d57',kind:'table'},
 {id:8,name:'Гостиная «Монолит»',category:'Гостиные',desc:'Единая композиция хранения с открытыми нишами и закрытыми фасадами.',material:'МДФ, шпон',price:'Стоимость по запросу',dimensions:'По проекту',image:photos.living,color:'#aa9b8b',kind:'wardrobe'}
];
const categories = ['Все','Шкафы','Диваны','Кровати','Кухни','Комоды','Столы','Гостиные'];
const projects = [
 {title:'Кухня в спокойных тонах',type:'Кухня · Алматы',desc:'Фасады под натуральный дуб, каменная рабочая поверхность и скрытая система хранения.',image:photos.project1},
 {title:'Гардеробная в спальне',type:'Шкафы · Усть-Каменогорск',desc:'Встроенная система до потолка с открытыми секциями и мягкой подсветкой.',image:photos.project2},
 {title:'Гостиная для загородного дома',type:'Комплексный проект · Восточный Казахстан',desc:'Мягкая зона и мебель для хранения в единой природной палитре.',image:photos.project3}
];

function BrandImage({src,alt,className=''}:{src:string;alt:string;className?:string}) {
 return <div className={`brand-image ${className}`}><img src={src} alt={alt} loading="lazy"/></div>;
}

function Furniture3D({product,onClose}:{product:Product;onClose:()=>void}) {
 const mount = useRef<HTMLDivElement>(null);
 const controlsRef = useRef<OrbitControls|null>(null);
 useEffect(()=>{
  const el=mount.current; if(!el) return;
  const scene=new THREE.Scene(); scene.background=new THREE.Color('#eeeae3');
  const camera=new THREE.PerspectiveCamera(34,el.clientWidth/el.clientHeight,0.1,100); camera.position.set(4.2,3.1,5.2);
  const renderer=new THREE.WebGLRenderer({antialias:true,alpha:false}); renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)); renderer.setSize(el.clientWidth,el.clientHeight); renderer.shadowMap.enabled=true; renderer.shadowMap.type=THREE.PCFSoftShadowMap; renderer.outputColorSpace=THREE.SRGBColorSpace; renderer.toneMapping=THREE.ACESFilmicToneMapping; renderer.toneMappingExposure=1.15; el.appendChild(renderer.domElement);
  scene.add(new THREE.HemisphereLight(0xffffff,0xb2a99b,2.1));
  const key=new THREE.DirectionalLight(0xffffff,3.2); key.position.set(4,7,5); key.castShadow=true; scene.add(key);
  const fill=new THREE.DirectionalLight(0xffead2,1.1); fill.position.set(-4,3,-3); scene.add(fill);
  const floor=new THREE.Mesh(new THREE.PlaneGeometry(200,200),new THREE.MeshStandardMaterial({color:'#e4dfd6',roughness:0.92})); floor.rotation.x=-Math.PI/2; floor.position.y=-0.04; floor.receiveShadow=true; scene.add(floor);
  const group=new THREE.Group(); scene.add(group);
  const fabric=new THREE.MeshStandardMaterial({color:product.color,roughness:0.88});
  const dark=new THREE.MeshStandardMaterial({color:'#705c49',roughness:0.7});
  const wood=new THREE.MeshStandardMaterial({color:'#947456',roughness:0.65});
  const metal=new THREE.MeshStandardMaterial({color:'#554e45',metalness:0.65,roughness:0.35});
  const box=(w:number,h:number,d:number,x:number,y:number,z:number,mat:THREE.Material,round=false)=>{
   const geo=new THREE.BoxGeometry(w,h,d,round?3:1,round?3:1,round?3:1);
   const mesh=new THREE.Mesh(geo,mat); mesh.position.set(x,y,z); mesh.castShadow=true; mesh.receiveShadow=true; group.add(mesh); return mesh;
  };
  const cyl=(r:number,h:number,x:number,y:number,z:number,mat:THREE.Material)=>{
   const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,24),mat);m.position.set(x,y,z);m.castShadow=true;group.add(m);
  };
  if(product.kind==='sofa'){
   box(2.5,.48,1.05,0,.55,0,fabric); box(2.42,.82,.24,0,1.05,-.43,fabric);
   box(.34,.68,1.05,-1.08,.76,0,fabric); box(.34,.68,1.05,1.08,.76,0,fabric);
   [-.72,0,.72].forEach(x=>{box(.72,.2,.77,x,.91,.06,fabric);box(.72,.58,.22,x,1.28,-.29,fabric);});
   [-.95,.95].forEach(x=>[-.38,.38].forEach(z=>cyl(.045,.24,x,.14,z,wood)));
  } else if(product.kind==='bed'){
   box(2.35,.34,2.5,0,.45,0,wood);box(2.25,.24,2.38,0,.72,.03,fabric);box(2.38,1.12,.2,0,1.0,-1.2,wood);
   box(2.2,.22,2.28,0,.91,.02,new THREE.MeshStandardMaterial({color:'#e4ddd2',roughness:1}));
   [-1,1].forEach(x=>[-1,1].forEach(z=>cyl(.05,.35,x,.18,z,wood)));
  } else if(product.kind==='table'){
   box(2.1,.16,1.0,0,.95,0,wood);[-.82,.82].forEach(x=>[-.32,.32].forEach(z=>box(.12,.9,.12,x,.47,z,metal)));
  } else {
   box(2.0,2.1,.62,0,1.08,0,wood);
   box(.94,2.0,.045,-.49,1.1,.34,fabric);box(.94,2.0,.045,.49,1.1,.34,fabric);
   box(.025,1.9,.04,0,1.1,.38,metal);
   for(let y=.55;y<1.9;y+=.42) box(1.82,.035,.52,0,y,-.015,dark);
   if(product.kind==='kitchen'){box(2.2,.12,.78,0,2.18,.05,dark);}
  }
  const controls=new OrbitControls(camera,renderer.domElement); controls.enableDamping=true; controls.dampingFactor=.06; controls.minDistance=3; controls.maxDistance=10; controls.maxPolarAngle=Math.PI/2.02; controls.target.set(0,.95,0); controlsRef.current=controls;
  let frame=0; const animate=()=>{frame=requestAnimationFrame(animate);controls.update();renderer.render(scene,camera)}; animate();
  const resize=()=>{if(!el)return;camera.aspect=el.clientWidth/el.clientHeight;camera.updateProjectionMatrix();renderer.setSize(el.clientWidth,el.clientHeight)};
  const observer=new ResizeObserver(resize);observer.observe(el);
  return ()=>{cancelAnimationFrame(frame);observer.disconnect();controls.dispose();renderer.dispose();scene.traverse(o=>{if(o instanceof THREE.Mesh){o.geometry.dispose();const m=o.material;if(Array.isArray(m))m.forEach(x=>x.dispose());else m.dispose()}});el.removeChild(renderer.domElement)};
 },[product]);
 const reset=()=>{if(controlsRef.current){controlsRef.current.reset()}};
 return <div className="viewer-wrap"><div className="viewer-top"><span><Move3D size={15}/> Интерактивный просмотр</span><button onClick={reset} aria-label="Сбросить вид"><RotateCcw size={16}/> Сбросить</button></div><div ref={mount} className="three-mount"/><div className="viewer-hint">Поворачивайте модель мышью · Колесо для масштаба</div></div>;
}

function ProductModal({product,onClose}:{product:Product;onClose:()=>void}) {
 const [color,setColor]=useState(product.color); const [material,setMaterial]=useState(product.material);
 useEffect(()=>{const key=(e:KeyboardEvent)=>{if(e.key==='Escape')onClose()};window.addEventListener('keydown',key);document.body.style.overflow='hidden';return()=>{window.removeEventListener('keydown',key);document.body.style.overflow=''}},[onClose]);
 const wa=`https://wa.me/77000000000?text=${encodeURIComponent(`Здравствуйте! Интересует ${product.name}. Материал: ${material}.`)}`;
 return <div className="modal-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)onClose()}}><div className="product-modal"><button className="modal-close" onClick={onClose} aria-label="Закрыть"><X/></button><div className="modal-info"><div className="eyebrow">{product.category} / КОЛЛЕКЦИЯ</div><h2>{product.name}</h2><p className="modal-desc">{product.desc}</p><div className="price">{product.price}</div><div className="spec-grid"><div><small>Габариты</small><b>{product.dimensions}</b></div><div><small>Конструкция</small><b>Индивидуальное исполнение</b></div></div><div className="option-block"><span className="option-title">Материал</span><select value={material} onChange={e=>setMaterial(e.target.value)}><option>{product.material}</option><option>Натуральный шпон и массив</option><option>Плотная мебельная ткань</option><option>МДФ с матовым покрытием</option></select></div><div className="option-block"><span className="option-title">Оттенок</span><div className="swatches">{['#b8a58d','#d0c6b8','#927b66','#55534d'].map(c=><button key={c} className={color===c?'selected':''} style={{background:c}} onClick={()=>setColor(c)} aria-label={`Выбрать оттенок ${c}`}/>)}</div></div><div className="modal-actions"><a className="btn btn-dark" href={wa} target="_blank" rel="noreferrer">Заказать <ArrowUpRight size={16}/></a><a className="text-link" href="#contacts" onClick={onClose}>Получить консультацию <ArrowRight size={16}/></a></div><p className="fineprint">Итоговая стоимость зависит от размеров, материалов и комплектации.</p></div><div className="modal-visual"><Furniture3D product={{...product,color}} onClose={onClose}/></div></div></div>;
}

function CatalogPage(){
 const selected = new URLSearchParams(window.location.search).get('category');
 const chosen = categories.filter(c=>c!=='Все').find(c=>c===selected) || null;
 const items = chosen ? products.filter(p=>p.category===chosen) : [];
 const categoryPhotos:Record<string,string> = {
  'Шкафы':photos.wardrobe, 'Диваны':photos.sofa, 'Кровати':photos.bed,
  'Кухни':photos.kitchen, 'Комоды':photos.table, 'Столы':photos.table, 'Гостиные':photos.living
 };
 return <div className="catalog-page">
  <header className="catalog-header"><a className="logo" href="/"><span className="logo-mark">В</span><span>Ваш проект<small>МЕБЕЛЬНОЕ ПРОИЗВОДСТВО</small></span></a><a className="catalog-home-link" href="/">На главную <ArrowUpRight size={15}/></a></header>
  <main className="catalog-main">
   {chosen ? <>
    <a className="catalog-back" href="/catalog.html"><ArrowRight size={15}/> Все каталоги</a>
    <div className="catalog-title-row"><div><div className="eyebrow">КАТАЛОГ МЕБЕЛИ</div><h1>{chosen}</h1></div></div>
    <div className="product-grid catalog-products">{items.map(p=><article className="product-card" key={p.id}>
      <a className="product-image" href={`/catalog.html?category=${encodeURIComponent(chosen)}`}><BrandImage src={p.image} alt={p.name}/></a>
      <div className="product-meta"><span>{p.category}</span><span>{p.price}</span></div><div className="product-title-static">{p.name}</div><p>{p.desc}</p>
     </article>)}</div>
   </> : <>
    <div className="eyebrow">ВАШ ПРОЕКТ</div><h1>Каталоги мебели</h1>
    <div className="catalog-index-grid">{categories.filter(c=>c!=='Все').map(c=><a className="catalog-index-card" key={c} href={`/catalog.html?category=${encodeURIComponent(c)}`}>
      <BrandImage src={categoryPhotos[c]} alt={c}/><span>{c}<ArrowUpRight size={17}/></span>
     </a>)}</div>
   </>}
  </main>
 </div>;
}

export default function App(){
 if (window.location.pathname.endsWith('/catalog.html')) return <CatalogPage/>;
 const [active,setActive]=useState<Product|null>(null); const [mobileOpen,setMobileOpen]=useState(false); const [sent,setSent]=useState(false); const [portfolio,setPortfolio]=useState<number|null>(null);
 const go=(id:string)=>{document.getElementById(id)?.scrollIntoView({behavior:'smooth'});setMobileOpen(false)};
 const submit=(e:React.FormEvent<HTMLFormElement>)=>{e.preventDefault();const form=e.currentTarget;const data=new FormData(form);const message=`Заявка с сайта «Ваш проект»\nИмя: ${data.get('name')}\nТелефон: ${data.get('phone')}\nИнтересует: ${data.get('interest')}\nКомментарий: ${data.get('comment')||'Не указан'}`;window.open(`https://wa.me/77000000000?text=${encodeURIComponent(message)}`,'_blank','noopener,noreferrer');setSent(true)};
 return <div className="site">
  <header className="header"><a className="logo" href="#home" onClick={()=>go('home')}><span className="logo-mark">В</span><span>Ваш проект<small>МЕБЕЛЬНОЕ ПРОИЗВОДСТВО</small></span></a><nav className={mobileOpen?'nav open':'nav'}><a href="#home" onClick={()=>go('home')}>Главная</a><a href="/catalog.html">Каталог</a><a href="#works" onClick={()=>go('works')}>Наши работы</a><a href="#about" onClick={()=>go('about')}>О компании</a><a href="#contacts" onClick={()=>go('contacts')}>Контакты</a></nav><a className="header-contact" href="#contacts" onClick={()=>go('contacts')}>Обсудить проект <ArrowUpRight size={15}/></a><button className="menu-toggle" onClick={()=>setMobileOpen(!mobileOpen)} aria-label="Меню">{mobileOpen?<X/>:<Menu/>}</button></header>
  <main>
   <section className="hero" id="home"><img className="hero-photo" src={photos.hero} alt="Интерьер гостиной с мебелью"/><div className="hero-shade"/><div className="hero-content"><div className="eyebrow light">МЕБЕЛЬНОЕ ПРОИЗВОДСТВО · ИНДИВИДУАЛЬНЫЕ РЕШЕНИЯ</div><h1>Мебель, которая становится частью вашего пространства</h1><p>Создаём мебель, в которой продумана каждая деталь — от первого эскиза до последнего штриха.</p><div className="hero-actions"><a className="btn btn-light" href="/catalog.html">Смотреть каталог <ArrowUpRight size={16}/></a><a className="hero-link" href="#works" onClick={()=>go('works')}>Наши работы <ArrowRight size={16}/></a></div></div><div className="hero-note">ФОРМА · МАТЕРИАЛ · ПРОСТРАНСТВО</div></section>
   <section className="intro section" id="about"><div className="intro-label">О компании</div><div className="intro-copy"><h2>Мы создаём мебель, которая точно соответствует вашему представлению о доме.</h2><p>«Ваш проект» — мебельное производство полного цикла. Объединяем опыт мастеров, современные технологии и внимательное отношение к деталям, чтобы каждый предмет органично жил в своём пространстве.</p><a className="text-link" href="#company" onClick={()=>go('company')}>Подробнее о производстве <ArrowRight size={16}/></a></div><BrandImage src={photos.material} alt="Детали интерьера и мебельных материалов" className="intro-image"/></section>
   <section className="new-collection section" id="new-collection"><div className="section-head"><div><div className="eyebrow">СВЕЖИЕ ПОСТУПЛЕНИЯ</div><h2>Новая коллекция</h2><p className="section-sub">Новые модели мебели, которые уже можно найти в каталогах.</p></div><a className="text-link" href="/catalog.html">Все каталоги <ArrowRight size={16}/></a></div><div className="product-grid">{products.slice(0,6).map(p=><article className="product-card" key={p.id}><button className="product-image" onClick={()=>setActive(p)}><BrandImage src={p.image} alt={p.name}/></button><div className="product-meta"><span>{p.category}</span><span>{p.price}</span></div><button className="product-title product-title-static" onClick={()=>setActive(p)}>{p.name}<ArrowUpRight size={16}/></button><p>{p.desc}</p></article>)}</div></section>
   <section className="catalog-link-section"><div><div className="eyebrow">КАТАЛОГИ</div><h2>Выберите направление</h2></div><a className="btn btn-dark" href="/catalog.html">Перейти в каталоги <ArrowUpRight size={16}/></a></section>
   <section className="feature section"><BrandImage src={photos.production} alt="Мастерская мебельного производства" className="feature-image"/><div className="feature-copy"><div className="eyebrow">СОБСТВЕННОЕ ПРОИЗВОДСТВО</div><h2>Точность в деталях. Свобода в решениях.</h2><p>Мы контролируем каждый этап изготовления: подбираем материалы, проверяем геометрию, уделяем внимание соединениям и финишной обработке.</p><div className="feature-points"><div><Check size={16}/> Подбор материалов под задачу</div><div><Check size={16}/> Надёжная фурнитура и конструкции</div><div><Check size={16}/> Контроль качества на каждом этапе</div></div><a className="text-link" href="#company" onClick={()=>go('company')}>Как мы работаем <ArrowRight size={16}/></a></div></section>
   <section className="works section" id="works"><div className="section-head"><div><div className="eyebrow">ПОРТФОЛИО</div><h2>Пространства, созданные вместе</h2></div><span className="muted-note">Каждый проект начинается с диалога</span></div><div className="works-grid">{projects.map((p,i)=><button className={`work-card work-${i}`} key={p.title} onClick={()=>setPortfolio(i)}><BrandImage src={p.image} alt={p.title}/><div className="work-caption"><div><span>{p.type}</span><h3>{p.title}</h3></div><span className="round-arrow"><ArrowUpRight size={18}/></span></div></button>)}</div></section>
   <section className="company section" id="company"><div className="company-copy"><div className="eyebrow">ВАШ ПРОЕКТ · ПРОИЗВОДСТВО</div><h2>Опыт, который чувствуется в каждом соединении.</h2><p>Уже 12 лет мы создаём мебель для частных интерьеров и общественных пространств. За это время выстроили собственный производственный процесс, собрали команду специалистов и научились находить точный баланс между эстетикой и практичностью.</p><p>Работаем с натуральным шпоном, массивом, современными плитными материалами, текстилем и надёжной фурнитурой. Подбираем решение не по шаблону, а под конкретную задачу и пространство.</p><a className="text-link" href="#contacts" onClick={()=>go('contacts')}>Обсудить ваш проект <ArrowRight size={16}/></a></div><div className="company-images"><BrandImage src={photos.production} alt="Рабочее пространство производства"/><BrandImage src={photos.material} alt="Материалы и текстуры" className="company-small"/></div></section>
   <section className="contact-band"><div><div className="eyebrow light">ВАШ ПРОЕКТ</div><h2>Давайте создадим пространство, в котором всё на своём месте.</h2></div><a className="btn btn-light" href="#contacts" onClick={()=>go('contacts')}>Связаться с нами <ArrowUpRight size={16}/></a></section>
   <section className="contacts section" id="contacts"><div className="contact-intro"><div className="eyebrow">КОНТАКТЫ</div><h2>Расскажите, какую мебель вы хотите.</h2><p>Обсудим задачу, подберём материалы и предложим решение под ваше пространство.</p><div className="contact-details"><a href="tel:+77000000000"><Phone size={17}/> +7 (700) 000-00-00</a><a href="https://wa.me/77000000000" target="_blank"><Send size={17}/> WhatsApp</a><span><MapPin size={17}/> Усть-Каменогорск, Казахстан</span><span><Clock size={17}/> Пн–Сб, 09:00–18:00</span><a href="https://instagram.com/" target="_blank"><span className="instagram-mark">◎</span> Instagram</a></div></div><form className="contact-form" onSubmit={submit}><label>Ваше имя<input name="name" required placeholder="Как к вам обращаться"/></label><label>Телефон<input name="phone" required type="tel" placeholder="+7 (___) ___-__-__"/></label><label>Что вас интересует?<select name="interest" defaultValue=""><option value="" disabled>Выберите направление</option><option>Кухня</option><option>Шкаф или гардеробная</option><option>Мягкая мебель</option><option>Комплексное решение</option><option>Другое</option></select></label><label>Комментарий<textarea name="comment" rows={3} placeholder="Кратко опишите задачу"/></label><button className="btn btn-dark" type="submit">{sent?'Заявка подготовлена':'Отправить заявку'} <ArrowUpRight size={16}/></button><small>{sent?'Спасибо! Для отправки заявки свяжитесь с нами по телефону или WhatsApp.':'Нажимая кнопку, вы соглашаетесь на обработку персональных данных.'}</small></form></section>
  </main>
  <footer className="footer"><a className="logo footer-logo" href="#home"><span className="logo-mark">В</span><span>Ваш проект<small>МЕБЕЛЬНОЕ ПРОИЗВОДСТВО</small></span></a><span>Мебель, созданная под ваше пространство.</span><div><a href="/catalog.html">Каталог</a><a href="#works">Работы</a><a href="#contacts">Контакты</a></div><small>© 2026 Ваш проект. Все права защищены.</small></footer>
  {active&&<ProductModal product={active} onClose={()=>setActive(null)}/>}
  {portfolio!==null&&<div className="modal-backdrop portfolio-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)setPortfolio(null)}}><div className="portfolio-modal"><button className="modal-close" onClick={()=>setPortfolio(null)}><X/></button><BrandImage src={projects[portfolio].image} alt={projects[portfolio].title}/><div className="portfolio-modal-copy"><div className="eyebrow">{projects[portfolio].type}</div><h2>{projects[portfolio].title}</h2><p>{projects[portfolio].desc}</p><button className="text-link" onClick={()=>setPortfolio((portfolio+1)%projects.length)}>Следующий проект <ArrowRight size={16}/></button></div></div></div>}
 </div>;
}