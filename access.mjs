import {tr} from './i18n.mjs';
import {ID,mapState,recordFor,patchPoint,updateMap,permission,canEditLocation,editPublicLocation} from './state.mjs';
import {showFloatingDialog} from './window.mjs';
import {iconPicker} from './pin-picker.mjs';
import {textEditor} from './rich-text.mjs';
import {locationPage} from './storage.mjs';
export {BUNDLED_MAP,mapPath,canViewMap,canMove,accessiblePlaces,visibility,movePoint} from './state.mjs';
function permissionFields(form,ownership,editing) {
  const container=form.querySelector('[data-permissions]');
  const rows=[['default','Все игроки'],...game.users.filter(user=>!user.isGM).map(user=>[user.id,user.name])];
  for(const [id,name] of rows) {
    const label=document.createElement('label');label.textContent=name;if(id!=='default')label.dataset.noTranslateText='';
    const select=document.createElement('select');select.dataset.user=id;
    if(id!=='default') select.add(new Option('Как у всех',-1));
    select.add(new Option('Нет доступа',0));select.add(new Option('Просмотр',2));
    if(editing) select.add(new Option('Владение',3));
    select.value=String(ownership?.[id] ?? (id==='default'?0:-1));
    label.append(select);container.append(label);
  }
}
function readOwnership(form) {
  const ownership={};
  for(const select of form.querySelectorAll('[data-user]')) {
    const value=Number(select.value);
    if(value!==-1) ownership[select.dataset.user]=value;
  }
  return ownership;
}
export function formDialog(title,body,save,{gmOnly=true}={}) {
  const dialog=document.createElement('dialog');dialog.className='nw-point-editor nw-settings';
  dialog.innerHTML='<form><h2></h2>'+body+'<p role="alert"></p><div class="nw-form-actions"><button type="button" data-cancel>Отмена</button><button type="submit">Сохранить</button></div></form>';
  dialog.querySelector('h2').textContent=title;
  const form=dialog.querySelector('form');
  form.querySelector('[data-cancel]').onclick=()=>dialog.close();
  form.onsubmit=async event=>{
    event.preventDefault();
    const button=form.querySelector('[type=submit]');button.disabled=true;
    try {
      if(gmOnly && !game.user.isGM) throw Error('Требуются права ведущего');
      await save(form);dialog.close();
    } catch(error) {form.querySelector('[role=alert]').textContent=error.message;button.disabled=false;}
  };
  dialog.onclose=()=>dialog.remove();
  return {dialog,form,show:()=>showFloatingDialog(dialog)};
}
const colorFields='<div class="nw-colors"><input name="color" type="color"><input name="colorHex" pattern="#[0-9a-fA-F]{6}" required aria-label="Код цвета"></div>';
export async function mapSettings(map) {
  const data=mapState(map);
  const ui=formDialog('Настройки карты',
    '<label>Цвет значков по умолчанию'+colorFields+'</label><label>Размер значков, px<input name="size" type="number" min="12" max="96" required></label><button type="button" data-backup>Резервная копия карты</button>',
    form=>updateMap(map,current=>{Object.assign(current,{color:form.elements.color.value,size:Number(form.elements.size.value)});}));
  ui.form.elements.color.value=data.color;ui.form.elements.size.value=data.size;
  bindColor(ui.form);
  ui.form.querySelector('[data-backup]').onclick=()=>import('./backup.mjs').then(module=>{ui.dialog.close();module.openBackup(map);}).catch(error=>globalThis.ui.notifications.error(tr(error.message)));
  ui.show();
}
// Who opens the map and what they find on it: everyone at once or one by one.
export function mapAccess(map,places) {
  const data=mapState(map),markers=places(),players=game.users.filter(user=>!user.isGM);
  const ui=formDialog('Доступ игроков','<fieldset data-permissions><legend>Доступ к карте</legend></fieldset><fieldset data-marker-permissions><legend>Доступ ко всем локациям</legend></fieldset><small>«Просмотр» — игрок читает карточку. «Владение» — ещё и пишет в ней свои записи. Заметки ведущего остаются закрытыми в обоих случаях. Выбор для всех игроков заменяет отдельные разрешения. Доступ к одной локации меняется в её карточке.</small>',
    form=>updateMap(map,current=>{
      current.ownership=readOwnership(form);
      const everyone=form.elements.allMarkerAccess.value,own=[...form.querySelectorAll('[data-marker-user]')].filter(select=>select.value!=='');
      if(everyone==='' && !own.length)return;
      for(const place of markers) {
        const record=current.points[place.id] ?? recordFor(place,map),ownership=everyone===''?{...record.ownership}:{default:Number(everyone)};
        for(const select of own)if(select.value==='-1')delete ownership[select.dataset.markerUser];else ownership[select.dataset.markerUser]=Number(select.value);
        current.points[place.id]={...record,ownership};
      }
    }));
  permissionFields(ui.form,data.ownership,false);
  const field=ui.form.querySelector('[data-marker-permissions]'),levels=[['Нет доступа',0],['Просмотр',2],['Владение',3]];
  for(const [id,name]of [['default','Все игроки'],...players.map(user=>[user.id,user.name])]) {
    const label=document.createElement('label'),select=document.createElement('select'),title=document.createElement('span');title.textContent=name;if(id!=='default')title.dataset.noTranslateText='';
    select.add(new Option('Не изменять',''));if(id==='default')select.name='allMarkerAccess';else {select.dataset.markerUser=id;select.add(new Option('Как у всех',-1));}
    for(const option of levels)select.add(new Option(...option));
    label.append(title,select);
    if(id!=='default') {
      const own=markers.map(place=>permission(place.record?.ownership,game.users.get(id))),note=document.createElement('small');
      note.textContent='Открыто: '+own.filter(level=>level>=2).length+' / '+markers.length;label.append(note);
    }
    field.append(label);
  }
  ui.show();
}
// The same for one location, right on its card; a choice is saved at once.
export function accessFields(place,map,state) {
  const panel=document.createElement('details'),title=document.createElement('summary'),body=document.createElement('div');panel.className='nw-access-panel';
  title.textContent=state.access==='partial'?'Открыто:':{owner:'Владеют все игроки',view:'Видят все игроки',none:'Скрыто от игроков'}[state.access];
  if(state.access==='partial'){const names=document.createElement('span');names.dataset.noTranslate='';names.textContent=' '+state.names.join(', ');title.append(names);}
  body.dataset.permissions='';panel.append(title,body);permissionFields(panel,place.record?.ownership ?? {default:0},true);
  body.onchange=()=>{
    body.querySelectorAll('select').forEach(select=>{select.disabled=true;});
    patchPoint(place,map,{ownership:readOwnership(panel)}).catch(error=>{globalThis.ui.notifications.error(tr(error.message));body.querySelectorAll('select').forEach(select=>{select.disabled=false;});});
  };
  return panel;
}
// Both languages use Foundry's own editor. The Russian text is the text of the
// journal page itself, the Ukrainian one is kept beside it.
function publicTexts(ui,data,map) {
  ui.dialog.classList.add('nw-wide-editor');
  const options={page:locationPage(map,data.id)};
  const ru=textEditor(ui.form,'publicRu','Публичный текст RU',data.ru.text,options),uk=textEditor(ui.form,'publicUk','Публічний текст UA',data.uk.text,options);
  return ()=>({ru:{text:ru()},uk:{text:uk()}});
}
export async function pointSettings(place,map) {
  if(!game.user.isGM && !canEditLocation(place))throw Error('Нет владения этой локацией');
  const data=recordFor(place,map),defaults=mapState(map);
  if(!place.keepMarker && (place.area || place.territoryOnly || place.shape?.points?.length>=3)) {
    const ui=formDialog('Территория — '+place[game.settings.get(ID,'language')].name,'<span data-editor="publicRu"></span><span data-editor="publicUk"></span><small>Граница и заливка настраиваются в окне «Территории».</small>',()=>editPublicLocation(place,map,texts()));
    const texts=publicTexts(ui,data,map);
    ui.show();return;
  }
  let upload;
  const ui=formDialog('Точка — '+place[game.settings.get(ID,'language')].name,
    '<label class="nw-check"><input name="individual" type="checkbox">Свой цвет и размер</label><small>Изменение цвета или размера автоматически включает индивидуальный вид.</small><label>Цвет'+colorFields+'</label><label>Размер, px<input name="size" type="number" min="12" max="96" required></label><label>Своё изображение вместо значка — JPG, PNG, GIF<input name="asset" type="text" placeholder="Путь к изображению"></label><div class="nw-form-actions"><button type="button" data-browse>Выбрать файл</button><label class="nw-upload">Загрузить<input name="upload" type="file" accept=".jpg,.jpeg,.png,.gif,.webp,image/jpeg,image/png,image/gif,image/webp"></label></div><span data-editor="publicRu"></span><span data-editor="publicUk"></span><fieldset data-permissions><legend>Доступ к локации</legend></fieldset>',
    async form=>{
      await upload;
      const asset=form.elements.asset.value.trim();
      if(asset && !/\.(jpe?g|png|gif|webp)(\?.*)?$/i.test(asset)) throw Error('Выберите изображение JPG, PNG, GIF или WebP');
      await editPublicLocation(place,map,{
        ...texts(),
        color:form.elements.individual.checked?form.elements.color.value:null,
        size:form.elements.individual.checked?Number(form.elements.size.value):null,asset,...picker.read()});
    },{gmOnly:false});
  const fields=ui.form.elements,texts=publicTexts(ui,data,map);
  fields.individual.checked=Boolean(data.color || data.size);
  fields.color.value=data.color || defaults.color;fields.size.value=data.size || defaults.size;
  const picker=iconPicker(fields.individual.closest('label'),{...place,icon:data.icon || place.icon,pinStyle:data.pinStyle},{color:()=>fields.individual.checked?fields.color.value:''});
  const individual=()=>{fields.individual.checked=true;picker.refresh();};fields.individual.onchange=picker.refresh;
  bindColor(ui.form,individual);fields.size.oninput=individual;
  fields.asset.value=data.asset ?? '';
  const Picker=foundry.applications.apps.FilePicker.implementation;
  ui.form.querySelector('[data-browse]').onclick=async()=>{
    const files=new Picker({type:'image',current:fields.asset.value,callback:path=>{fields.asset.value=path;}});
    await files.render({force:true});files.bringToFront();
  };
  fields.upload.onchange=()=>{
    const file=fields.upload.files[0];
    if(!file) return;
    upload=(async()=>{
      if(!/\.(jpe?g|png|gif|webp)$/i.test(file.name)) throw Error('Неподдерживаемый формат изображения');
      const folder='worlds/'+game.world.id+'/'+ID+'-icons';
      try {await Picker.createDirectory('data',folder,{notify:false});} catch(error) {
        await Picker.browse('data',folder);
      }
      const result=await Picker.upload('data',folder,file,{}, {notify:false});
      if(!result?.path) throw Error('Не удалось загрузить изображение');
      fields.asset.value=result.path;
    })();
    upload.catch(error=>{ui.form.querySelector('[role=alert]').textContent=error.message;});
  };
  ui.form.querySelector('[data-permissions]').remove();ui.show();
}

export function locationAccess(place,map) {
  if(!game.user.isGM)throw Error('Требуются права ведущего');
  const data=recordFor(place,map);
  const ui=formDialog('Доступ к локации — '+place[game.settings.get(ID,'language')].name,
    '<fieldset data-permissions><legend>Доступ к локации</legend></fieldset>',form=>patchPoint(place,map,{ownership:readOwnership(form)}));
  permissionFields(ui.form,data.ownership,true);ui.show();
}

export function cycleLocationAccess(place,map) {
  return updateMap(map,current=>{
    const record=current.points[place.id] ?? recordFor(place,map);
    const level=Number(record.ownership?.default ?? 0);
    // The quick action changes the default only; named player overrides survive.
    current.points[place.id]={...record,ownership:{...record.ownership,default:level===2?3:level===3?0:2}};
  });
}
function bindColor(form,changed=()=>{}) {
  const fields=form.elements;
  fields.colorHex.value=fields.color.value;
  const picker=()=>{fields.colorHex.value=fields.color.value;changed();};
  fields.color.oninput=picker;fields.color.onchange=picker;
  const hex=()=>{if(/^#[0-9a-f]{6}$/i.test(fields.colorHex.value)) {fields.color.value=fields.colorHex.value;changed();}};
  fields.colorHex.oninput=hex;fields.colorHex.onchange=hex;
}
