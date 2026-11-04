(()=>{
  window.openScheduleTimePicker=(value,day)=>new Promise(resolve=>{
    let [hour,minute]=value.split(':').map(Number);
    const overlay=document.createElement('div');overlay.className='overlay time-picker-overlay';
    const dialog=document.createElement('div');dialog.className='modal time-picker-modal';dialog.setAttribute('role','dialog');dialog.setAttribute('aria-modal','true');dialog.setAttribute('aria-labelledby','time-picker-title');
    dialog.innerHTML='<div class="modal-hdr"><span class="modal-title" id="time-picker-title"></span></div><div class="modal-body"><div class="time-picker-preview" aria-live="polite"></div><div class="time-picker-columns"></div></div><div class="modal-ftr"><button class="btn btn-ghost time-cancel"></button><button class="btn btn-primary time-apply"></button></div>';
    dialog.querySelector('.modal-title').textContent=day+' · '+t('s_updateTime');
    dialog.querySelector('.time-cancel').textContent=t('cancel');dialog.querySelector('.time-apply').textContent=t('s_ok');
    const pad=n=>String(n).padStart(2,'0');
    const paint=()=>{
      dialog.querySelector('.time-picker-preview').textContent=pad(hour)+':'+pad(minute);
      dialog.querySelectorAll('[data-time-part]').forEach(button=>{
        const chosen=Number(button.dataset.value)===(button.dataset.timePart==='hour'?hour:minute);
        button.setAttribute('aria-pressed',String(chosen));
      });
    };
    for(const [part,count,key] of [['hour',24,'timeHours'],['minute',60,'timeMinutes']]){
      const column=document.createElement('div');column.className='time-picker-column';
      const label=document.createElement('div');label.className='time-picker-label';label.textContent=t(key);
      const list=document.createElement('div');list.className='time-picker-values';list.setAttribute('role','group');list.setAttribute('aria-label',t(key));
      for(let n=0;n<count;n++){
        const button=document.createElement('button');button.type='button';button.className='time-picker-value';button.textContent=pad(n);button.dataset.timePart=part;button.dataset.value=n;
        button.onclick=()=>{if(part==='hour')hour=n;else minute=n;paint()};
        button.onkeydown=e=>{
          let target=n;
          if(e.key==='ArrowDown')target=(n+1)%count;
          else if(e.key==='ArrowUp')target=(n+count-1)%count;
          else if(e.key==='Home')target=0;
          else if(e.key==='End')target=count-1;
          else return;
          e.preventDefault();list.children[target].focus({preventScroll:true});list.children[target].scrollIntoView({block:'nearest'});list.children[target].click();
        };
        list.appendChild(button);
      }
      column.append(label,list);dialog.querySelector('.time-picker-columns').appendChild(column);
    }
    let done=false;
    const close=result=>{if(done)return;done=true;document.removeEventListener('keydown',keys,true);overlay.remove();resolve(result)};
    const keys=e=>{
      if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();close(null)}
      if(e.key==='Tab'){
        const buttons=[...dialog.querySelectorAll('button')],first=buttons[0],last=buttons[buttons.length-1];
        if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
        else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
      }
    };
    dialog.querySelector('.time-cancel').onclick=()=>close(null);
    dialog.querySelector('.time-apply').onclick=()=>close(pad(hour)+':'+pad(minute));
    overlay.onclick=e=>{if(e.target===overlay)close(null)};
    overlay.appendChild(dialog);document.body.appendChild(overlay);document.addEventListener('keydown',keys,true);paint();
    dialog.querySelectorAll('.time-picker-values').forEach(list=>{
      const selected=list.querySelector('[aria-pressed=true]');list.scrollTop=selected.offsetTop-list.offsetTop-(list.clientHeight-selected.offsetHeight)/2;
    });
    dialog.querySelector('[data-time-part=hour][aria-pressed=true]').focus({preventScroll:true});
  });
})();
