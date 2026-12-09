(() => {
  const allSlides = [...document.querySelectorAll('.slide')];
  const sourceSlide = allSlides.findIndex(s => s.classList.contains('sources-slide'));
  const mainSlides = allSlides.filter((_, i) => i !== sourceSlide);
  const dots = document.getElementById('dots');
  const progress = document.getElementById('progress');
  const slideCount = document.getElementById('slideCount');
  const sourceToggle = document.getElementById('sourceToggle');
  const notesPanel = document.getElementById('notesPanel');
  const notesToggle = document.getElementById('notesToggle');
  document.querySelectorAll('img[src]').forEach(img => {
    const reveal = () => { if (img.naturalWidth > 0) { img.classList.add('image-ready'); img.closest('.map-card,.turbine-card,.estuary-visual,.cover-art')?.classList.add('photo-ready'); } };
    if (img.complete) reveal(); else img.addEventListener('load', reveal, { once: true });
  });
  const notes = [
    'Hello everyone. Today I am going to explain tidal barrage technology: how it works, what it needs, and why the La Rance station in France is an important example. A barrage is a large structure, but its basic principle is easy to picture. The sea rises and falls; the barrage creates a controlled route for some of that water; and turbines use the moving water to produce electricity. I will first explain why tides happen, then the main equipment and operating cycle, and finally the benefits and limitations. As you listen, consider this question: how can a very predictable natural resource still create challenges for an electricity system?',
    'Tides are caused mainly by the Moon’s gravity, with the Sun also contributing. The Moon is closer to Earth, so its tidal influence is stronger, while the Sun can strengthen or reduce the overall tidal range depending on its position. In many coastal places, we see two high tides and two low tides during a lunar day. High tides are about twelve hours and twenty-five minutes apart. This rhythm is predictable because astronomers can calculate the positions of the Moon and Sun far ahead of time. But the observed water level is not perfectly uniform: local coast shape, wind, and atmospheric pressure can change the height. This makes tides more predictable than weather, although local forecasts still matter.',
    'A tidal barrage is a dam built across an estuary, the part of a river valley where fresh water meets the sea. The barrage separates the open sea from a basin behind it. Think of the three steps shown here. First, gates open and impoundment allows water to enter. Second, the gates close and hold the basin water while the sea level changes. Third, when there is a useful difference in level, water is released through turbines. That difference is sometimes called the head. Greater flow and a useful head help produce power. The barrage does not create the tide; it controls the route the water takes and the time when it flows.',
    'This cross-section shows five main parts. Sluice gates regulate the flow and help fill or empty the basin. The turbine caisson is the strong structure that contains the generating unit. A draft tube guides water away from the turbine and back into the waterway. The road deck can carry traffic across the estuary. Finally, a rock-fill embankment closes the channel where a concrete power station is not needed. These parts must handle water pressure, salt water, waves, and sediment over a long period. The precise layout changes from one site to another, but separating flow control, power generation, transport, and closure is a useful way to understand the design.',
    'This simplified chart shows four phases, although real operating strategies can be more complex. During filling, the incoming tide raises the basin. During the first hold, the gates close while the sea level changes; this creates a difference between the two sides. Then water moves through the turbines during generation. The final hold gives the system time to wait for the next suitable difference in levels. There is a trade-off here: waiting can increase the head, but it also means that the station is not generating during that time. The exact schedule depends on the site, the tide, and the operating strategy, so this is a teaching diagram rather than a plant timetable.',
    'Inside a bulb turbine, water turns the runner blades. The runner is connected by a shaft directly to the generator, so this compact design does not need a gearbox. In a bulb unit, the generator sits inside a streamlined housing in the water passage. As the shaft turns, the generator converts mechanical rotation into electrical energy that can be sent to the grid. The amount of power depends on several factors, including water flow and the difference in height between the two sides. The important conversion is movement of water, to rotation, to electricity. Some tidal machines can also operate in both directions, depending on their design and operating mode.',
    'La Rance is on the coast of Brittany, in north-western France, close to Saint-Malo and Dinard. It was commissioned in 1966 and became a landmark in the history of tidal power. The barrage is about 750 metres long and contains twenty-four bulb turbine units. Together, they provide an installed capacity of 240 megawatts. Installed capacity is the maximum rated output of the equipment, not a promise that it produces that amount continuously. A road also crosses the structure, connecting Saint-Malo and Dinard. This is a useful example of how a tidal project can become part of local infrastructure as well as an electricity plant.',
    'There are several reasons to consider tidal power. First, the timing of the tides can be forecast years in advance, which can help planners coordinate energy supply. Second, the station does not burn fuel while generating electricity, so it has no direct carbon emissions during operation. Third, civil engineering structures are designed for long service lives; planning assumptions can be around fifty to one hundred years, depending on the project and maintenance. Finally, a barrage may carry a road or contribute to coastal protection. These benefits are not automatic. A road is only useful where it connects communities, and flood protection depends on design and local conditions. Still, the chance to combine services can strengthen a project’s value.',
    'There are also serious trade-offs. A barrage is a major construction project, and planning through construction may take roughly eight to fifteen years, depending on the site and approvals. Suitable sites are uncommon: many proposals look for a tidal range above five metres, along with an estuary shape that makes the project practical. Changing water flow can affect mudflats, sediment movement, habitats, and the way an estuary develops. These impacts need local study rather than a single general answer. Finally, generation is intermittent because there are periods when water levels are close to equal. A predictable schedule helps the grid plan, but it does not mean power is available every minute. The central question is whether the energy benefit justifies the local cost and change.',
    'To conclude, remember four points. First, tides are a predictable natural resource shaped mainly by the Moon, with the Sun also playing a role. Second, the difference between sea and basin levels is what drives water through the barrage. Third, turbines and generators convert that flow into electricity, and bulb units can do this without a gearbox. Fourth, location matters: only some sites have the right geography, and the benefits must be balanced against cost and environmental change. La Rance shows both the technical promise and the multi-purpose nature of this kind of infrastructure. Thank you for listening. What questions do you have?'
  ];
  const titles = ['SLIDE 1 · OPENING','SLIDE 2 · THE RESOURCE','SLIDE 3 · DEFINITION','SLIDE 4 · ENGINEERING DESIGN','SLIDE 5 · OPERATION','SLIDE 6 · ENERGY CONVERSION','SLIDE 7 · CASE STUDY','SLIDE 8 · ADVANTAGES','SLIDE 9 · CHALLENGES','SLIDE 10 · CONCLUSION'];
  let index = 0, showSources = false, autoPlay = false, remaining = 510, slideSeconds = 0, tick = null, phaseTick = null, stepTick = null;
  mainSlides.forEach((_, i) => {
    const b = document.createElement('button'); b.className = 'dot-btn'; b.setAttribute('aria-label', `Go to slide ${i + 1}`); b.addEventListener('click', () => go(i)); dots.appendChild(b);
  });
  function visibleSlides(){ return showSources ? allSlides : mainSlides; }
  function currentVisibleIndex(){ return visibleSlides().indexOf(allSlides[index]); }
  function go(next){
    const list = visibleSlides();
    next = Math.max(0, Math.min(list.length - 1, next));
    const target = list[next]; index = allSlides.indexOf(target); slideSeconds = 0;
    allSlides.forEach((s,i) => { s.classList.remove('active','before'); if(i === index) s.classList.add('active'); else if(i < index) s.classList.add('before'); });
    [...dots.children].forEach((d,i)=>d.classList.toggle('active',i===mainSlides.indexOf(target)));
    const mainIndex = mainSlides.indexOf(target);
    slideCount.textContent = mainIndex < 0 ? 'SRC / 10' : `${String(mainIndex+1).padStart(2,'0')} / 10`;
    progress.style.width = `${((Math.max(0,mainIndex)+1)/10)*100}%`;
    document.getElementById('prevBtn').disabled = next === 0;
    document.getElementById('nextBtn').disabled = next === list.length-1;
    document.getElementById('notesSlideLabel').textContent = mainIndex < 0 ? 'SOURCES · REFERENCES' : titles[mainIndex];
    document.getElementById('notesText').textContent = mainIndex < 0 ? 'These sources support the figures and background information used throughout the talk. The diagrams are original schematic illustrations prepared for this presentation.' : notes[mainIndex];
    document.getElementById('notesIndex').textContent = mainIndex < 0 ? 'SRC / 10' : `${String(mainIndex+1).padStart(2,'0')} / 10`;
    restartSlideAnimations();
  }
  function restartSlideAnimations(){
    clearInterval(phaseTick); clearInterval(stepTick);
    const mainIndex = mainSlides.indexOf(allSlides[index]);
    if(mainIndex === 2){ const steps=[...document.querySelectorAll('.steps .step')]; let n=0; stepTick=setInterval(()=>{steps.forEach((s,i)=>s.classList.toggle('active',i===n)); n=(n+1)%steps.length;},2400); }
    if(mainIndex === 4){
      const phases=[...document.querySelectorAll('.phase-list .phase')], labels=['Incoming tide fills the basin through open gates.','The gates close as sea level starts to fall.','A level difference sends water through the turbines.','Generation pauses while the system waits for the next tide.']; let n=0;
      const sea=document.getElementById('seaPath'), basin=document.getElementById('basinPath'), seaDot=document.querySelector('.sea-dot'), basinDot=document.querySelector('.basin-dot');
      phaseTick=setInterval(()=>{phases.forEach((p,i)=>p.classList.toggle('active',i===n));document.getElementById('phaseText').textContent=labels[n];n=(n+1)%4;},3400);
      let t=0; const animate=()=>{if(mainSlides.indexOf(allSlides[index])!==4)return; t+=.004; const len=sea.getTotalLength(); const p=sea.getPointAtLength((t%1)*len); seaDot.setAttribute('cx',p.x);seaDot.setAttribute('cy',p.y);const q=basin.getPointAtLength((t%1)*basin.getTotalLength());basinDot.setAttribute('cx',q.x);basinDot.setAttribute('cy',q.y);requestAnimationFrame(animate)};requestAnimationFrame(animate);
    }
  }
  document.getElementById('prevBtn').addEventListener('click',()=>go(currentVisibleIndex()-1));
  document.getElementById('nextBtn').addEventListener('click',()=>go(currentVisibleIndex()+1));
  sourceToggle.addEventListener('click',()=>{
    showSources=!showSources; sourceToggle.setAttribute('aria-pressed',String(showSources)); sourceToggle.textContent=showSources?'− Sources':'+ Sources';
    if(showSources) go(visibleSlides().length-1); else if(index===sourceSlide) go(mainSlides.length-1);
    document.getElementById('nextBtn').disabled=currentVisibleIndex()===visibleSlides().length-1;
  });
  document.querySelectorAll('.component').forEach(button=>button.addEventListener('click',()=>{
    document.querySelectorAll('.component').forEach(b=>b.classList.toggle('active',b===button));
    const copy={1:'Sluice gates open and close to regulate water entering or leaving the basin.',2:'The turbine caisson is a watertight structural housing for the generating unit.',3:'The draft tube guides water away from the runner and back into the estuary.',4:'The road deck carries traffic over the barrage, making the structure serve transport too.',5:'Rock-fill embankments close the channel and connect the concrete sections to the shore.'};
    document.getElementById('componentNote').textContent=copy[button.dataset.component];
  }));
  function toggleNotes(force){const open=force??!notesPanel.classList.contains('open');notesPanel.classList.toggle('open',open);notesPanel.setAttribute('aria-hidden',String(!open));notesToggle.setAttribute('aria-expanded',String(open));}
  notesToggle.addEventListener('click',()=>toggleNotes()); document.getElementById('closeNotes').addEventListener('click',()=>toggleNotes(false));
  function updateTimer(){const m=Math.floor(remaining/60),s=remaining%60;document.getElementById('timer').textContent=`${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;}
  function setPlay(state){autoPlay=state;const b=document.getElementById('playBtn');b.textContent=autoPlay?'Ⅱ':'▶';b.setAttribute('aria-label',autoPlay?'Pause presentation mode':'Start presentation mode');b.title=autoPlay?'Pause presentation mode':'Presentation mode';clearInterval(tick);if(autoPlay){tick=setInterval(()=>{remaining=Math.max(0,remaining-1);slideSeconds++;updateTimer();if(remaining===0){setPlay(false);return;}if(slideSeconds>=51&&currentVisibleIndex()<mainSlides.length-1)go(currentVisibleIndex()+1);},1000);}}
  document.getElementById('playBtn').addEventListener('click',()=>setPlay(!autoPlay));
  document.addEventListener('keydown',e=>{
    if(e.altKey||e.ctrlKey||e.metaKey)return;
    if(e.key===' '&&e.target instanceof Element&&e.target.closest('summary,button,a'))return;
    if(e.key==='Escape'){toggleNotes(false);return;}
    if(['ArrowRight',' ','PageDown'].includes(e.key)){e.preventDefault();if(currentVisibleIndex()<visibleSlides().length-1)go(currentVisibleIndex()+1);}
    if(['ArrowLeft','PageUp'].includes(e.key)){e.preventDefault();if(currentVisibleIndex()>0)go(currentVisibleIndex()-1);}
    if(e.key.toLowerCase()==='n')toggleNotes();
  });
  // Reveal the optional references control only while presenting the final conclusion.
  const observer=new MutationObserver(()=>{const mainIndex=mainSlides.indexOf(allSlides[index]);sourceToggle.classList.toggle('show',mainIndex===mainSlides.length-1||index===sourceSlide);});
  observer.observe(document.getElementById('slides'),{subtree:true,attributes:true,attributeFilter:['class']});
  document.addEventListener('fullscreenchange',()=>{});
  document.getElementById('playBtn').addEventListener('dblclick',()=>{if(!document.fullscreenElement)document.documentElement.requestFullscreen?.();else document.exitFullscreen?.();});
  go(0); updateTimer();
})();
