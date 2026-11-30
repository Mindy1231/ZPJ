const menuButton=document.querySelector('.menu');
const nav=document.querySelector('.topbar nav');
if(menuButton&&nav){menuButton.addEventListener('click',()=>{const open=nav.classList.toggle('mobile-open');menuButton.setAttribute('aria-expanded',String(open));});nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('mobile-open');menuButton.setAttribute('aria-expanded','false');}));}

/* About Me tabs */
const aboutTabs=document.querySelectorAll('[data-about-tab]');
const aboutPanels=document.querySelectorAll('[data-about-panel]');
if(aboutTabs.length&&aboutPanels.length){
  aboutTabs.forEach((tab,index)=>{
    tab.addEventListener('click',()=>{
      const target=tab.dataset.aboutTab;
      aboutTabs.forEach(item=>{
        const active=item===tab;
        item.classList.toggle('is-active',active);
        item.setAttribute('aria-selected',String(active));
        item.tabIndex=active?0:-1;
      });
      aboutPanels.forEach(panel=>{
        const active=panel.dataset.aboutPanel===target;
        panel.classList.toggle('is-active',active);
        panel.hidden=!active;
      });
    });
    tab.addEventListener('keydown',event=>{
      if(event.key==='ArrowRight'||event.key==='ArrowLeft'){
        event.preventDefault();
        const next=aboutTabs[(index+(event.key==='ArrowRight'?1:-1)+aboutTabs.length)%aboutTabs.length];
        next.focus();next.click();
      }
    });
  });
}


/* Timeline cards expand on tap/click for touch and keyboard users */
document.querySelectorAll('.journey-item[role="button"]').forEach(item=>{
  const toggle=()=>{
    const expanded=item.classList.toggle('is-expanded');
    item.setAttribute('aria-expanded',String(expanded));
  };
  item.addEventListener('click',toggle);
  item.addEventListener('keydown',event=>{
    if(event.key==='Enter'||event.key===' '){event.preventDefault();toggle();}
  });
});

/* Unified project metric accordion: one open panel per project */
document.querySelectorAll('[data-metrics-accordion]').forEach(group=>{
  const toggles=[...group.querySelectorAll('[data-metric-toggle]')];
  const panels=[...group.querySelectorAll('[data-metric-panel]')];
  const closeAll=()=>{
    toggles.forEach(button=>button.setAttribute('aria-expanded','false'));
    panels.forEach(panel=>panel.hidden=true);
  };
  toggles.forEach((button,index)=>{
    button.addEventListener('click',()=>{
      const shouldOpen=button.getAttribute('aria-expanded')!=='true';
      closeAll();
      if(shouldOpen){
        button.setAttribute('aria-expanded','true');
        panels[index].hidden=false;
      }
    });
  });
  group.querySelectorAll('[data-metric-close]').forEach(button=>button.addEventListener('click',closeAll));
});

/* Accessible tabs for Project 01 */
document.querySelectorAll('[data-case-tabs]').forEach(group=>{
 const tabs=[...group.querySelectorAll('[data-case-tab]')],panels=[...group.querySelectorAll('[data-case-panel]')];
 tabs.forEach((item,index)=>{item.tabIndex=item.classList.contains('is-active')?0:-1;});
 const activate=(tab,focus=false)=>{const target=tab.dataset.caseTab;tabs.forEach(item=>{const active=item===tab;item.classList.toggle('is-active',active);item.setAttribute('aria-selected',String(active));item.tabIndex=active?0:-1;});panels.forEach(panel=>panel.hidden=panel.dataset.casePanel!==target);if(focus)tab.focus();};
 tabs.forEach((tab,index)=>{tab.addEventListener('click',()=>activate(tab));tab.addEventListener('keydown',event=>{if(['ArrowRight','ArrowDown','ArrowLeft','ArrowUp'].includes(event.key)){event.preventDefault();const forward=event.key==='ArrowRight'||event.key==='ArrowDown';activate(tabs[(index+(forward?1:-1)+tabs.length)%tabs.length],true);}});});
});
