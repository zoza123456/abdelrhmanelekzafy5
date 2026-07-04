(function(){
  const projects = [
    { name:'مرسى الشاطئ', type:'شقق', typeLabel:'شقق سكنية', loc:'الساحل الشمالي', status:'available', beds:'2-3', area:'120-165', price:'3.2', icon:'apt' },
    { name:'تلال الواحة', type:'فيلات', typeLabel:'فيلات', loc:'القاهرة الجديدة', status:'progress', beds:'4-5', area:'280-340', price:'8.5', icon:'villa' },
    { name:'أبراج النيل', type:'شقق', typeLabel:'شقق سكنية', loc:'كورنيش المعادي', status:'available', beds:'1-3', area:'85-190', price:'2.4', icon:'apt' },
    { name:'فيلات الروضة', type:'فيلات', typeLabel:'فيلات', loc:'الشيخ زايد', status:'progress', beds:'4', area:'300', price:'9.8', icon:'villa' },
    { name:'مركز خط التجاري', type:'تجاري', typeLabel:'وحدات تجارية', loc:'التجمع الخامس', status:'available', beds:'—', area:'40-220', price:'1.6', icon:'comm' },
    { name:'واحة الزيتون', type:'شقق', typeLabel:'شقق سكنية', loc:'مدينة نصر', status:'available', beds:'2-3', area:'110-150', price:'2.9', icon:'apt' },
  ];

  const icons = {
    apt: `<svg viewBox="0 0 100 100" fill="none" stroke="#6FB8D9" stroke-width="1.4"><rect x="20" y="20" width="60" height="65" /><line x1="20" y1="35" x2="80" y2="35"/><line x1="20" y1="50" x2="80" y2="50"/><line x1="20" y1="65" x2="80" y2="65"/><line x1="40" y1="20" x2="40" y2="85"/><line x1="60" y1="20" x2="60" y2="85"/></svg>`,
    villa: `<svg viewBox="0 0 100 100" fill="none" stroke="#6FB8D9" stroke-width="1.4"><polygon points="20,45 50,20 80,45" stroke="#C08B4A"/><rect x="26" y="45" width="48" height="38"/><rect x="42" y="62" width="14" height="21"/><line x1="30" y1="52" x2="40" y2="52"/><line x1="60" y1="52" x2="70" y2="52"/></svg>`,
    comm: `<svg viewBox="0 0 100 100" fill="none" stroke="#6FB8D9" stroke-width="1.4"><rect x="15" y="30" width="30" height="55"/><rect x="52" y="15" width="33" height="70"/><line x1="20" y1="40" x2="40" y2="40"/><line x1="20" y1="52" x2="40" y2="52"/><line x1="20" y1="64" x2="40" y2="64"/><line x1="58" y1="26" x2="78" y2="26"/><line x1="58" y1="40" x2="78" y2="40"/><line x1="58" y1="54" x2="78" y2="54"/><line x1="58" y1="68" x2="78" y2="68"/></svg>`
  };

  const grid = document.getElementById('projectGrid');

  function render(filter){
    const list = filter === 'all' ? projects : projects.filter(p => p.type === filter);
    grid.innerHTML = list.map(p => `
      <div class="project-card">
        <div class="project-media">
          <span class="status-tag ${p.status === 'available' ? 'available' : 'progress'}">${p.status === 'available' ? 'متاح للحجز' : 'قيد الإنشاء'}</span>
          ${icons[p.icon]}
        </div>
        <div class="project-body">
          <div class="type">${p.typeLabel}</div>
          <h3>${p.name}</h3>
          <div class="loc">📍 ${p.loc}</div>
          <div class="project-specs">
            <div class="sp">غرف<b>${p.beds}</b></div>
            <div class="sp">المساحة<b>${p.area} م²</b></div>
          </div>
          <div class="price-row">
            <div class="price">${p.price} <small>مليون ج.م تبدأ من</small></div>
            <a href="#contact" class="link-arrow">تفاصيل ←</a>
          </div>
        </div>
      </div>
    `).join('');
  }

  document.getElementById('filterTabs').addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-tab');
    if (!btn) return;
    document.querySelectorAll('.filter-tab').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    render(btn.dataset.filter);
  });

  render('all');

  document.getElementById('year').textContent = new Date().getFullYear();

  let toastTimer = null;
  function showToast(msg){
    const t = document.getElementById('toast');
    document.getElementById('toastText').textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 2800);
  }

  document.getElementById('contactForm').addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('تم إرسال طلبك، هنتواصل معاك قريب');
    e.target.reset();
  });

  document.getElementById('menuToggle').addEventListener('click', () => {
    const nav = document.querySelector('nav.mainnav');
    nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
    nav.style.position = 'absolute';
    nav.style.top = '64px';
    nav.style.right = '0';
    nav.style.left = '0';
    nav.style.background = '#101B26';
    nav.style.flexDirection = 'column';
    nav.style.padding = '20px 28px';
    nav.style.borderBottom = '1px solid rgba(159,196,224,0.14)';
  });
})();
