
// Senzo Analytics - Portfolio JS
document.addEventListener('DOMContentLoaded', () => {
  // Hamburger
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => navLinks.classList.toggle('open'));
    navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));
  }

  // Typing effect
  const typingEl = document.getElementById('typingText');
  const roles = ['Data Analyst','SQL Developer','Power BI Developer','Python Analyst','Dashboard Builder'];
  let roleIdx = 0, charIdx = 0, deleting = false;
  if (typingEl) {
    setInterval(() => {
      const role = roles[roleIdx];
      if (!deleting) {
        charIdx++;
        typingEl.textContent = role.slice(0, charIdx);
        if (charIdx === role.length) { deleting = true; setTimeout(()=>{}, 800); }
      } else {
        charIdx--;
        typingEl.textContent = role.slice(0, charIdx);
        if (charIdx === 0) { deleting = false; roleIdx = (roleIdx+1)%roles.length; }
      }
    }, deleting ? 40 : 90);
  }

  // Reveal on scroll
  const reveals = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if(e.isIntersecting) e.target.classList.add('visible'); });
  }, {threshold: 0.1});
  reveals.forEach(el => io.observe(el));

  // Skill bars
  document.querySelectorAll('.skill-bar .fill').forEach(fill => {
    const w = fill.getAttribute('data-width') || '80';
    setTimeout(()=> fill.style.width = w + '%', 300);
  });

  // Counters
  document.querySelectorAll('.number[data-count]').forEach(el => {
    const target = parseInt(el.getAttribute('data-count'),10);
    let cur = 0;
    const timer = setInterval(()=>{
      cur += Math.ceil(target/40);
      if(cur >= target){ cur = target; clearInterval(timer); }
      el.textContent = cur;
    }, 30);
  });

  // Active nav on scroll
  const sections = document.querySelectorAll('section[id]');
  const navAs = document.querySelectorAll('.nav-links a');
  window.addEventListener('scroll', () => {
    let current = 'hero';
    sections.forEach(s => { if(window.scrollY >= s.offsetTop - 140) current = s.id; });
    navAs.forEach(a => {
      const href = a.getAttribute('href') || '';
      a.classList.toggle('active', href === '#' + current);
    });
  });

  // PROJECT FILTER - index.html
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.project-card');
  if (filterBtns.length && cards.length) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.getAttribute('data-filter');
        cards.forEach(card => {
          const tagsText = (card.querySelector('.tags')?.textContent || '').toLowerCase();
          let show = false;
          if(filter === 'all') show = true;
          else if(filter === 'power-bi' && tagsText.includes('power bi')) show = true;
          else if(filter === 'python' && tagsText.includes('python')) show = true;
          else if(filter === 'sql' && tagsText.includes('sql')) show = true;
          else if(filter === 'tableau' && tagsText.includes('tableau')) show = true;
          card.style.display = show ? '' : 'none';
        });
      });
    });
  }

  // PROJECT MODAL - clicking Preview or card
  const modal = document.getElementById('projectModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalTags = document.getElementById('modalTags');
  const modalList = document.getElementById('modalList');
  const modalFullBtn = document.getElementById('modalFullBtn');

  const projectData = {
    'retail-sales': { title:'Retail Sales Analytics', tags:['Power BI','SQL','Excel'], desc:'Executive dashboard analyzing revenue, profit, and customer trends for a retail company.', list:['Cleaned sales data in SQL','Built Power BI dashboard','Found top products and customer trends'] },
    'hr-analytics': { title:'HR Analytics Dashboard', tags:['Python','Power BI','SQL'], desc:'Employee attrition analysis with key metrics by department, tenure, and salary.', list:['Analyzed attrition by department','Built predictive insights in Python','Created Power BI HR dashboard'] },
    'credit-card': { title:'Credit Card Transaction Analysis', tags:['Python','SQL','Tableau'], desc:'Analyzed spending patterns, customer segments, and fraud indicators.', list:['Segmented customers by spending','Flagged fraud indicators','Built Tableau dashboard'] },
    'netflix': { title:'Netflix Content Analysis', tags:['SQL','Power BI','Python'], desc:'Explored content trends, genres, and country distribution.', list:['Analyzed genres and countries','Found content trends over time','Built Power BI dashboard'] },
    'hotel-booking': { title:'Hotel Booking Analysis', tags:['Python','SQL','Excel'], desc:'Analyzed cancellations, seasonal demand, and revenue by booking channel.', list:['Analyzed cancellation reasons','Found seasonal demand','Built cancellation risk model'] },
    'ecommerce': { title:'E-commerce Dashboard', tags:['Power BI','SQL','Python'], desc:'Executive dashboard with customer lifetime value and product performance.', list:['Calculated CLV and repeat rate','Analyzed product performance','Built executive dashboard'] },
  };

  function openModal(slug) {
    const data = projectData[slug];
    if(!data || !modal) return;
    modalTitle.textContent = data.title;
    modalDesc.textContent = data.desc;
    modalTags.innerHTML = data.tags.map(t=>`<span>${t}</span>`).join('');
    modalList.innerHTML = data.list.map(i=>`<li>${i}</li>`).join('');
    if(modalFullBtn) modalFullBtn.href = `projects.html#${slug}`;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden','false');
  }
  function closeModal(){ if(modal){ modal.classList.remove('open'); modal.setAttribute('aria-hidden','true'); } }
  document.querySelectorAll('[data-close-modal]').forEach(el=> el.addEventListener('click', closeModal));
  document.addEventListener('keydown', e=>{ if(e.key==='Escape') closeModal(); });

  // Clicking Preview button
  document.querySelectorAll('.project-preview-btn').forEach(btn=>{
    btn.addEventListener('click', (e)=>{
      e.preventDefault(); e.stopPropagation();
      const card = btn.closest('.project-card');
      const link = card?.querySelector('.project-title-link');
      const href = link?.getAttribute('href') || '';
      const slug = href.split('#')[1] || 'retail-sales';
      openModal(slug);
    });
  });
  // Clicking whole card -> go to projects.html detail
  cards.forEach(card=>{
    card.addEventListener('click', (e)=>{
      if(e.target.closest('a')) return; // let links work normally
      const link = card.querySelector('.project-title-link');
      if(link) window.location.href = link.getAttribute('href');
    });
  });

  // CV Download - track + toast
  const downloadCV = document.getElementById('downloadCV');
  const toast = document.getElementById('toast');
  const toastMsg = document.getElementById('toastMsg');
  function showToast(msg){
    if(!toast) return;
    if(toastMsg) toastMsg.textContent = msg;
    toast.classList.add('show');
    setTimeout(()=> toast.classList.remove('show'), 3000);
  }
  // If downloadCV is on cv.html, it will be a real download link - don't block it
  // On index, downloadCV now goes to cv.html, so no JS needed

  // Contact form
  const contactForm = document.getElementById('contactForm');
  if(contactForm){
    contactForm.addEventListener('submit', (e)=>{
      e.preventDefault();
      showToast('Message sent successfully! I will reply soon.');
      contactForm.reset();
    });
  }

  // Print CV button on cv.html
  const printBtn = document.getElementById('printCV');
  if(printBtn) printBtn.addEventListener('click', ()=> window.print());
});
