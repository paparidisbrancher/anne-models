document.querySelectorAll('.galeria').forEach(function(g){
  var t=g.querySelector('.galeria-trilho'),nav=g.querySelector('.galeria-nav'),b=nav.querySelectorAll('button');
  var calmo=matchMedia('(prefers-reduced-motion: reduce)').matches;
  function ver(){
    var max=t.scrollWidth-t.clientWidth;
    nav.hidden=max<4;b[0].disabled=t.scrollLeft<4;b[1].disabled=t.scrollLeft>max-4;
  }
  function ir(d){t.scrollBy({left:d*t.clientWidth*.8,behavior:calmo?'auto':'smooth'})}
  b[0].onclick=function(){ir(-1)};b[1].onclick=function(){ir(1)};
  t.addEventListener('scroll',ver,{passive:true});addEventListener('resize',ver);addEventListener('load',ver);ver();
});
