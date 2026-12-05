(function(){
  const figs=[...document.querySelectorAll('.gallery figure')];
  if(!figs.length) return;
  const items=figs.map(f=>{
    const img=f.querySelector('img');
    const src=f.dataset.full || img.currentSrc || img.src;
    return {src, cap:(f.querySelector('figcaption')||{}).textContent||img.alt||''};
  });
  const lb=document.createElement('div');
  lb.id='lb';
  lb.innerHTML='<button class="x" aria-label="Close">×</button><button class="prev" aria-label="Previous">‹</button><img alt=""><button class="next" aria-label="Next">›</button><div class="cap"></div>';
  document.body.appendChild(lb);
  const im=lb.querySelector('img'), cap=lb.querySelector('.cap');
  let i=0;
  function show(n){i=(n+items.length)%items.length;im.src=items[i].src;im.alt=items[i].cap;cap.textContent=items[i].cap;lb.classList.add('on');document.body.style.overflow='hidden'}
  function hide(){lb.classList.remove('on');document.body.style.overflow='';im.src=''}
  figs.forEach((f,n)=>f.addEventListener('click',()=>show(n)));
  lb.querySelector('.x').onclick=hide;
  lb.querySelector('.prev').onclick=e=>{e.stopPropagation();show(i-1)};
  lb.querySelector('.next').onclick=e=>{e.stopPropagation();show(i+1)};
  lb.addEventListener('click',e=>{if(e.target===lb)hide()});
  document.addEventListener('keydown',e=>{if(!lb.classList.contains('on'))return;if(e.key==='Escape')hide();if(e.key==='ArrowLeft')show(i-1);if(e.key==='ArrowRight')show(i+1)});
})();
