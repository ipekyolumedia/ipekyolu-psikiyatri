const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s);
const wa=t=>'https://wa.me/905415351229?text='+encodeURIComponent(t);
const link=(a,h)=>{a.href=h;a.target='_blank';a.rel='noopener'};
const wire=r=>r.querySelectorAll('[data-wa]').forEach(a=>link(a,wa(a.dataset.wa)));
wire(document);
$$('[data-ig]').forEach(a=>link(a,'https://www.instagram.com/ipekyolu.media'));
$$('[data-map]').forEach(a=>link(a,'https://www.google.com/maps/dir/?api=1&destination='+encodeURIComponent('Cevizlidere Mah. Mevlana Blv. No:221 Çankaya Ankara')));
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;

// menü
const nav=$('#nav'),bg=$('#burger');
const menu=o=>{nav.classList.toggle('open',o);bg.setAttribute('aria-expanded',o);bg.textContent=o?'Kapat':'Menü'};
bg.onclick=()=>menu(!nav.classList.contains('open'));
$$('#menu a').forEach(a=>a.onclick=()=>menu(false));
const onS=()=>nav.classList.toggle('on',scrollY>40);addEventListener('scroll',onS,{passive:true});onS();

// perde: açılışta aralanır, sonra kaydırıcı ya da sürükleme ile
const hero=$('#hero'),pull=$('#pull');let raf;
const open=v=>{v=Math.max(0,Math.min(100,v));pull.value=v;hero.style.setProperty('--o',v/100)};
const stop=()=>cancelAnimationFrame(raf);
pull.oninput=()=>{stop();open(+pull.value)};
if(calm)open(80);else{const t0=performance.now()+350;const go=t=>{const p=Math.max(0,Math.min(1,(t-t0)/2400));open(8+74*(1-Math.pow(1-p,3)));if(p<1)raf=requestAnimationFrame(go)};raf=requestAnimationFrame(go)}
let hx=null,hv;
hero.addEventListener('pointerdown',e=>{if(e.target.closest('a,.pull'))return;stop();hx=e.clientX;hv=+pull.value});
addEventListener('pointermove',e=>{if(hx===null)return;const side=hx<innerWidth/2?-1:1;open(hv+side*(e.clientX-hx)/innerWidth*200)});
['pointerup','pointercancel'].forEach(n=>addEventListener(n,()=>hx=null));

// rehber
const who=[
['Kendim','Yetişkin ilk görüşmesi','Sizi dinleyerek başlarız. Görüşmenin sonunda hangi yolun size uygun olabileceğini birlikte konuşuruz.','Dr. Selin Aras'],
['Çocuğum','Çocuk ve ergen ilk görüşmesi','Önce ebeveynlerle, ardından çocuğunuzla onun yaşına uygun bir ortamda görüşürüz.','Dr. Ece Yalın'],
['İlişkimiz','Çift ve aile ilk görüşmesi','Herkesin kendini anlatabildiği, taraf tutmayan bir görüşme. Birlikte gelmeniz yeterli.','Psk. Defne Koral'],
['Bir yakınım','Yakın danışma görüşmesi','Yakınınız henüz gelmek istemiyorsa siz gelin. Ona nasıl destek olabileceğinizi konuşalım.','Dr. Kemal Onat']];
const how=['Klinikte','Çevrim içi'];let w=0,h=0;
const chips=(el,arr,cb)=>arr.forEach((t,i)=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.onclick=()=>{cb(i);draw()};el.append(b)});
const draw=()=>{const x=who[w];$('#rT').textContent=x[1];$('#rP').textContent=x[2];$('#rD').textContent=x[3];$('#rH').textContent=how[h];
link($('#rB'),wa(`Merhaba, ${x[1].toLocaleLowerCase('tr')} için randevu istiyorum. Görüşme: ${how[h].toLocaleLowerCase('tr')}. Uzman: ${x[3]}.`));
[...$('#who').children].forEach((b,i)=>b.setAttribute('aria-pressed',i===w));[...$('#how').children].forEach((b,i)=>b.setAttribute('aria-pressed',i===h))};
chips($('#who'),who.map(x=>x[0]),i=>w=i);chips($('#how'),how,i=>h=i);draw();

// hizmetler
const sv=[
['Yetişkin psikiyatrisi',1,'Ayrıntılı değerlendirme, tedavi planı ve düzenli takip.',['Kaygı ve panik','Depresyon','Uyku sorunları','Takıntılar','Erişkin DEHB']],
['Çocuk ve ergen psikiyatrisi',2,'Aileyle birlikte yürütülen, yaşa uygun görüşmeler.',['Dikkat ve öğrenme','Okul uyumu','Sınav kaygısı','Ergenlik dönemi']],
['Psikoterapi',1,'Klinik psikologlarla, hedefi birlikte belirlenen düzenli seanslar.',['Bilişsel davranışçı terapi','Şema terapi','Travma odaklı çalışma']],
['Çift ve aile görüşmeleri',0,'İletişimi yeniden kurmak için ortak bir zemin.',['Çift terapisi','Aile danışmanlığı','Ebeveyn desteği']],
['Çevrim içi görüşme',3,'Uygun görülen durumlarda, bulunduğunuz yerden güvenli görüntülü görüşme.',['Takip görüşmesi','Psikoterapi seansı']]];
const acc=$('#acc'),ph=$('#sPhoto');
const names=['Klinik karşılama alanı','İki koltuklu görüşme odası','Çocuk ve ergen odası','Klinik iç bahçesi'];
sv.forEach((s,i)=>{const d=document.createElement('div');d.className='it';
d.innerHTML=`<button aria-expanded="false" aria-controls="p${i}">${s[0]}</button><div class="pan" id="p${i}"><div><p>${s[2]}</p><ul>${s[3].map(x=>`<li>${x}</li>`).join('')}</ul><a data-wa="Merhaba, ${s[0]} hakkında bilgi almak istiyorum.">Bu hizmet için bilgi al</a></div></div>`;
d.firstChild.onclick=()=>pick(d.classList.contains('o')?-1:i);acc.append(d)});wire(acc);
const pick=i=>{[...acc.children].forEach((d,j)=>{d.classList.toggle('o',i===j);d.firstChild.setAttribute('aria-expanded',i===j)});
if(i>=0){ph.style.opacity=0;setTimeout(()=>{ph.style.setProperty('--i',sv[i][1]);ph.setAttribute('aria-label',names[sv[i][1]]);ph.style.opacity=1},calm?0:220)}};pick(0);

// ekip
const team=[
['Dr. Selin Aras','Psikiyatri Uzmanı','Yetişkinlerle çalışır. İlk görüşmede acele etmez; önce hikâyenin tamamını dinler.',['Kaygı ve panik','Depresyon','Uyku sorunları']],
['Dr. Kemal Onat','Psikiyatri Uzmanı','Uzun süreli takip ve yakın danışmanlığı üzerine çalışır. Tedavi planını sade bir dille anlatır.',['Duygudurum takibi','İleri yaş ruh sağlığı','Yakın danışmanlığı']],
['Dr. Ece Yalın','Çocuk ve Ergen Psikiyatrisi Uzmanı','Çocuklarla oyun ve çizim üzerinden iletişim kurar, aileyi sürecin her adımına katar.',['Dikkat ve öğrenme','Okul uyumu','Ergenlik dönemi']],
['Psk. Mert Soylu','Klinik Psikolog','Hedefi baştan belirlenen, düzenli gözden geçirilen seanslarla ilerler.',['Bilişsel davranışçı terapi','Takıntılar','Sınav kaygısı']],
['Psk. Defne Koral','Klinik Psikolog, Aile Terapisi','Çiftlerin ve ailelerin birbirini yeniden duyabileceği bir ortam kurar.',['Çift terapisi','Aile danışmanlığı','Ebeveyn desteği']]];
const tr=$('#track'),dlg=$('#dlg');let moved=0;
team.forEach((t,i)=>{const b=document.createElement('button');b.className='doc';b.innerHTML=`<div class="face" style="--i:${i}"></div><strong>${t[0]}</strong><span>${t[1]}</span>`;
b.onclick=()=>{if(moved>6)return;$('#dF').style.setProperty('--i',i);$('#dN').textContent=t[0];$('#dR').textContent=t[1];$('#dB').textContent=t[2];$('#dL').innerHTML=t[3].map(x=>`<li>${x}</li>`).join('');link($('#dW'),wa(`Merhaba, ${t[0]} ile görüşmek için randevu istiyorum.`));dlg.showModal()};tr.append(b)});
$('#dX').onclick=()=>dlg.close();dlg.onclick=e=>{if(e.target===dlg)dlg.close()};
const step=d=>tr.scrollBy({left:d*(tr.firstChild.offsetWidth+20),behavior:calm?'auto':'smooth'});
$('#prev').onclick=()=>step(-1);$('#next').onclick=()=>step(1);
let sx=null,sl;tr.addEventListener('pointerdown',e=>{moved=0;if(e.pointerType!=='mouse')return;sx=e.clientX;sl=tr.scrollLeft});
addEventListener('pointermove',e=>{if(sx===null)return;moved=Math.abs(e.clientX-sx);if(moved>6)tr.classList.add('drag');tr.scrollLeft=sl-(e.clientX-sx)});
addEventListener('pointerup',()=>{sx=null;tr.classList.remove('drag')});

// nefes
const orb=$('#orb'),ot=$('#orbT'),bc=$('#bC');let tm,on=false;
const end=m=>{clearTimeout(tm);on=false;orb.className='orb';ot.textContent='Başlat';bc.textContent=m};
const cyc=n=>{if(n>6)return end('Bir dakika tamam. Kendinize ayırdığınız için iyi ettiniz.');bc.textContent=`${n}. nefes / 6`;orb.className='orb in';ot.textContent='Nefes al';tm=setTimeout(()=>{orb.className='orb out';ot.textContent='Nefes ver';tm=setTimeout(()=>cyc(n+1),6000)},4000)};
orb.onclick=()=>{if(on)return end('');on=true;cyc(1)};
