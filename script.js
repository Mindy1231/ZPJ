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


/* Green Loop: character, module and recycling tabs */
function bindGreenTabs(tabSelector,panelSelector,onActivate){
  const tabs=[...document.querySelectorAll(tabSelector)];
  const panels=[...document.querySelectorAll(panelSelector)];
  if(!tabs.length||!panels.length)return;
  const activate=(tab,focus=false)=>{
    const key=tab.dataset[Object.keys(tab.dataset).find(k=>k.endsWith('Tab'))];
    tabs.forEach(item=>{const active=item===tab;item.classList.toggle('is-active',active);item.setAttribute('aria-selected',String(active));item.tabIndex=active?0:-1;});
    panels.forEach(panel=>panel.hidden=panel.dataset[Object.keys(panel.dataset).find(k=>k.endsWith('Panel'))]!==key);
    if(onActivate)onActivate(key);
    if(focus)tab.focus();
  };
  tabs.forEach((tab,index)=>{
    tab.tabIndex=tab.classList.contains('is-active')?0:-1;
    tab.addEventListener('click',()=>activate(tab));
    tab.addEventListener('keydown',event=>{
      if(['ArrowRight','ArrowDown','ArrowLeft','ArrowUp'].includes(event.key)){
        event.preventDefault();
        const forward=event.key==='ArrowRight'||event.key==='ArrowDown';
        activate(tabs[(index+(forward?1:-1)+tabs.length)%tabs.length],true);
      }
    });
  });
}
bindGreenTabs('[data-green-brand-tab]','[data-green-brand-panel]');
bindGreenTabs('[data-green-module-tab]','[data-green-module-panel]');
bindGreenTabs('[data-green-recycle-tab]','[data-green-recycle-panel]');
document.querySelectorAll('[data-green-character-tab]').forEach(tab=>{
  tab.addEventListener('click',()=>{
  const key=tab.dataset.greenCharacterTab;
  document.querySelectorAll('[data-green-character-tab]').forEach(item=>{
    const active=item===tab;item.classList.toggle('is-active',active);item.setAttribute('aria-selected',String(active));
  });
  const image=document.querySelector('[data-green-character-image]');
  const stage=document.querySelector('.green-character-stage');
  if(stage)stage.classList.toggle('is-expressions',key==='expressions');
  const caption=document.querySelector('[data-green-character-caption]');
  const sources={
    front:['assets/green-loop-web-optimized-assets/green-loop-character-front.webp','标准正面造型，用于品牌展示与主要引导场景。','小环角色正面造型'],
    side:['assets/green-loop-web-optimized-assets/green-loop-character-side.webp','我以侧面造型展示角色动态与场景延展。','小环角色侧面造型'],
    expressions:['assets/green-loop-web-optimized-assets/green-loop-character-expressions.webp','我用五种表情覆盖提示、疑问、反馈与鼓励等场景。','小环角色五种表情规范']
  };
  const item=sources[key];if(image&&item){image.src=item[0];image.alt=item[2];}if(caption&&item)caption.textContent=item[1];
  });
});


/* Green Loop brand palette: select a swatch to inspect its specification */
document.querySelectorAll('[data-brand-swatch]').forEach(swatch=>{
  swatch.addEventListener('click',()=>{
    document.querySelectorAll('[data-brand-swatch]').forEach(item=>{
      const active=item===swatch;
      item.classList.toggle('is-selected',active);
      item.setAttribute('aria-pressed',String(active));
    });
    const name=document.querySelector('[data-brand-color-name]');
    const hex=document.querySelector('[data-brand-color-hex]');
    const ratio=document.querySelector('[data-brand-color-ratio]');
    const preview=document.querySelector('[data-brand-color-preview]');
    const bar=document.querySelector('[data-brand-color-bar]');
    if(name)name.textContent=swatch.dataset.name;
    if(hex)hex.textContent=swatch.dataset.hex;
    if(ratio)ratio.textContent=swatch.dataset.ratio;
    if(preview)preview.style.background=swatch.dataset.hex;
    if(bar)bar.style.width=swatch.dataset.ratio;
  });
});

/* Project 03: accessible feature-module tabs */
document.querySelectorAll('[data-flood-modules]').forEach(group=>{
 const tabs=[...group.querySelectorAll('[data-flood-module-tab]')];
 const panels=[...group.querySelectorAll('[data-flood-module-panel]')];
 if(!tabs.length||!panels.length)return;
 const activate=(tab,focus=false)=>{
  const key=tab.dataset.floodModuleTab;
  tabs.forEach(item=>{const active=item===tab;item.classList.toggle('is-active',active);item.setAttribute('aria-selected',String(active));item.tabIndex=active?0:-1;});
  panels.forEach(panel=>{panel.hidden=panel.dataset.floodModulePanel!==key;});
  if(focus)tab.focus();
 };
 tabs.forEach((tab,index)=>{
  tab.tabIndex=tab.classList.contains('is-active')?0:-1;
  tab.addEventListener('click',()=>activate(tab));
  tab.addEventListener('keydown',event=>{
   if(['ArrowRight','ArrowDown','ArrowLeft','ArrowUp','Home','End'].includes(event.key)){
    event.preventDefault();
    let next=index;
    if(event.key==='Home')next=0;else if(event.key==='End')next=tabs.length-1;else next=(index+(['ArrowRight','ArrowDown'].includes(event.key)?1:-1)+tabs.length)%tabs.length;
    activate(tabs[next],true);
   }
  });
 });
});
