(function(){
  var header=document.querySelector('.site-header');
  addEventListener('scroll',function(){header.classList.toggle('scrolled',scrollY>10)},{passive:true});

  var path=location.pathname.split('/').pop()||'index.html';
  document.querySelectorAll('.main-nav a').forEach(function(a){if(a.getAttribute('href')===path)a.classList.add('active')});

  var burger=document.querySelector('.burger');
  if(burger)burger.addEventListener('click',function(){document.body.classList.toggle('nav-open')});

  function chk(){document.querySelectorAll('.reveal:not(.in)').forEach(function(el){if(el.getBoundingClientRect().top<innerHeight*.95)el.classList.add('in')})}
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){
      es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}});
    },{threshold:.12});
    document.querySelectorAll('.reveal').forEach(function(el){io.observe(el)});
  }
  addEventListener('scroll',chk,{passive:true});
  chk();

  var links=[].slice.call(document.querySelectorAll('.gallery a'));
  if(!links.length)return;
  var lb=document.createElement('div');
  lb.className='lightbox';
  lb.innerHTML='<button class="lb-close" aria-label="Zavřít">✕</button><button class="lb-prev" aria-label="Předchozí">‹</button><img alt=""><button class="lb-next" aria-label="Další">›</button>';
  document.body.appendChild(lb);
  var img=lb.querySelector('img'),i=0;
  function show(n){i=(n+links.length)%links.length;img.src=links[i].href;img.alt=links[i].querySelector('img').alt;lb.classList.add('open')}
  links.forEach(function(a,n){a.addEventListener('click',function(e){e.preventDefault();show(n)})});
  lb.querySelector('.lb-close').onclick=function(){lb.classList.remove('open')};
  lb.querySelector('.lb-prev').onclick=function(){show(i-1)};
  lb.querySelector('.lb-next').onclick=function(){show(i+1)};
  lb.addEventListener('click',function(e){if(e.target===lb)lb.classList.remove('open')});
  addEventListener('keydown',function(e){
    if(!lb.classList.contains('open'))return;
    if(e.key==='Escape')lb.classList.remove('open');
    if(e.key==='ArrowLeft')show(i-1);
    if(e.key==='ArrowRight')show(i+1);
  });
})();
