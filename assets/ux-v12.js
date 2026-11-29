/* BinBol shared shell + preferences (v1.2). No auth or private dev-page claims. */
(()=>{'use strict';
const KEY='binbol:user-preferences:v1';
const $=id=>document.getElementById(id);
const defaults={reduceMotion:false,autoHideHeader:false,compact:false};
let prefs={...defaults};try{const v=JSON.parse(localStorage.getItem(KEY)||'{}');if(v&&typeof v==='object')prefs={...prefs,...Object.fromEntries(Object.entries(v).filter(([k])=>k in defaults))}}catch{}
function applyPrefs(){document.body.classList.toggle('bb-reduce-motion',!!prefs.reduceMotion);document.body.classList.toggle('bb-compact',!!prefs.compact);if($('bbPrefMotion'))$('bbPrefMotion').checked=!!prefs.reduceMotion;if($('bbPrefAutoNav'))$('bbPrefAutoNav').checked=!!prefs.autoHideHeader;if($('bbPrefCompact'))$('bbPrefCompact').checked=!!prefs.compact;try{localStorage.setItem(KEY,JSON.stringify(prefs))}catch{}}
function icon(name){const paths={settings:'<path d="M4 7h16M4 17h16M9 4v6m6 4v6"/>',close:'<path d="M5 5l14 14M19 5 5 19"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4.5 21c.5-5 4-7 7.5-7s7 2 7.5 7"/>',code:'<path d="m9 7-5 5 5 5m6-10 5 5-5 5M14 4l-4 16"/>',github:'<path d="M9 19c-4.4 1.1-4.4-2.3-6-2.7m6 5v-3.1C5 19.2 3 16.8 3 13.5c0-1.8.7-3.3 1.8-4.4-.3-1-.3-2.3.2-3.7 1.3.1 2.2.5 3 1.2a12 12 0 0 1 8 0c.9-.7 1.8-1.1 3-1.2.5 1.4.5 2.7.2 3.7 1.1 1.1 1.8 2.6 1.8 4.4 0 3.3-2 5.7-6 4.7V22"/>',play:'<path d="m8 5 12 7-12 7V5Z"/>',brain:'<path d="M12 6a4 4 0 0 0-7 3 4 4 0 0 0 0 7 4 4 0 0 0 7 3m0-13a4 4 0 0 1 7 3 4 4 0 0 1 0 7 4 4 0 0 1-7 3M12 6v13M8 9l2 2m6-2-2 2"/>',memory:'<rect x="4" y="7" width="16" height="10" rx="2"/><path d="M8 7V4m4 3V4m4 3V4M8 17v3m4-3v3m4-3v3M8 11h8m-8 3h8"/>'};return `<svg class="bb-icon" viewBox="0 0 24 24" aria-hidden="true">${paths[name]||paths.settings}</svg>`}
function openPrefs(){const p=$('bbUserPrefs');if(!p)return;p.hidden=false;applyPrefs();$('bbMenu')?.setAttribute('hidden','');$('bbUserClose')?.focus();}
function initMenu(){const isWorkspace=!!$('screen-root');document.body.classList.toggle('bb-workspace',isWorkspace);
 const trigger=$('bbSettingsTrigger');if(!trigger)return;
 const parent=trigger.closest('.bb-account-menu');if(!parent)return;
 trigger.innerHTML=icon('settings');trigger.setAttribute('aria-label','Open user and developer settings');trigger.setAttribute('title','User & Developer settings');
 const menu=document.createElement('div');menu.id='bbMenu';menu.className='bb-menu';menu.hidden=true;menu.setAttribute('role','group');menu.innerHTML=`<h3>Settings</h3><button type="button" id="bbOpenPrefs">${icon('user')} <b>User preferences</b></button><button type="button" id="bbOpenDesign">${icon('settings')} <b>Design Studio · Dev</b></button><a href="dev.html" title="Development-only component library; unlisted but not secured">${icon('code')} <b>Developer mechanics library</b></a><span>Dev pages are public when deployed. This prototype does not provide authentication.</span>`;document.body.append(menu);
 const panel=document.createElement('aside');panel.id='bbUserPrefs';panel.className='bb-user-panel';panel.hidden=true;panel.setAttribute('role','dialog');panel.setAttribute('aria-label','User preferences');panel.innerHTML=`<button type="button" id="bbUserClose" class="bb-close" aria-label="Close preferences">×</button><h2>Personal preferences</h2><p>Only your browser stores these options. Design presets are separate.</p><label>Reduce animations<input id="bbPrefMotion" type="checkbox"></label><label>Auto-hide top bar (desktop)<input id="bbPrefAutoNav" type="checkbox"></label><label>Compact content spacing<input id="bbPrefCompact" type="checkbox"></label>`;document.body.append(panel);
 trigger.addEventListener('click',()=>{const rect=trigger.getBoundingClientRect();menu.style.position='fixed';menu.style.right=Math.max(10,window.innerWidth-rect.right)+'px';menu.style.top=Math.min(window.innerHeight-240,rect.bottom+10)+'px';menu.hidden=!menu.hidden;if(!menu.hidden)panel.hidden=true});
 $('bbOpenPrefs').addEventListener('click',openPrefs);
 $('bbOpenDesign').addEventListener('click',()=>{menu.hidden=true;const hiddenOriginal=$(isWorkspace?'settingsOpen':'settings-open');hiddenOriginal?.click()});
 $('bbUserClose').addEventListener('click',()=>panel.hidden=true);
 [['bbPrefMotion','reduceMotion'],['bbPrefAutoNav','autoHideHeader'],['bbPrefCompact','compact']].forEach(([id,key])=>$(id).addEventListener('change',e=>{prefs[key]=e.target.checked;applyPrefs();navBehavior()}));
 document.addEventListener('pointerdown',e=>{if(!parent.contains(e.target)&&!menu.contains(e.target))menu.hidden=true;if(!panel.contains(e.target)&&!parent.contains(e.target))panel.hidden=true});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'){menu.hidden=true;panel.hidden=true}});
 applyPrefs();navBehavior();
 const more=$('bbMobileMoreTrigger'),mobile=$('bbMobileMoreMenu');if(more&&mobile){more.addEventListener('click',()=>mobile.hidden=!mobile.hidden);mobile.addEventListener('click',e=>{if(e.target.closest('button'))mobile.hidden=true});$('bbMobileOpenPrefs')?.addEventListener('click',openPrefs);document.addEventListener('click',e=>{if(!more.contains(e.target)&&!mobile.contains(e.target))mobile.hidden=true})}
}

let navBound=false;function navBehavior(){const header=document.querySelector('body.bb-workspace .topbar');if(!header||navBound)return;navBound=true;let lastY=0;
 function refresh(y){if(!prefs.autoHideHeader||window.innerWidth<=790){header.classList.remove('bb-nav-hidden');return}if(y>220&&window.scrollY>185)header.classList.add('bb-nav-hidden');else if(y<window.scrollY-25||window.scrollY<185)header.classList.remove('bb-nav-hidden');lastY=window.scrollY}
 window.addEventListener('scroll',()=>refresh(lastY),{passive:true});
 document.addEventListener('pointermove',e=>{if(e.clientY<window.innerHeight*.16||e.clientY<90)header.classList.remove('bb-nav-hidden')},{passive:true});
 header.addEventListener('focusin',()=>header.classList.remove('bb-nav-hidden'));
}
function replayHome(){if(document.body.classList.contains('bb-reduce-motion'))return;const hero=document.querySelector('.hero-glass');const word=hero?.querySelector('.logo-frame,.wordmark');if(word){word.classList.remove('bb-enter');void word.offsetWidth;word.classList.add('bb-enter')};hero?.classList.add('bb-home-shine')}
function init(){initMenu();if(!document.body.classList.contains('bb-workspace')){const bar=document.querySelector('.hero-glass .tagline');bar?.classList.add('bb-home-shine');replayHome();window.addEventListener('pageshow',replayHome)}else{const brand=document.querySelector('.topbar .brand');brand?.classList.add('bb-home-shine');}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
