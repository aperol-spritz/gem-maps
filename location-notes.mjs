// What grows on a card during the game: pieces of the GM's notes opened to the
// players, and the notes players write themselves. The GM's own notes stay on
// their closed page, whoever owns the location.
import {revealedFor,samePiece,isBlank} from './records.mjs';
import {revealPiece,saveNote,canWrite} from './state.mjs';
import {showText,textEditor} from './rich-text.mjs';
import {formDialog} from './access.mjs';
import {tr,confirmUI} from './i18n.mjs';
const fail=error=>ui.notifications.error(tr(error.message));
function iconButton(icon,title,action) {
  const button=document.createElement('button');button.type='button';button.innerHTML='<i class="fas fa-'+icon+'" aria-hidden="true"></i>';
  button.title=title;button.setAttribute('aria-label',title);button.onclick=event=>{event.preventDefault();event.stopPropagation();action(button);};
  return button;
}
const parts=html=>[...new DOMParser().parseFromString(html ?? '','text/html').body.children];
// A bare heading, or a list of nothing but links, is not worth opening.
const heading=node=>/^H\d$/.test(node.tagName) || node.children.length===1 && node.firstElementChild.tagName==='STRONG' && node.textContent.trim()===node.firstElementChild.textContent.trim();
const links=node=>node.tagName==='UL' && [...node.children].every(item=>item.querySelector('a') || !item.textContent.includes('.'));
// Every paragraph of the GM's notes gets an eye: players learn a place piece by piece.
export function shareTools(body,place,map,language) {
  const {notes,notesUk,revealed=[]}=place.record ?? {};
  if(!game.user.isGM || !notes || !body.isConnected)return;
  const ru=parts(notes),uk=parts(notesUk),shown=[...body.children],source=language==='uk' && notesUk?uk:ru;
  if(shown.length!==source.length)return;
  shown.forEach((node,index)=>{
    if(heading(node) || links(node) || !node.textContent.trim() || node.querySelector('[data-reveal]'))return;
    const piece={ru:source===ru || uk.length===ru.length?ru[index].outerHTML:'',uk:uk.length===ru.length || source===uk?uk[index].outerHTML:''},open=revealed.some(known=>samePiece(known,piece));
    const button=iconButton(open?'eye':'eye-slash',open?'Скрыть этот абзац от игроков':'Показать этот абзац игрокам',button=>{button.disabled=true;revealPiece(place,map,piece,!open).catch(error=>{button.disabled=false;fail(error);});});
    button.dataset.reveal=open?'open':'closed';node.classList.add('nw-piece');node.prepend(button);
  });
}
// The opened pieces, as everybody who reads the location sees them.
export function showShared(container,place,language,map) {
  const pieces=place.record?.revealed ?? [];
  revealedFor(place,language).forEach((html,index)=>{
    const row=document.createElement('div'),body=document.createElement('div');row.className='nw-shared-piece';row.dataset.sharedPiece=index;
    if(game.user.isGM && map)row.append(iconButton('xmark','Скрыть этот абзац от игроков',button=>{button.disabled=true;revealPiece(place,map,pieces[index],false).catch(fail);}));
    showText(body,html,undefined,place.id+'/shared/'+index+language);row.append(body);container.append(row);
  });
}
export function writeNote(place,map,user=game.user.id) {
  const dialog=formDialog(user===game.user.id?'Моя запись':'Запись игрока','<span data-editor="written"></span><small>Запись видна всем, кому открыта эта локация.</small>',()=>{const html=read();return saveNote(place,map,isBlank(html)?'':html,user);},{gmOnly:false});
  dialog.dialog.classList.add('nw-wide-editor');
  const read=textEditor(dialog.form,'written','Текст',place.record?.written?.[user] ?? '');dialog.show();
}
export function writtenNotes(container,place,map,language,before=null) {
  const written=Object.entries(place.record?.written ?? {}),own=canWrite(place,map) && !game.user.isGM;
  if(!written.length && !own)return;
  const section=document.createElement('section'),title=document.createElement('h4');section.className='nw-written';title.className='nw-part-title';
  title.innerHTML='<i class="fas fa-feather" aria-hidden="true"></i> <span>Записи игроков</span>';section.append(title);
  for(const [user,html]of written) {
    const entry=document.createElement('div'),head=document.createElement('div'),name=document.createElement('strong'),body=document.createElement('div');
    entry.className='nw-written-entry';entry.dataset.writtenBy=user;name.dataset.noTranslateText='';name.textContent=game.users.get(user)?.name ?? '—';head.append(name);
    if(game.user.isGM || own && user===game.user.id)head.append(iconButton('pen','Изменить запись',()=>writeNote(place,map,user)),iconButton('trash','Удалить запись',async()=>{
      if(await confirmUI({window:{title:'Удалить запись'},content:'<p>Удалить эту запись?</p>'}))await saveNote(place,map,'',user).catch(fail);
    }));
    showText(body,html,undefined,place.id+'/written/'+user);entry.append(head,body);section.append(entry);
  }
  if(own && !written.some(([user])=>user===game.user.id)){const add=document.createElement('button');add.type='button';add.dataset.writeNote='';add.textContent='+ Добавить запись';add.onclick=()=>writeNote(place,map);section.append(add);}
  container.insertBefore(section,before);
}
