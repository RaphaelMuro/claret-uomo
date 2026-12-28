{
setTimeout(()=>document.querySelector('.hero').classList.add('fim'),3400);
const $=i=>document.getElementById(i), zap='https://wa.me/5537988519548?text=';
const cores=[
['Oliva','verde','#2d3123','Três peças em verde fechado, com camisa clara. Sóbrio de longe, surpreendente de perto.','oliva','#57533f'],
['Bordô','bordo','#3a1520','Terno, camisa e gravata no mesmo tom. Para quem quer presença sem levantar a voz.','bordô','#5a2434'],
['Marinho','azul_lilas','#141c45','O azul que nunca erra, com colete e gravata lilás. Alfaiataria de fabricação italiana.','marinho','#26356f'],
['Caramelo','marrom','#4b3120','Paletó trespassado em tom terroso, com camisa palha e colarinho aberto.','caramelo','#9a6d47'],
['Celeste','azul','#2f4569','Azul claro com colete e gravata estampada na mesma paleta. Feito para a luz do dia.','celeste','#86a9da']];
$('fotos').innerHTML=cores.map(c=>`<img src="img/${c[1]}.webp" alt="Terno ${c[4]}">`).join('');
$('nomes').innerHTML=cores.map(c=>`<button type="button" style="--t:${c[5]}">${c[0]}</button>`).join('');
const fs=[...$('fotos').children],bs=[...$('nomes').children];
let atual=0;const cor=n=>{atual=n=(n+cores.length)%cores.length;$('cor').textContent=cores[n][0];fs.forEach((f,i)=>f.classList.toggle('v',i==n));bs.forEach((b,i)=>b.setAttribute('aria-pressed',i==n));$('alfaiataria').style.setProperty('--c',cores[n][2]);$('leg').textContent=cores[n][3];$('pedir').href=zap+encodeURIComponent(`Olá! Vi no site o terno ${cores[n][4]} e gostaria de saber mais.`)};
bs.forEach((b,i)=>b.onclick=()=>cor(i));cor(0);
let x0=null;$('fotos').onpointerdown=e=>{x0=e.clientX};$('fotos').onpointerup=e=>{if(x0!==null&&Math.abs(e.clientX-x0)>40)cor(atual+(e.clientX<x0?1:-1));x0=null};$('fotos').onpointercancel=()=>{x0=null};
$('fita').innerHTML=[['marrom','Trespassado caramelo'],['marfim','Smoking marfim'],['marinho','Três peças marinho'],['azul','Três peças celeste'],['preto','Costume preto'],['cinza','Três peças azul-petróleo'],['verde','Três peças oliva'],['bordo','Monocromático bordô']].map(l=>`<figure><div><img src="img/look-${l[0]}.webp" alt="" loading="lazy"></div><figcaption>${l[1]}</figcaption></figure>`).join('');
const anda=d=>$('fita').scrollBy({left:d*($('fita').firstChild.offsetWidth+20),behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
$('ant').onclick=()=>anda(-1);$('prox').onclick=()=>anda(1);
$('fita').onkeydown=e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(d){e.preventDefault();anda(d)}};
$('marcas').innerHTML=['Diesel','Dudalina','Lacoste','Tommy Hilfiger','Foxton','Emporio Armani','Levi’s'].map(m=>`<li>${m}</li>`).join('');
const horas=()=>{$('hr').innerHTML=($('dia').selectedIndex?['pela manhã','no começo da tarde']:['pela manhã','à tarde','no fim do dia']).map(h=>`<option>${h}</option>`).join('')};
horas();$('dia').onchange=horas;
// seletor próprio sobre o <select> nativo, com teclado
const escolha=sel=>{
const d=document.createElement('span'),b=document.createElement('button'),u=document.createElement('ul');d.className='esc';b.type='button';b.id=sel.id+'-b';u.id=sel.id+'-l';
b.setAttribute('role','combobox');b.setAttribute('aria-haspopup','listbox');b.setAttribute('aria-controls',u.id);b.setAttribute('aria-label',document.querySelector(`label[for=${sel.id}]`).textContent);u.setAttribute('role','listbox');
sel.before(d);d.append(sel,b,u);sel.tabIndex=-1;let at=0;
const marca=n=>{at=(n+u.children.length)%u.children.length;[...u.children].forEach((l,i)=>l.classList.toggle('at',i==at));b.setAttribute('aria-activedescendant',u.id+at)};
const abre=v=>{d.classList.toggle('ab',v);b.setAttribute('aria-expanded',v);if(v){u.style.left='0px';const x=u.getBoundingClientRect().right-document.documentElement.clientWidth+16;if(x>0)u.style.left=-x+'px';marca(sel.selectedIndex)}else b.removeAttribute('aria-activedescendant')};
const pega=n=>{sel.selectedIndex=n;sel.dispatchEvent(new Event('change'));abre(false);pinta()};
const pinta=()=>{b.textContent=sel.value;u.replaceChildren(...[...sel.options].map((o,i)=>{const l=document.createElement('li');l.id=u.id+i;l.textContent=o.value;l.setAttribute('role','option');l.setAttribute('aria-selected',i==sel.selectedIndex);l.onpointerenter=()=>marca(i);l.onpointerdown=e=>e.preventDefault();l.onclick=()=>pega(i);return l}))};
b.onclick=()=>abre(!d.classList.contains('ab'));b.onblur=()=>abre(false);
b.onkeydown=e=>{const ab=d.classList.contains('ab'),k=e.key;if(k=='Escape'){abre(false)}else if(k=='ArrowDown'||k=='ArrowUp'){e.preventDefault();ab?marca(at+(k=='ArrowDown'?1:-1)):abre(true)}else if(ab&&(k=='Home'||k=='End')){e.preventDefault();marca(k=='Home'?0:-1)}else if(ab&&(k=='Enter'||k==' ')){e.preventDefault();pega(at)}};
abre(false);pinta();return pinta};
const pOc=escolha($('oc')),pHr=escolha($('hr'));escolha($('dia'));
$('dia').onchange=()=>{horas();pHr()};
$('irnoivo').onclick=()=>{$('oc').selectedIndex=1;pOc()};
$('ficha').onsubmit=e=>{e.preventDefault();const a=document.createElement('a');a.href=zap+encodeURIComponent(`Olá, sou ${$('nome').value.trim()}. Procuro um traje para ${$('oc').value} e gostaria de visitar a loja ${$('dia').value}, ${$('hr').value}.`);a.target='_blank';a.rel='noopener';a.click()};
const menu=v=>{$('topo').classList.toggle('ab',v);$('menu').setAttribute('aria-expanded',v);$('menu').textContent=v?'Fechar':'Menu'};
$('menu').onclick=()=>menu(!$('topo').classList.contains('ab'));$('nav').onclick=()=>menu(false);addEventListener('keydown',e=>{if(e.key=='Escape')menu(false)});
const topo=()=>$('topo').classList.toggle('on',scrollY>innerHeight*.75);addEventListener('scroll',topo,{passive:true});topo();
const olho=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('ok');olho.unobserve(e.target)}}),{threshold:0,rootMargin:'0px 0px -8% 0px'});
document.querySelectorAll('.rv').forEach(r=>olho.observe(r));
}
