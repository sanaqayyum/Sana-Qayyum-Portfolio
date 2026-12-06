const o=new IntersectionObserver(e=>e.forEach(x=>x.isIntersecting&&x.target.classList.add('show')),{threshold:.15});
document.querySelectorAll('.reveal').forEach(el=>o.observe(el));
document.querySelectorAll('.yt').forEach(b=>{
 const l=b.dataset.link||'';
 const y=l.match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/);
 const d=l.match(/drive\.google\.com\/file\/d\/([\w-]+)/);
 let src='';
 if(y){src='https://www.youtube.com/embed/'+y[1];if(l.includes('/shorts/'))b.classList.add('short')}
 else if(d){src='https://drive.google.com/file/d/'+d[1]+'/preview'}
 else{b.textContent='Paste video link';return}
 b.innerHTML='<iframe src="'+src+'" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>';
});