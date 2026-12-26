// The choice of a marker's drawing: every type by its group, with a picture of it.
import {pinGroups,pinTypes,pinStyles,pinType,pinName,pinImage,pinStyleOf} from './pin-icons.mjs';
import {ID} from './id.mjs';
export function iconPicker(before,place,{language=game.settings.get(ID,'language'),color=()=>'',styles=true}={}) {
  const ua=language==='uk',row=document.createElement('div'),picture=document.createElement('img'),fields=document.createElement('div');
  row.className='nw-icon-picker';row.dataset.noTranslate='';picture.alt='';picture.dataset.iconPreview='';
  const add=(name,title)=>{const label=document.createElement('label'),select=document.createElement('select');select.name=name;label.append(title,select);fields.append(label);return select;};
  const type=add('icon','Значок');
  for(const [group,{ru,uk}]of Object.entries(pinGroups)) {
    const list=document.createElement('optgroup');list.label=ua?uk:ru;
    for(const [id,[own]]of Object.entries(pinTypes))if(own===group)list.append(new Option(pinName(id,language),id));
    type.append(list);
  }
  type.value=pinType(place);let first=type.value;
  const style=styles?add('pinStyle',ua?'Вигляд значка':'Вид значка'):null;
  if(style) {
    style.add(new Option(ua?'Як на всій карті':'Как на всей карте',''));
    for(const [id,item]of Object.entries(pinStyles))style.add(new Option(ua?item.uk:item.ru,id));
    style.value=Object.hasOwn(pinStyles,place.pinStyle ?? '')?place.pinStyle:'';
  }
  const refresh=()=>{
    const shown=pinStyleOf({pinStyle:style?.value,asset:styles && place.asset},game.settings.get(ID,'pinStyle'));
    picture.hidden=shown==='classic';
    if(!picture.hidden)picture.src=shown==='picture'?foundry.utils.getRoute(place.asset):pinImage(type.value,shown,color());
  };
  type.onchange=refresh;if(style)style.onchange=refresh;
  row.append(picture,fields);before.before(row);refresh();
  return {refresh,
    // Until a drawing is chosen it follows the category.
    follow(category) {if(!place.icon && type.value===first)type.value=first=pinType({category});refresh();},
    // A type nobody touched is not written: it keeps following the category or the module.
    read:()=>({...(type.value===first && !place.icon?{}:{icon:type.value}),...(style?{pinStyle:style.value}:{})})};
}
