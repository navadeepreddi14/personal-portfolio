'use strict';
document.addEventListener('DOMContentLoaded', () => {
  const root = document.documentElement;
  const $ = (selector, parent = document) => parent.querySelector(selector);
  const $$ = (selector, parent = document) => [...parent.querySelectorAll(selector)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const theme = $('#themeToggle');
  function syncTheme() {
    const dark = root.dataset.theme === 'dark';
    theme.setAttribute('aria-label', `Switch to ${dark ? 'light' : 'dark'} theme`);
    theme.title = theme.getAttribute('aria-label');
    $('meta[name="theme-color"]').content = dark ? '#101820' : '#F4F1E8';
  }
  theme.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('portfolio-theme', root.dataset.theme); } catch (_) {}
    syncTheme();
  });
  syncTheme();
  $('#year').textContent = String(new Date().getFullYear());
  const menu = $('#menuToggle'), nav = $('#navLinks');
  function closeMenu() {
    menu.setAttribute('aria-expanded','false'); menu.setAttribute('aria-label','Open navigation'); nav.classList.remove('open');
  }
  menu.addEventListener('click', () => {
    const open = menu.getAttribute('aria-expanded') !== 'true';
    menu.setAttribute('aria-expanded', String(open));menu.setAttribute('aria-label',open?'Close navigation':'Open navigation');nav.classList.toggle('open', open);
  });
  $$('#navLinks a').forEach(link=>link.addEventListener('click',closeMenu));
  document.addEventListener('click',e=>{if(!nav.contains(e.target)&&!menu.contains(e.target))closeMenu()});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){closeMenu();menu.focus()}});
  matchMedia('(min-width: 651px)').addEventListener('change',closeMenu);
  let frame=0;
  const sections=$$('main > section[id]'), navLinks=$$('#navLinks a');
  function scrollState(){
    frame=0;
    const max=Math.max(0,root.scrollHeight-innerHeight);
    $('#scrollProgress').style.width=(max?Math.min(100,Math.max(0,scrollY*100/max)):0)+'%';
    let current=sections[0];
    for(const s of sections)if(s.getBoundingClientRect().top<=($('#navbar').offsetHeight+40))current=s;
    if(max&&scrollY>=max-4)current=sections.at(-1);
    navLinks.forEach(a=>{if(a.hash==='#'+current.id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});
  }
  const schedule=()=>{if(!frame)frame=requestAnimationFrame(scrollState)};
  addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule,{passive:true});document.addEventListener('toggle',schedule,true);scrollState();
  if('IntersectionObserver' in window && !reduced.matches){
    const io=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target)}})},{threshold:.04,rootMargin:'0px 0px 20px 0px'});
    $$('.reveal').forEach(el=>{el.classList.add('ready');io.observe(el)});
    reduced.addEventListener('change',e=>{if(e.matches){io.disconnect();$$('.reveal.ready').forEach(el=>el.classList.add('visible'))}});
  }
  if(matchMedia('(pointer:fine)').matches){
    $$('.magnetic').forEach(el=>{
      el.addEventListener('pointermove',e=>{if(reduced.matches)return;const r=el.getBoundingClientRect();el.style.setProperty('--mx',((e.clientX-r.left-r.width/2)*.11).toFixed(1)+'px');el.style.setProperty('--my',((e.clientY-r.top-r.height/2)*.14).toFixed(1)+'px')});
      el.addEventListener('pointerleave',()=>{el.style.removeProperty('--mx');el.style.removeProperty('--my')});
    });
  }
  const signals=['The client sends an HTTP request.','Java processes business logic and validation.','SQL stores and retrieves application data.'];
  function selectSignal(i){$$('[data-signal]').forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));$('#signalStatus').textContent=signals[i]}
  $$('[data-signal]').forEach((b,i)=>b.addEventListener('click',()=>selectSignal(i)));
  const rescue=[
    ['Request','A driver creates an assistance request with location and vehicle details.'],
    ['Assign','Eligible mechanics are notified. Transactional locking helps prevent duplicate acceptance.'],
    ['Resolve','The assigned mechanic updates progress; the driver confirms the completed service.']
  ];
  $$('[data-rescue]').forEach((b,i)=>b.addEventListener('click',()=>{
    $$('[data-rescue]').forEach((x,j)=>x.setAttribute('aria-pressed',String(i===j)));
    $('.route-art').dataset.active=String(i);$('#rescueStageTitle').textContent=rescue[i][0];$('#rescueStageText').textContent=rescue[i][1];
  }));
  const steps=[
    ['Client','A browser or React application sends an HTTP request to retrieve a resource. Headers can include authentication credentials.','GET /api/v1/requests/42\nAccept: application/json\nAuthorization: Bearer <token>'],
    ['REST API','The server receives the request. Routing selects the endpoint; configured security filters can authenticate and authorize the request before controller execution.','GET /api/v1/requests/{id}\nSpring Security filter chain\n→ mapped controller endpoint'],
    ['Controller','The controller binds path parameters, delegates work to the service, and prepares the HTTP result. Input validation and exception handling keep the API predictable.','@GetMapping("/{id}")\nResponseEntity<RequestDto> get(@PathVariable Long id) {\n  return ResponseEntity.ok(service.find(id));\n}'],
    ['Service','The service applies business rules, verifies ownership where required, and coordinates database operations. Transaction boundaries belong here when needed.','RequestDto find(Long id) {\n  var request = repository.findById(id).orElseThrow();\n  checkAccess(request);\n  return toDto(request);\n}'],
    ['Repository','A repository abstracts data access. Spring Data JPA delegates entity retrieval to the persistence provider, keeping SQL concerns out of the controller.','interface RequestRepository\n    extends JpaRepository<AssistanceRequest, Long> {\n  // findById is provided by Spring Data JPA\n}'],
    ['Database','The database executes the parameterized query and returns matching rows. Indexes and constraints support integrity and efficient lookups.','SELECT *\nFROM assistance_requests\nWHERE id = ?;\n-- bind: 42'],
    ['Response','The result passes back through the repository, service and controller. The controller returns a status and the framework serializes the DTO to JSON.','HTTP/1.1 200 OK\nContent-Type: application/json\n{ "id": 42, "status": "ASSIGNED" }']
  ];
  let runTimer=null, runIndex=0, running=false;
  const run=$('#runRequest'), nodes=$$('.arch-node');
  function selectStep(i, animate=false){
    nodes.forEach((node,j)=>{node.classList.toggle('active',j===i);node.classList.toggle('visited',animate&&j<i);node.setAttribute('aria-pressed',String(j===i))});
    $('#archCount').textContent=String(i+1).padStart(2,'0')+' / 07';$('#archTitle').textContent=steps[i][0];$('#archDescription').textContent=steps[i][1];$('#archCode').textContent=steps[i][2];
  }
  function stopRun(){if(runTimer!==null)clearTimeout(runTimer);runTimer=null;running=false;run.innerHTML='Run request <span>▷</span>'}
  nodes.forEach((b,i)=>b.addEventListener('click',()=>{stopRun();selectStep(i)}));
  function advance(){selectStep(runIndex,true);if(runIndex===steps.length-1){stopRun();return}runIndex++;runTimer=setTimeout(advance,reduced.matches?1100:850)}
  run.addEventListener('click',()=>{if(running){stopRun();return}running=true;runIndex=0;run.innerHTML='Stop <span>■</span>';advance()});
});
