
// Simple mobile nav toggle
const toggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('#nav');
if(toggle){
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
}

// Projects preview (home) & listing
async function loadProjects(){
  try{
    const res = await fetch('assets/data/projects.json');
    const data = await res.json();
    const cards = document.getElementById('project-cards');
    if(cards){
      cards.innerHTML = data.slice(0,3).map(cardHTML).join('');
    }
    const grid = document.getElementById('projects-grid');
    if(grid){
      // basic filters
      const sectorSel = document.getElementById('filter-sector');
      const serviceSel = document.getElementById('filter-service');
      const yearSel = document.getElementById('filter-year');
      const render = () => {
        let items = data;
        const s = sectorSel.value, sv = serviceSel.value, y = yearSel.value;
        if(s) items = items.filter(i=>i.sector===s);
        if(sv) items = items.filter(i=>i.service===sv);
        if(y) items = items.filter(i=>String(i.year)===y);
        grid.innerHTML = items.map(cardHTML).join('') || '<p>No projects match your filters.</p>';
      }
      [sectorSel, serviceSel, yearSel].forEach(el=>el.addEventListener('change', render));
      render();
    }
  }catch(e){
    console.error('Project load failed', e);
  }
}
function cardHTML(p){
  return `<a class="card" href="case-study.html" aria-label="${p.title}">
    <div class="placeholder-img" style="min-height:160px" aria-hidden="true"></div>
    <h3>${p.title}</h3>
    <p class="muted">${p.sector} • ${p.service} • ${p.year}</p>
  </a>`;
}
loadProjects();
