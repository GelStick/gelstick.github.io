document.addEventListener('DOMContentLoaded',()=>{
 const button=document.getElementById('backToTopButton');
 if(button){const update=()=>button.classList.toggle('backToTopButtonVisible',window.scrollY>400);window.addEventListener('scroll',update,{passive:true});update();button.addEventListener('click',()=>window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'}))}
 document.querySelectorAll('img').forEach(img=>{const fail=()=>{if(!img.src.endsWith('/static/no-cover.png')) img.src='/static/no-cover.png'};img.addEventListener('error',fail);if(img.complete&&!img.naturalWidth)fail()});
 const slider=document.getElementById('slider');
 if(slider){let down=false,x=0,start=0;slider.addEventListener('mousedown',e=>{if(e.target.closest('a'))return;down=true;x=e.clientX;start=slider.scrollLeft;slider.classList.add('active')});window.addEventListener('mouseup',()=>{down=false;slider.classList.remove('active')});slider.addEventListener('mousemove',e=>{if(down){e.preventDefault();slider.scrollLeft=start-(e.clientX-x)}})}
});
