function playerDraftRow(){const id=Math.max(0,...window.playerDirectory.map(p=>Number(p.id)||0))+1;return `<tr data-new-player><td>${id}</td><td><input data-new-first placeholder="First name" aria-label="New player first name"></td><td><select data-new-gender aria-label="New player gender"><option value="">Select</option><option>F</option><option>M</option></select></td><td><input type="checkbox" checked disabled aria-label="Show in Statistics"></td><td><input data-new-full placeholder="Defaults to first name" aria-label="New player full name"></td><td><input data-new-description aria-label="New player description"></td><td><input data-new-image aria-label="New player image"></td><td class="small muted">New player</td></tr>`;}
function bindNewPlayerRow(){
 const row=document.querySelector('[data-new-player]');if(!row)return;
 const first=row.querySelector('[data-new-first]'),full=row.querySelector('[data-new-full]');let customFull=false;
 full.addEventListener('input',()=>{customFull=Boolean(full.value.trim());});
 first.addEventListener('input',()=>{if(!customFull)full.value=first.value;});
 const add=()=>{const name=first.value.trim();if(!name)return false;if(window.playerDirectory.some(p=>playerNameKey(p.firstName)===playerNameKey(name))){tell('A player with this first name already exists.');return false;}
  const id=Math.max(0,...window.playerDirectory.map(p=>Number(p.id)||0))+1,person={id,firstName:name,gender:row.querySelector('[data-new-gender]').value,showInStatistics:true,fullName:full.value.trim()||name,description:row.querySelector('[data-new-description]').value,image:row.querySelector('[data-new-image]').value};
  window.playerDirectory.push(person);if(!persistPlayerDirectory()){window.playerDirectory.pop();return false;}
  if(!state.rounds.length){state.players.push(name);state.playerIds.push(String(id));save();}
  const holder=document.createElement('tbody');holder.innerHTML=playerDirectoryRow(person);row.replaceWith(holder.firstElementChild);const next=document.querySelector('.player-directory-table tbody');next.insertAdjacentHTML('beforeend',playerDraftRow());bindExistingPlayerFields(next.lastElementChild.previousElementSibling);bindNewPlayerRow();return true;
 };
 row.addEventListener('focusout',e=>{if(e.relatedTarget&&row.contains(e.relatedTarget))return;if(first.value.trim())add();});
 row.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.tagName==='INPUT'){e.preventDefault();if(add())document.querySelector('[data-new-first]')?.focus();}});
}
