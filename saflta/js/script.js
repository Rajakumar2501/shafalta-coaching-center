// script.js
// Interactivity: counters, dark mode, scroll progress, smooth scrolling, UI helpers
document.addEventListener('DOMContentLoaded', function(){
  // Hide loading overlay
  const overlay = document.getElementById('loading-overlay');
  if(overlay){overlay.style.display='none'}

  // Initialize AOS
  if(window.AOS) AOS.init({duration:700,once:true});

  // Counters
  const counters = document.querySelectorAll('.counter');
  const options = {threshold:0.6};
  const counterObserver = new IntersectionObserver((entries, obs)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        const el = entry.target; const target = +el.dataset.target;
        let current = 0; const step = Math.ceil(target/80);
        const timer = setInterval(()=>{
          current += step;
          if(current >= target){ el.textContent = target + (target>1000?'+':''); clearInterval(timer); }
          else el.textContent = current;
        },20);
        obs.unobserve(el);
      }
    })
  },options);
  counters.forEach(c=>counterObserver.observe(c));

  // Dark mode toggle
  const darkToggle = document.getElementById('darkToggle');
  darkToggle?.addEventListener('click', ()=>{
    document.documentElement.classList.toggle('dark-mode');
    const pressed = darkToggle.getAttribute('aria-pressed') === 'true';
    darkToggle.setAttribute('aria-pressed', String(!pressed));
  });

  // Scroll progress
  const progress = document.getElementById('scroll-progress');
  window.addEventListener('scroll', ()=>{
    const h = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const pct = (document.documentElement.scrollTop / h) * 100;
    if(progress) progress.style.width = pct + '%';

    // Navbar background on scroll
    const nav = document.getElementById('mainNav');
    if(window.scrollY > 30) nav?.classList.add('scrolled'); else nav?.classList.remove('scrolled');

    // Scroll-to-top visibility
    const st = document.getElementById('scrollTop');
    if(window.scrollY > 400) st.style.display = 'block'; else st.style.display = 'none';
  });

  // Scroll-to-top button
  document.getElementById('scrollTop')?.addEventListener('click', ()=>window.scrollTo({top:0,behavior:'smooth'}));

  // Smooth anchor links
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', function(e){
      const href = this.getAttribute('href');
      if(href.length > 1){
        e.preventDefault();
        const el = document.querySelector(href);
        if(el) el.scrollIntoView({behavior:'smooth',block:'start'});
      }
    })
  });

  // Basic course search filter
  const courseSearch = document.getElementById('courseSearch');
  courseSearch?.addEventListener('input', function(){
    const q = this.value.toLowerCase();
    document.querySelectorAll('#courseGrid .card').forEach(card => {
      const text = card.textContent.toLowerCase();
      card.parentElement.style.display = text.includes(q)?'block':'none';
    });
  });

});
