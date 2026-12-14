const edits = [
  {client:'Scalebucks', reel:'Reel 1', duration:'00:25', group:'scalebucks', video:'assets/work/scalebucks-reel-1.mp4', poster:'assets/work/scalebucks-reel-1.webp'},
  {client:'Scalebucks', reel:'Reel 2', duration:'00:31', group:'scalebucks', video:'assets/work/scalebucks-reel-2.mp4', poster:'assets/work/scalebucks-reel-2.webp'},
  {client:'AMR', reel:'Reel 1', duration:'00:31', group:'more', video:'assets/work/amr-reel-1.mp4', poster:'assets/work/amr-reel-1.webp'},
  {client:'AMR', reel:'Reel 5', duration:'00:46', group:'more', video:'assets/work/amr-reel-5.mp4', poster:'assets/work/amr-reel-5.webp'},
  {client:'Sikara', reel:'Reel 7', duration:'00:43', group:'sikara', video:'assets/work/sikara-reel-7.mp4', poster:'assets/work/sikara-reel-7.webp'},
  {client:'Sikara', reel:'Reel 1', duration:'00:40', group:'sikara', video:'assets/work/sikara-sureka-1.mp4', poster:'assets/work/sikara-sureka-1.webp'},
  {client:'Asian Poultry', reel:'Reel 1', duration:'00:45', group:'more', video:'assets/work/asian-reel-1.mp4', poster:'assets/work/asian-reel-1.webp'},
  {client:'Asian Poultry', reel:'Reel 2', duration:'00:51', group:'more', video:'assets/work/asian-reel-2.mp4', poster:'assets/work/asian-reel-2.webp'},
  {client:'Nooni', reel:'Reel 1', duration:'00:53', group:'more', video:'assets/work/nooni-reel-1.mp4', poster:'assets/work/nooni-reel-1.webp'},
  {client:'Nooni', reel:'Reel 2', duration:'00:33', group:'more', video:'assets/work/nooni-reel-2.mp4', poster:'assets/work/nooni-reel-2.webp'},
  {client:'Sri Dharani', reel:'Reel 2', duration:'00:24', group:'more', video:'assets/work/dharani-reel-2.mp4', poster:'assets/work/dharani-reel-2.webp'},
  {client:'Sri Dharani', reel:'Reel 4', duration:'00:22', group:'more', video:'assets/work/dharani-reel-4.mp4', poster:'assets/work/dharani-reel-4.webp'},
  {client:'Dentix', reel:'Reel 1', duration:'00:38', group:'more', video:'assets/work/dentix-reel-1.mp4', poster:'assets/work/dentix-reel-1.webp'},
  {client:'Dentix', reel:'Reel 2', duration:'00:46', group:'more', video:'assets/work/dentix-reel-2.mp4', poster:'assets/work/dentix-reel-2.webp'},
  {client:'Studio', reel:'Reel 1', duration:'00:21', group:'more', video:'assets/work/studio-reel-1.mp4', poster:'assets/work/studio-reel-1.webp'}
];

document.getElementById('year').textContent = new Date().getFullYear();

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');


// This fixed progress cue never takes up layout space.
const scrollProgress = document.createElement('div');
scrollProgress.className = 'scroll-progress';
scrollProgress.setAttribute('aria-hidden', 'true');
document.body.append(scrollProgress);

let progressFrame = 0;
function updateScrollProgress() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
  scrollProgress.style.setProperty('--scroll-progress', progress);
  progressFrame = 0;
}
window.addEventListener('scroll', () => {
  if (!progressFrame) progressFrame = requestAnimationFrame(updateScrollProgress);
}, {passive:true});
updateScrollProgress();



const menuToggle = document.querySelector('.menu-toggle');
const nav = document.getElementById('site-nav');
menuToggle.addEventListener('click', () => {
  const open = menuToggle.getAttribute('aria-expanded') !== 'true';
  menuToggle.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('open', open);
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  menuToggle.setAttribute('aria-expanded', 'false');
  nav.classList.remove('open');
}));

const inlineVideos = [...document.querySelectorAll('.inline-video')];
document.querySelectorAll('.video-shell').forEach(shell => {
  const video = shell.querySelector('video');
  const cover = shell.querySelector('.play-cover');
  cover.addEventListener('click', () => {
    inlineVideos.forEach(other => { if (other !== video) other.pause(); });
    if (!video.src) video.src = video.dataset.src;
    cover.hidden = true;
    video.play().catch(() => { cover.hidden = false; });
  });
  video.addEventListener('play', () => inlineVideos.forEach(other => { if (other !== video) other.pause(); }));
  video.addEventListener('ended', () => { cover.hidden = false; });
});

const grid = document.getElementById('archive-grid'); grid.replaceChildren();
edits.forEach((edit, index) => {
  const card = document.createElement('button');
  card.type = 'button'; card.className = 'archive-card'; card.dataset.group = edit.client; card.dataset.index = String(index);
  card.setAttribute('aria-label', `Play ${edit.client} ${edit.reel}`);
  card.innerHTML = `<img src="${edit.poster}" alt="" loading="lazy"><div><span>${String(index + 1).padStart(2,'0')} / ${edit.duration}</span><strong>${edit.client} · ${edit.reel}</strong></div>`;
  grid.append(card);
});

const bins = document.querySelector('.filters');
const clients = [...new Set(edits.map(edit => edit.client))];
bins.replaceChildren();
['all', ...clients].forEach((client, index) => {
  const button = document.createElement('button');
  button.type = 'button'; button.className = 'filter' + (index === 0 ? ' active' : '');
  button.dataset.filter = client; button.setAttribute('aria-pressed', String(index === 0));
  const count = client === 'all' ? edits.length : edits.filter(edit => edit.client === client).length;
  button.textContent = (client === 'all' ? 'All edits' : client) + ' / ' + String(count).padStart(2,'0');
  bins.append(button);
});
document.querySelectorAll('.filter').forEach(button => {
  button.addEventListener('click', () => {
    const selected = button.dataset.filter;
    document.querySelectorAll('.filter').forEach(item => { const active = item === button; item.classList.toggle('active', active); item.setAttribute('aria-pressed', String(active)); });
    document.querySelectorAll('.archive-card').forEach(card => { card.hidden = selected !== 'all' && card.dataset.group !== selected; if (!card.hidden) card.classList.add('visible'); });
  });
});

const dialog = document.getElementById('reel-dialog');
const dialogVideo = document.getElementById('dialog-video');
const dialogTitle = document.getElementById('dialog-title');
const dialogIndex = document.getElementById('dialog-index');
const closeDialog = () => {
  dialogVideo.pause(); dialogVideo.removeAttribute('src'); dialogVideo.removeAttribute('poster'); dialogVideo.load(); dialog.close();
};
grid.addEventListener('click', event => {
  const card = event.target.closest('.archive-card'); if (!card) return;
  inlineVideos.forEach(video => video.pause());
  const index = Number(card.dataset.index); const edit = edits[index];
  dialogTitle.textContent = `${edit.client} / ${edit.reel}`;
  dialogIndex.textContent = `${String(index + 1).padStart(2,'0')} / 15 · ${edit.duration}`;
  dialogVideo.poster = edit.poster; dialogVideo.src = edit.video; dialog.showModal(); dialogVideo.play().catch(() => {});
});
document.querySelector('.dialog-close').addEventListener('click', closeDialog);
dialog.addEventListener('click', event => { if (event.target === dialog) closeDialog(); });
dialog.addEventListener('cancel', event => { event.preventDefault(); closeDialog(); });

const copyButton = document.querySelector('.copy-email');
const copyStatus = document.querySelector('.copy-status');
copyButton.addEventListener('click', async () => {
  const email = copyButton.dataset.email;
  try { await navigator.clipboard.writeText(email); copyStatus.textContent = `Copied ${email}`; }
  catch { copyStatus.textContent = email; }
});

const revealTargets = document.querySelectorAll('.section-label, .section-heading, .about-grid, .featured-card, .archive-card, .skill-card, .process-grid article, .contact-copy');
document.querySelectorAll('.featured-grid, .archive-grid, .skill-grid, .process-grid').forEach(group => {
  [...group.children].forEach((element, index) => {
    element.style.setProperty('--reveal-delay', `${Math.min(index, 7) * 45}ms`);
  });
});
if (reducedMotion.matches || !('IntersectionObserver' in window)) revealTargets.forEach(element => element.classList.add('visible'));
else {
  revealTargets.forEach(element => element.classList.add('reveal'));
  const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); } }), {threshold:.08, rootMargin:'0px 0px -8% 0px'});
  revealTargets.forEach(element => observer.observe(element));
}

const paperReveal = document.querySelector('[data-paper-reveal]');
if (paperReveal) {
  if (reducedMotion.matches || !('IntersectionObserver' in window)) paperReveal.classList.add('is-revealed');
  else {
    const paperObserver = new IntersectionObserver(entries => entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-revealed');
      paperObserver.unobserve(entry.target);
    }), {threshold:.16, rootMargin:'0px 0px -8% 0px'});
    paperObserver.observe(paperReveal);
  }
  if ('IntersectionObserver' in window) {
    const paperVisibility = new IntersectionObserver(entries => {
      entries.forEach(entry => document.body.classList.toggle('paper-in-view', entry.isIntersecting));
    }, {threshold:.08, rootMargin:'-10% 0px -10% 0px'});
    paperVisibility.observe(paperReveal.closest('.paper-story'));
  }
}

// Pointer tilt is applied only to inner surfaces, preserving card positions.
const tiltTargets = document.querySelectorAll('.featured-card .video-shell, .skill-card');
function resetTilt(element) {
  element.style.setProperty('--tilt-x', '0deg');
  element.style.setProperty('--tilt-y', '0deg');
  element.style.setProperty('--tilt-lift', '0px');
}
tiltTargets.forEach(element => {
  element.addEventListener('pointermove', event => {
    if (reducedMotion.matches || event.pointerType === 'touch') return;
    const bounds = element.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - .5;
    const y = (event.clientY - bounds.top) / bounds.height - .5;
    element.style.setProperty('--tilt-x', `${(-y * 3.5).toFixed(2)}deg`);
    element.style.setProperty('--tilt-y', `${(x * 4.5).toFixed(2)}deg`);
    element.style.setProperty('--tilt-lift', '-3px');
  });
  element.addEventListener('pointerleave', () => resetTilt(element));
  element.addEventListener('blur', () => resetTilt(element), true);
});

const timeline = document.getElementById('edit-timeline');
const timelineToggle = document.getElementById('timeline-toggle');
const timelineScrub = document.getElementById('timeline-scrub');
const timelineTime = document.getElementById('timeline-time');
const timelineStage = document.getElementById('timeline-stage');
const timelineClips = [...timeline.querySelectorAll('[data-range-start]')];
const rhythmBars = timeline.querySelector('.rhythm-bars');
const rhythmPattern = [28,54,38,72,44,88,58,36,66,48,82,42,62,34,76,51,90,46,68,39,58,84,43,72,35,62,95,47,79,54,37,69,86,44,60,33,75,52,89,41,64,49,81,55,36,70,45,60];
rhythmBars.innerHTML = rhythmPattern.map(height => `<i style="--bar-height:${height}%"></i>`).join('');

let timelineValue = 0;
let timelinePlaying = false;
let timelineFrame = 0;
let timelineStartedAt = 0;

function formatTimeline(value) {
  const seconds = Math.floor(value);
  const frames = Math.floor((value - seconds) * 24);
  return `00:${String(seconds).padStart(2,'0')}:${String(frames).padStart(2,'0')}`;
}

function currentTimelineStage(value) {
  if (value < 4) return {key:'hook', label:'01 / THE HOOK'};
  if (value < 8) return {key:'build', label:'02 / THE BUILD'};
  return {key:'payoff', label:'03 / THE PAYOFF'};
}

function setTimeline(value) {
  timelineValue = Math.min(12, Math.max(0, Number(value)));
  const progress = `${(timelineValue / 12) * 100}%`;
  const stage = currentTimelineStage(timelineValue);
  timeline.style.setProperty('--timeline-progress', progress); timeline.style.setProperty('--fraction',timelineValue/12);
  timelineScrub.value = String(timelineValue);
  timelineTime.value = formatTimeline(timelineValue);
  timelineStage.textContent = stage.label;
  timelineClips.forEach(element => {
    const start = Number(element.dataset.rangeStart);
    const end = Number(element.dataset.rangeEnd);
    const active = timelineValue >= start && (timelineValue < end || (end === 12 && timelineValue === 12));
    element.classList.toggle('active', active);
  });
}

function stopTimeline() {
  timelinePlaying = false;
  cancelAnimationFrame(timelineFrame);
  timeline.classList.remove('playing');
  timelineToggle.setAttribute('aria-pressed', 'false');
  timelineToggle.textContent = reducedMotion.matches ? 'Next beat' : '▶ Play';
}

function runTimeline(timestamp) {
  if (!timelinePlaying) return;
  let nextValue = (timestamp - timelineStartedAt) / 1000;
  if (nextValue >= 12) {
    const completedLoops = Math.floor(nextValue / 12);
    timelineStartedAt += completedLoops * 12000;
    nextValue %= 12;
  }
  setTimeline(nextValue);
  timelineFrame = requestAnimationFrame(runTimeline);
}

function startTimeline() {
  if (timelinePlaying || reducedMotion.matches) return;
  if (timelineValue >= 12) setTimeline(0);
  timelinePlaying = true;
  timelineStartedAt = performance.now() - timelineValue * 1000;
  timeline.classList.add('playing');
  timelineToggle.setAttribute('aria-pressed', 'true');
  timelineToggle.textContent = 'Ⅱ Pause';
  timelineFrame = requestAnimationFrame(runTimeline);
}

timelineToggle.addEventListener('click', () => {
  if (reducedMotion.matches) {
    setTimeline(timelineValue >= 12 ? 0 : timelineValue < 4 ? 4 : timelineValue < 8 ? 8 : 12);
    return;
  }
  if (timelinePlaying) return stopTimeline();
  startTimeline();
});

timelineScrub.addEventListener('input', event => {
  setTimeline(event.target.value);
  if (timelinePlaying) timelineStartedAt = performance.now() - timelineValue * 1000;
});
timeline.querySelectorAll('[data-timeline-jump]').forEach(button => button.addEventListener('click', () => {
  setTimeline(button.dataset.timelineJump);
  if (timelinePlaying) timelineStartedAt = performance.now() - timelineValue * 1000;
}));
setTimeline(0);

if ('IntersectionObserver' in window) {
  const timelineVisibility = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      document.body.classList.toggle('timeline-in-view', entry.isIntersecting);
      if (entry.isIntersecting) startTimeline();
      else if (timelinePlaying) stopTimeline();
    });
  }, {threshold:.18});
  timelineVisibility.observe(timeline);
}

reducedMotion.addEventListener('change', event => {
  if (event.matches) {
    tiltTargets.forEach(resetTilt);
    stopTimeline();
  } 
});

if (reducedMotion.matches) timelineToggle.textContent = 'Next beat';

// Hunt 2.0: illustrative process stage selection and scroll progress.
const steps = [...document.querySelectorAll('[data-cut-step]')];
const display = document.querySelector('.cut-display');
function setCut(step){if(!display)return; display.dataset.stage=step.dataset.cutStep; display.querySelector('strong').textContent=step.dataset.heading; display.querySelector('p').textContent=step.dataset.description; steps.forEach(s=>s.setAttribute('aria-pressed',String(s===step)));}
steps.forEach(step=>step.addEventListener('click',()=>setCut(step)));
if('IntersectionObserver' in window && !reducedMotion.matches){const cutObserver=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)setCut(e.target)}),{threshold:.8,rootMargin:'-25% 0px -25% 0px'});steps.forEach(s=>cutObserver.observe(s));}
const brief=document.getElementById('hunt-brief');
if(brief)brief.addEventListener('submit',event=>{event.preventDefault();const data=new FormData(brief);const body='Email: '+data.get('email')+'\nDeadline: '+data.get('deadline')+'\nService: '+data.get('service')+'\nBudget: '+data.get('budget')+'\nProject: '+data.get('project');location.href='mailto:'+document.querySelector('.copy-email').dataset.email+'?subject='+encodeURIComponent('Hunt project inquiry')+'&body='+encodeURIComponent(body);});

const wordBlock=document.querySelector('.word-reveal');
if(wordBlock&&!reducedMotion.matches&&'IntersectionObserver' in window){for(const node of [...wordBlock.childNodes]){if(node.nodeType!==3)continue;const frag=document.createDocumentFragment();for(const word of node.textContent.split(/(\s+)/)){if(!word.trim()){frag.append(word);continue;}const span=document.createElement('span');span.className='reveal-word';span.textContent=word;frag.append(span);}node.replaceWith(frag);}const words=[...wordBlock.querySelectorAll('.reveal-word')];let queued=false;function paintWords(){queued=false;const rect=wordBlock.getBoundingClientRect();const amount=Math.max(0,Math.min(1,(innerHeight*.88-rect.top)/(rect.height+innerHeight*.18)));words.forEach((w,i)=>w.classList.toggle('lit',i<Math.ceil(amount*words.length)));}addEventListener('scroll',()=>{if(!queued){queued=true;requestAnimationFrame(paintWords)}},{passive:true});paintWords();}
const menu=document.querySelector('.menu-toggle');document.addEventListener('keydown',e=>{if(e.key==='Escape'){menu.setAttribute('aria-expanded','false');nav.classList.remove('open');}});
document.querySelectorAll('video').forEach(v=>v.addEventListener('error',()=>{const shell=v.closest('.video-shell');if(shell){let msg=shell.querySelector('.video-error');if(!msg){msg=document.createElement('p');msg.className='video-error';msg.setAttribute('role','status');shell.append(msg);}msg.textContent='Video could not load. Try playing again.';}}));


const backgroundReel=document.querySelector('.stage-reel video'),reelToggle=document.querySelector('.reel-toggle');
if(backgroundReel&&reelToggle){
 let manuallyPaused=reducedMotion.matches||Boolean(navigator.connection?.saveData),inView=false;
 function syncReel(){reelToggle.textContent=backgroundReel.paused?'Play motion':'Pause motion';reelToggle.setAttribute('aria-label',reelToggle.textContent+' showreel')}
 function playReel(){if(!backgroundReel.getAttribute('src'))backgroundReel.src=backgroundReel.dataset.src; backgroundReel.play().catch(syncReel)}
 reelToggle.addEventListener('click',()=>{manuallyPaused=!backgroundReel.paused;if(manuallyPaused)backgroundReel.pause();else playReel();syncReel()});
 backgroundReel.addEventListener('play',syncReel);backgroundReel.addEventListener('pause',syncReel);
 if('IntersectionObserver'in window)new IntersectionObserver(entries=>{inView=entries[0].isIntersecting;if(!inView||document.hidden)backgroundReel.pause();else if(!manuallyPaused)playReel();syncReel()},{threshold:.2}).observe(backgroundReel);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)backgroundReel.pause();else if(inView&&!manuallyPaused)playReel()});
 reducedMotion.addEventListener('change',e=>{if(e.matches){manuallyPaused=true;backgroundReel.pause()}});
 syncReel();
}
if('IntersectionObserver'in window){const links=[...nav.querySelectorAll('a[href^="#"]')];const navObserver=new IntersectionObserver(entries=>{for(const entry of entries){if(!entry.isIntersecting)continue;links.forEach(a=>{if(a.hash==='#'+entry.target.id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})}},{rootMargin:'-15% 0px -55% 0px'});links.forEach(a=>{const section=document.querySelector(a.hash);if(section)navObserver.observe(section)});}
