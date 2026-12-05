const pizzas = [
  {name:'Méditerranéenne',type:'blanche',price:11,ingredients:'Thon, persillade, câpres, mozzarella',tag:'Saveurs du Sud'},
  {name:'Kebab',type:'blanche',price:11,ingredients:'Kebab, oignons confits, mozzarella, emmental'},
  {name:'Reine blanche',type:'blanche',price:11,ingredients:'Jambon de dinde, champignons, emmental, mozzarella'},
  {name:'Forestière',type:'blanche',price:11,ingredients:'Poulet, champignons, emmental, mozzarella'},
  {name:'Crèmière',type:'blanche',price:11,ingredients:'Emmental, mozzarella, roquefort, chèvre',tag:'Fromages'},
  {name:'Maya',type:'blanche',price:11,ingredients:'Emmental, chèvre, miel',tag:'Sucré-salé'},
  {name:'Paysanne',type:'blanche',price:11,ingredients:'Lardons de dinde, pommes de terre, oignons confits, mozzarella'},
  {name:'Campagnarde',type:'blanche',price:12,ingredients:'Poulet rôti, pommes de terre, oignons confits, mozzarella'},
  {name:'Fraîcheur',type:'blanche',price:12,ingredients:'Mozzarella, salade, tomate, parmesan, pesto, jambon de dinde'},
  {name:'Océanne',type:'blanche',price:12,ingredients:'Saumon, persillade'},
  {name:'Boisé',type:'blanche',price:13,ingredients:'Poulet, poivrons, mozzarella, sauce fromagère'},
  {name:'Tartiflette',type:'blanche',price:13,ingredients:'Lardons, pommes de terre, oignons confits, mozzarella, reblochon'},
  {name:'Moitié / Moitié',type:'rouge',price:9,ingredients:'Anchois et fromage'},
  {name:'Anchois',type:'rouge',price:9,ingredients:'Anchois'},
  {name:'Fromage',type:'rouge',price:9,ingredients:'Fromage'},
  {name:'Royale',type:'rouge',price:11,ingredients:'Mozzarella, jambon de dinde, champignons, emmental',tag:'Classique'},
  {name:'4 fromages',type:'rouge',price:11,ingredients:'Emmental, mozzarella, roquefort, chèvre',tag:'Fromages'},
  {name:'L’Orientale',type:'rouge',price:11,ingredients:'Merguez, poivrons, emmental'},
  {name:'Arménienne',type:'rouge',price:11,ingredients:'Bœuf, persillade, oignons confits, huile'},
  {name:'Viande hachée',type:'rouge',price:11,ingredients:'Bœuf, persillade, oignons confits, huile, mozzarella'},
  {name:'Thon / Mozza',type:'rouge',price:11,ingredients:'Thon, mozzarella'},
  {name:'Chorizo poivrons',type:'rouge',price:11,ingredients:'Mozzarella, emmental'},
  {name:'Aubergine parmesan',type:'rouge',price:11,ingredients:'Mozzarella, parmesan'},
  {name:'Parmesane',type:'rouge',price:12,ingredients:'Mozzarella, tomate cerise, pesto, parmesan, jambon'},
  {name:'Italienne',type:'rouge',price:12,ingredients:'Mélange de salade, tomate, parmesan, pesto, jambon'},
  {name:'Napolitaine',type:'rouge',price:12,ingredients:'Mozzarella, anchois, câpres, pesto'},
  {name:'La reine marguerite',type:'rouge',price:12,ingredients:'Mozzarella fraîche italienne, huile, basilic, noix, tomate cerise'},
  {name:'Végétarienne',type:'rouge',price:13,ingredients:'Oignons confits, aubergine, poivron, mozzarella'},
  {name:'Moussaka',type:'rouge',price:13,ingredients:'Viande hachée, oignons confits, persil, aubergine, mozzarella'},
  {name:'Thon persillade',type:'rouge',price:13,ingredients:'Oignons confits, thon, persillade'},
  {name:'Di Buffala',type:'rouge',price:13,ingredients:'Tomate, salade, jambon de dinde, parmesan, tomate, pesto, mozzarella fraîche italienne'}
];

const grid=document.getElementById('pizza-grid');
if(grid){
 const buttons=[...document.querySelectorAll('.filter')], count=document.getElementById('pizza-count'), search=document.getElementById('pizza-search'), clear=document.getElementById('clear-search'), empty=document.getElementById('no-results');
 const params=new URLSearchParams(location.search); let active=['blanche','rouge'].includes(params.get('type'))?params.get('type'):'all';
 const formatPrice=n=>n.toFixed(2).replace('.',',')+' €';
 const render=()=>{const q=(search.value||'').trim().normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();const found=pizzas.filter(p=>(active==='all'||p.type===active)&&(`${p.name} ${p.ingredients}`.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().includes(q)));
 grid.innerHTML=found.map(p=>`<article class="pizza-card"><div class="pizza-top"><span class="pizza-type ${p.type}">${p.type==='blanche'?'SAUCE BLANCHE':'SAUCE ROUGE'}</span>${p.tag?`<span class="pizza-tag">${p.tag}</span>`:''}</div><h3>${p.name}</h3><p>${p.ingredients}</p><div class="pizza-bottom"><strong>${formatPrice(p.price)}</strong></div></article>`).join('');count.textContent=`${found.length} pizza${found.length>1?'s':''}`;empty.hidden=found.length!==0;clear.hidden=!q;buttons.forEach(b=>{b.classList.toggle('active',b.dataset.filter===active);b.setAttribute('aria-pressed',String(b.dataset.filter===active));});};
 buttons.forEach(b=>b.addEventListener('click',()=>{active=b.dataset.filter;const u=new URL(location.href);if(active==='all')u.searchParams.delete('type');else u.searchParams.set('type',active);history.replaceState(null,'',u);render();}));search.addEventListener('input',render);clear.addEventListener('click',()=>{search.value='';render();search.focus()});document.getElementById('reset-filters').addEventListener('click',()=>{active='all';search.value='';render()});render();
}
const toggle=document.getElementById('menu-toggle'), nav=document.getElementById('navigation');
function closeMenu(){nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','Ouvrir le menu');}
toggle.addEventListener('click',()=>{let on=!nav.classList.contains('open');nav.classList.toggle('open',on);toggle.setAttribute('aria-expanded',String(on));toggle.setAttribute('aria-label',on?'Fermer le menu':'Ouvrir le menu');});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});document.addEventListener('click',e=>{if(!nav.contains(e.target)&&!toggle.contains(e.target))closeMenu();});window.addEventListener('resize',()=>{if(innerWidth>850)closeMenu();});
document.getElementById('year').textContent=new Date().getFullYear();
if('IntersectionObserver' in window){const obs=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');obs.unobserve(e.target);}}),{threshold:.08});document.querySelectorAll('.reveal').forEach(el=>obs.observe(el));}else document.querySelectorAll('.reveal').forEach(el=>el.classList.add('visible'));


// La carte est chargée uniquement après une action de l'utilisateur.
const mapButton=document.getElementById('load-map');
if(mapButton){mapButton.addEventListener('click',()=>{const mount=document.getElementById('map-embed');const frame=document.createElement('iframe');frame.title='Plan Google Maps de la Pizzeria L’Artisanale';frame.loading='lazy';frame.referrerPolicy='no-referrer-when-downgrade';frame.allowFullscreen=true;frame.src='https://www.google.com/maps?q='+encodeURIComponent('33 boulevard de Saint-Loup, 13010 Marseille, France')+'&output=embed';mount.append(frame);mount.hidden=false;mapButton.closest('.map-initial').hidden=true;});}
