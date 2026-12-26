// Standard map markers. Own drawings made for GEM Maps: no outside art or fonts.
// A marker is one of 49 types; a type belongs to a group, and the group gives the
// outline and the colour. Pictures are built on first use and kept, so there are no
// image files to load and a map creates only the types it shows.
export const pinGroups={
 mark:{ru:'Общие метки',uk:'Загальні позначки',color:'#a23468',shape:'M16 5h68a4 4 0 0 1 4 4v84L50 78 12 93V9a4 4 0 0 1 4-4z'},
 power:{ru:'Власть и крепости',uk:'Влада та фортеці',color:'#8f2f36',shape:'M10 8h80v44c0 22-18 36-40 42C28 88 10 74 10 52z'},
 settle:{ru:'Поселения и районы',uk:'Поселення та райони',color:'#a5531f',shape:'M50 4l44 34v56H6V38z'},
 trade:{ru:'Торговля и услуги',uk:'Торгівля та послуги',color:'#9a6a12',shape:'M18 8h64a10 10 0 0 1 10 10v64a10 10 0 0 1-10 10H18A10 10 0 0 1 8 82V18A10 10 0 0 1 18 8z'},
 inn:{ru:'Таверны и досуг',uk:'Таверни та дозвілля',color:'#b8492b',shape:'M5 50a45 45 0 1 0 90 0a45 45 0 1 0 -90 0z'},
 faith:{ru:'Храмы и святыни',uk:'Храми та святині',color:'#6f4a93',shape:'M10 94V46C10 24 28 12 50 3c22 9 40 21 40 43v48z'},
 lore:{ru:'Знания и магия',uk:'Знання та магія',color:'#2c5f96',shape:'M50 3l41 23.5v47L50 97 9 73.5v-47z'},
 road:{ru:'Дороги и мосты',uk:'Дороги та мости',color:'#6b5440',shape:'M50 1l49 49-49 49L1 50z'},
 nature:{ru:'Природа и вода',uk:'Природа та вода',color:'#2f7048',shape:'M50 2c30 0 45 18 45 45S78 97 50 97 5 74 5 47 20 2 50 2z'},
 ruin:{ru:'Руины и подземелья',uk:'Руїни та підземелля',color:'#4d5560',shape:'M26 5h48l21 21v48L74 95H26L5 74V26z'},
 danger:{ru:'Опасность',uk:'Небезпека',color:'#3a2230',shape:'M50 3l48 86a6 6 0 0 1-5 7H7a6 6 0 0 1-5-7z'}
};
// id:[group, ru, uk, scale, x, y, drawing, own colour]. Drawing: 64x64 grid, parts split by "|", the letter is the
// paint (h is a cut-out), "~n" a line n units wide. Scale and x, y place the drawing inside the group's outline.
export const pinTypes={
 star:['mark','Звёздочка, любая метка','Зірочка, будь-яка позначка',1.176,12.35,6.12,'a M32 6L39.1 23.3L57.7 24.7L43.4 36.7L47.9 54.8L32 45L16.1 54.8L20.6 36.7L6.3 24.7L24.9 23.3z'],
 alert:['mark','Восклицательный знак','Знак оклику',1.084,15.31,7.58,'r M24 5h16l-3.5 35h-9z|r M25.5 52a6.5 6.5 0 1 0 13 0a6.5 6.5 0 1 0 -13 0z'],
 question:['mark','Вопросительный знак','Знак питання',0.991,18.27,10.52,'b~9.5 M19 21c0-18 26-18 26 0 0 11-13 10-13 20|b M26 55a6 6 0 1 0 12 0a6 6 0 1 0 -12 0z'],
 castle:['power','Замок, крепость','Замок, фортеця',1.208,9.82,6.54,'o~2.5 M18.5 22V8M45.5 22V8|r M19 8l11 4-11 4zM46 8l11 4-11 4z|w M10 55V22h6v5h5v-5h6v12h10V22h6v5h5v-5h6v33z|h M26 55V46a6 6 0 0 1 12 0v9z'],
 hall:['power','Ратуша, власть','Ратуша, влада',1.234,10.51,3.89,'r M7 26L32 9l25 17z|h M29 20a3 3 0 1 0 6 0a3 3 0 1 0 -6 0z|w M11 28h42v5H11z|w M14 35h6v13h-6zM24.5 35h6v13h-6zM34 35h6v13h-6zM44 35h6v13h-6z|w M9 50h46v6H9z'],
 gate:['power','Ворота','Брама',1.24,10.32,-1.26,'w M7 56V16h6v5h5v-5h6v10h16V16h6v5h5v-5h6v40z|h M19 56V44a13 13 0 0 1 26 0v12z|m~2.5 M26 35v21M32 32v24M38 35v21M20 46h24'],
 tower:['power','Башня','Вежа',1.149,13.25,8.68,'w M21 26h22l3 30H18z|r M32 5L48 26H16z|h M29 32h6v9h-6z|h M27 56v-6a5 5 0 0 1 10 0v6z'],
 manor:['power','Поместье, особняк','Маєток, особняк',1.148,13.26,6.11,'w M42 10h7v12h-7z|r M5 31L17 15h30l12 16z|w M9 32h46v24H9z|h M27 56V42h10v14z|h M14 38h8v8h-8zM42 38h8v8h-8z'],
 city:['settle','Город','Місто',1.143,13.43,25.86,'w M25 20h14v36H25z|r M32 5l10 16H22z|w M7 37h17v19H7zM40 35h17v21H40z|r M4 38l11.5-12L27 38zM37 36l11.5-12L60 36z|h M29 27h6v8h-6zM12 44h7v12h-7zM45 42h7v7h-7z'],
 village:['settle','Деревня','Село',1.085,14.75,22.49,'w M7 37h21v20H7z|r M3 39l14.5-15L32 39z|h M14 46h7v11h-7z|w M31 31h26v26H31z|r M26 34l18-20 18 20z|h M39 42h10v15H39z'],
 home:['settle','Дом, база','Дім, база',1.185,12.07,21.89,'w M43 11h7v16h-7z|w M13 31h38v26H13z|r M5 34L32 9l27 25z|h M26 57V41h12v16z'],
 camp:['settle','Лагерь, стоянка','Табір, стоянка',1.137,13.61,27.45,'o~3.5 M32 14l-5-8M32 14l5-8|r M32 12L58 55H6z|h M32 28L43 55H21z'],
 district:['settle','Район, область','Район, область',1.115,12.08,25.31,'o M12 6h6v52h-6z|r M19 9h37l-10 12 10 12H19z'],
 shop:['trade','Лавка','Крамниця',1.308,8.15,6.85,'w M12 28h40v28H12z|r M12 10h40l6 16v2a6.5 6 0 0 1-13 0 6.5 6 0 0 1-13 0 6.5 6 0 0 1-13 0 6.5 6 0 0 1-13 0v-2z|h M17 38h14v10H17zM37 56V38h10v18z'],
 market:['trade','Рынок, торговля','Ринок, торгівля',1.214,11.14,11.14,'m~4 M32 12v42M14 17h36|m~2 M14 17L6 37M14 17l9 20M50 17l-9 20M50 17l8 20|a M4 37h21a10.5 9 0 0 1-21 0zM39 37h21a10.5 9 0 0 1-21 0z|a M27 12a5 5 0 1 0 10 0a5 5 0 1 0 -10 0z|m M20 52h24v5H20z'],
 smith:['trade','Кузница, оружие','Кузня, зброя',1.333,8,0.67,'m M18 17h39v7c-11 1-16 6-16 12 0 4 2 6 6 7v4H23v-4c4-1 6-3 6-7 0-2-1-4-2-5C16 30 8 26 6 19h12z|o M16 48h38v9H16z'],
 arms:['trade','Наёмники, школа боя','Найманці, школа бою',1.32,7.76,6.44,'w M10 8c8 4 15 4 22 0 7 4 14 4 22 0v20c0 15-9 24-22 30C19 52 10 43 10 28z|h~4.5 M20 18l22 26M44 18L22 44|h~4 M35 45l9-8M29 45l-9-8'],
 gem:['trade','Ювелир','Ювелір',1.259,9.7,6.87,'b M18 12h28l13 15-27 30L5 27z|h~2.4 M6 27h52M18 12l6 15 8 29M46 12l-6 15-8 29M24 27l8-14 8 14'],
 bank:['trade','Банк, казна','Банк, скарбниця',1.308,6.85,0.96,'a M8 44h27v10H8zM10 32h27v10H10zM7 20h27v10H7z|a M31 41a14 14 0 1 0 28 0a14 14 0 1 0 -28 0z|h~3 M38 41a7 7 0 1 0 14 0a7 7 0 1 0 -14 0z'],
 post:['trade','Газета, почта','Газета, пошта',1.308,8.15,7.5,'w M6 14h52v37H6z|h~3.5 M8 17l24 19 24-19M9 49l16-17M55 49L39 32'],
 stable:['trade','Конюшня','Стайня',1.294,8.59,7.29,'m~11 M20 53C7 36 11 13 32 13S57 36 44 53|h M11.8 28a2.2 2.2 0 1 0 4.4 0a2.2 2.2 0 1 0 -4.4 0zM47.8 28a2.2 2.2 0 1 0 4.4 0a2.2 2.2 0 1 0 -4.4 0zM12.8 40a2.2 2.2 0 1 0 4.4 0a2.2 2.2 0 1 0 -4.4 0zM46.8 40a2.2 2.2 0 1 0 4.4 0a2.2 2.2 0 1 0 -4.4 0zM20.8 16a2.2 2.2 0 1 0 4.4 0a2.2 2.2 0 1 0 -4.4 0zM38.8 16a2.2 2.2 0 1 0 4.4 0a2.2 2.2 0 1 0 -4.4 0z'],
 healer:['trade','Лекарь, аптека','Лікар, аптека',1.307,8.18,9.81,'o~7 M35 28L47 9|w M10 27h44c0 13-6 19-13 22v7H23v-7C16 46 10 40 10 27z|h M29 32h6v4h4v6h-4v4h-6v-4h-4v-6h4z'],
 bath:['trade','Баня, купальня','Лазня, купальня',1.32,7.76,6.44,'w M7 34h50c0 10-5 16-11 18v6h-6v-5H24v5h-6v-6C12 50 7 44 7 34z|m~4 M20 27c-5-6 5-9 0-17M32 27c-5-6 5-9 0-17M44 27c-5-6 5-9 0-17'],
 harbour:['trade','Порт, пристань','Порт, пристань',1.214,11.14,12.05,'m~4 M26.5 12a5.5 5.5 0 1 0 11 0a5.5 5.5 0 1 0 -11 0z|m~5.5 M32 18v37M20 27h24|m~5.5 M10 38c2 11 11 17 22 17s20-6 22-17|m M4 44l5-13 10 9zM60 44l-5-13-10 9z'],
 tavern:['inn','Таверна, гостиница','Таверна, готель',1.243,8.99,9.92,'o~5 M43 30h5a6 6 0 0 1 6 6v7a6 6 0 0 1-6 6h-5|o M14 22h29v32a4 4 0 0 1-4 4H18a4 4 0 0 1-4-4z|h~3 M21 33v17M28.5 33v17M36 33v17|w M13 26a7 7 0 0 1 3-13 9 9 0 0 1 15-4 8 8 0 0 1 13 6 5.5 5.5 0 0 1 0 11z'],
 theatre:['inn','Театр, развлечения','Театр, розваги',1.362,6.43,3.02,'a M10 11c13 5 31 5 44 0v20c0 15-11 23-22 27C21 54 10 46 10 31z|h M16 24c4-5 9-4 12 1-5 3-9 3-12-1zM48 24c-4-5-9-4-12 1 5 3 9 3 12-1z|h M20 37c8 4 16 4 24 0-2 8-7 12-12 12s-10-4-12-12z'],
 temple:['faith','Храм','Храм',1.164,12.76,21.67,'w M14 38h7v13h-7zM28.5 38h7v13h-7zM43 38h7v13h-7z|a~3.5 M32 4v11M27 8h10|r M14 31a18 17 0 0 1 36 0z|w M10 31h44v6H10z|w M8 51h48v6H8z'],
 shrine:['faith','Святилище, алтарь','Святиня, вівтар',1.231,10.62,17.85,'a M32 5c8 9 12 13 12 19a12 12 0 0 1-24 0c0-6 4-10 12-19z|h M32 19c3 4 5 6 5 9a5 5 0 0 1-10 0c0-3 2-5 5-9z|w M12 38h40v7H12z|w M20 46h24v6H20zM14 52h36v5H14z'],
 grove:['faith','Священное дерево, роща','Священне дерево, гай',1.231,10.62,17.85,'o M28 36h8l1 11 7 10H20l7-10z|g M32 5c8 0 13 5 13 11 6 1 10 6 10 11 0 7-6 12-13 12H22C15 39 9 34 9 27c0-6 4-10 10-11C19 10 24 5 32 5z'],
 book:['lore','Библиотека, академия','Бібліотека, академія',1.227,10.73,9.5,'w M32 17C26 11 16 10 6 12v38c10-2 20-1 26 5 6-6 16-7 26-5V12c-10-2-20-1-26 5z|h~3 M32 18v34|h~2.5 M12 22c5-.6 9 0 14 2M12 31c5-.6 9 0 14 2M12 40c5-.6 9 0 14 2M52 22c-5-.6-9 0-14 2M52 31c-5-.6-9 0-14 2M52 40c-5-.6-9 0-14 2'],
 magic:['lore','Магия','Магія',1.038,16.77,17.81,'b M37 5c0 12 7 25 11 38H15C19 30 25 13 37 5z|b M4 49c0-6 12-9 28-9s28 3 28 9-12 8-28 8S4 55 4 49z|a M32 18l2.6 6 6.4.5-5 4 1.6 6.5-5.6-3.5-5.6 3.5 1.6-6.5-5-4 6.4-.5z'],
 note:['lore','Заметка, подсказка','Нотатка, підказка',1.08,15.44,15.44,'w M14 10h36v44H14z|w M8 7h48v9H8zM8 48h48v9H8z|h~3 M21 24h22M21 32h22M21 40h13'],
 bridge:['road','Мост','Міст',1.045,16.55,8.97,'b~4.5 M17 55c5-4 10-4 15 0s10 4 15 0|w M4 27C20 15 44 15 60 27v27H49a17 16 0 0 0-34 0H4z|h~2.5 M5 34C20 23 44 23 59 34'],
 road:['road','Дорога, улица','Дорога, вулиця',1.095,14.97,14.97,'o M29 6h6v52h-6z|a M12 11h33l9 7-9 7H12z|a M52 29H19l-9 7 9 7h33z'],
 monument:['road','Памятник, площадь','Пам’ятник, площа',1.101,14.78,15.06,'w M26 15l6-10 6 10 3 31H23z|w M17 46h30v6H17zM11 52h42v6H11z'],
 water:['nature','Река, озеро','Річка, озеро',1.158,12.95,10.79,'b~6.5 M7 19c8-8 17-8 25 0s17 8 25 0M7 33c8-8 17-8 25 0s17 8 25 0M7 47c8-8 17-8 25 0s17 8 25 0','#1f6a80'],
 falls:['nature','Водопад, пороги','Водоспад, пороги',1.174,12.42,8.78,'b~5 M16 20v22M26.5 20v26M37.5 20v26M48 20v22|m M4 7h56v11l-6 4-7-4H17l-7 4-6-4z|b~5.5 M7 54c8-6 17-6 25 0s17 6 25 0','#1f6a80'],
 mountain:['nature','Горы, перевал','Гори, перевал',1.1,14.8,12.7,'m M27 55L45 21l17 34z|m M2 55L24 11l22 44z|w M24 11l-9 18 5-2 4 6 4-6 5 2z'],
 forest:['nature','Лес','Ліс',1.196,11.72,11.62,'o M28 48h8v10h-8z|g M32 4l13 17h-6l11 14h-7l11 15H10l11-15h-7l11-14h-6z'],
 swamp:['nature','Болото','Болото',1.123,14.35,11.95,'g~3.5 M20 53V22M33 53V16M46 53V27M33 50c1-9 4-13 8-15M20 50c-1-7-4-11-8-13|o~9 M20 16v10M33 9v12M46 21v9|b~5.5 M6 55c9-5 17-5 26 0s17 5 26 0'],
 ruin:['ruin','Руины','Руїни',1.308,8.15,7.5,'w M9 50V9h37l-5 7 4 6c-12 0-19 7-19 17v11z|w M42 50V37l5-4 2 5 6-4v16z|h~2.2 M9 21h16M9 34h15M17 9v12|w M6 50h52v7H6z'],
 cave:['ruin','Пещера, логово','Печера, лігво',1.172,12.48,12.48,'m M3 56C5 34 16 10 32 8c16 2 27 26 29 48z|h M17 56c0-17 6-28 15-28s15 11 15 28z|m M26 28h5l-2 10zM34 28h5l-3 7z'],
 dungeon:['ruin','Подземелье, подвал','Підземелля, підвал',1.333,7.33,8,'w M8 56V28a24 22 0 0 1 48 0v28z|h M16 56V30a16 15 0 0 1 32 0v26z|w M16 50h32v7H16zM25 42h23v7H25zM34 34h14v7H34z'],
 prison:['ruin','Тюрьма','В’язниця',1.36,6.48,6.48,'w M10 7h44v50H10z|h M16 13h32v38H16z|m~4 M24 13v38M32 13v38M40 13v38'],
 sewer:['ruin','Коллектор, стоки','Колектор, стоки',1.333,7.33,7.33,'h M8 32a24 24 0 1 0 48 0a24 24 0 1 0 -48 0z|m~4.5 M21 14v36M32 10v44M43 14v36|m~5 M9 32a23 23 0 1 0 46 0a23 23 0 1 0 -46 0z'],
 tomb:['ruin','Кладбище, гробница','Кладовище, гробниця',1.308,8.15,7.5,'w M14 54V25a18 18 0 0 1 36 0v29z|h M29 16h6v8h8v6h-8v15h-6V30h-8v-6h8z|g M6 52h52v6H6z'],
 danger:['danger','Опасное место','Небезпечне місце',0.962,19.23,36.23,'w M32 6c14 0 24 9 24 22 0 8-4 14-11 17v12H19V45C12 42 8 36 8 28 8 15 18 6 32 6z|h M16 29a6 6 0 1 0 12 0a6 6 0 1 0 -12 0zM36 29a6 6 0 1 0 12 0a6 6 0 1 0 -12 0zM32 36l4 7h-8z|h~2.5 M26 49v8M32 49v8M38 49v8'],
 battle:['danger','Засада, битва','Засідка, битва',0.971,18.93,37.15,'m~5.5 M10 8l34 36M54 8L20 44|o~5 M44 44l9 10M20 44l-9 10|a~5 M36 51l15-14M28 51L13 37'],
 beast:['danger','Чудовище','Чудовисько',1.019,17.4,34.65,'o M32 30c9 0 17 9 17 17 0 6-5 9-10 9-3 0-4-1-7-1s-4 1-7 1c-5 0-10-3-10-9 0-8 8-17 17-17z|o M5.5 29a5.5 7.5 0 1 0 11 0a5.5 7.5 0 1 0 -11 0zM18 16a6 8.5 0 1 0 12 0a6 8.5 0 1 0 -12 0zM34 16a6 8.5 0 1 0 12 0a6 8.5 0 1 0 -12 0zM47.5 29a5.5 7.5 0 1 0 11 0a5.5 7.5 0 1 0 -11 0z']
};
const byCategory={landmark:'star',temple:'temple',water:'water',inn:'tavern',district:'district',shop:'shop',service:'hall',settlement:'village',ruin:'ruin',nature:'forest'};
/** The type of a place: its own `icon`, or the general one of its category. */
export const pinType=place=>Object.hasOwn(pinTypes,place.icon ?? '')?place.icon:byCategory[place.category] ?? 'star';
export const pinName=(type,language='ru')=>pinTypes[type][language==='uk'?2:1];
// The size of a marker is multiplied by `scale`: without a backing a drawing needs more room.
export const pinStyles={
 shape:{ru:'Щиты, арки, ромбы',uk:'Щити, арки, ромби',scale:1.15},
 art:{ru:'Рисунки без фона',uk:'Малюнки без тла',scale:1.3},
 both:{ru:'Цветной рисунок на щите',uk:'Кольоровий малюнок на щиті',scale:1.2},
 // The former look, a Font Awesome sign on a round field: drawn by the atlas itself, not here.
 classic:{ru:'Прежние круглые',uk:'Попередні круглі',scale:1}
};
export const DEFAULT_STYLE='both';
/** How a place is shown: its own style first, then its animated picture, then the style of the map. */
export function pinStyleOf(place,mapStyle){
 if(Object.hasOwn(pinStyles,place.pinStyle ?? ''))return place.pinStyle;
 return place.asset?'picture':Object.hasOwn(pinStyles,mapStyle ?? '')?mapStyle:DEFAULT_STYLE;
}
/** Dresses a marker in one of the drawn styles; returns the factor for its size. */
export function drawPin(pin,place,style,color=''){
 pin.classList.add('nw-drawn');
 pin.style.backgroundImage=`url("${pinImage(pinType(place),style,color)}")`;
 return pinStyles[style].scale;
}
const LIGHT='#fff6df',DARK='#25160d',GOLD='#ecc66a',PAPER='#f8ebcb',ROUND='stroke-linejoin="round" stroke-linecap="round"';
const paint={w:'#efe0c0',r:'#b5452c',h:'#3a2418',a:'#e0a52e',g:'#4f8a45',b:'#3f82b8',m:'#a9b3bb',o:'#95602f'};
const partsOf=drawing=>drawing.split('|').map(part=>{const space=part.indexOf(' '),[role,line]=part.slice(0,space).split('~');return {role,line:Number(line ?? 0),d:part.slice(space+1)};});
const stroke=(d,color,width)=>`<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}"/>`;
// One colour on the field of the marker.
const flat=(parts,field)=>parts.map(({role,line,d})=>{
 const cut=role==='h',ink=cut?field:LIGHT;
 if(line)return (cut?'':stroke(d,field,line+3.5))+stroke(d,ink,line);
 return `<path d="${d}" fill="${ink}"${cut?'':` stroke="${field}" stroke-width="2.4" paint-order="stroke"`}/>`;
}).join('');
// Full colour with a dark contour; `edge` is the light rim that lifts it off the map.
const painted=(parts,edge)=>(edge?parts.map(({line,d})=>`<path d="${d}" fill="${line?'none':LIGHT}" stroke="${LIGHT}" stroke-width="${line+edge}"/>`).join(''):'')+parts.map(({role,line,d})=>{
 if(line)return (role==='h'?'':stroke(d,DARK,line+4.5))+stroke(d,role==='h'?DARK:paint[role],line);
 return `<path d="${d}" fill="${paint[role]}"${role==='h'?'':` stroke="${DARK}" stroke-width="2.8"`}/>`;
}).join('');
/** SVG text of a marker. `color` replaces the colour of the group; drawings without a backing ignore it. */
export function pinSvg(type,style='shape',color=''){
 const [group,,,scale,x,y,drawing,own]=pinTypes[type],{shape}=pinGroups[group],parts=partsOf(drawing);
 const wrap=(box,inside)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}"><g ${ROUND}>${inside}</g></svg>`;
 if(style==='art')return wrap('-5 -5 74 74',painted(parts,9));
 const fill=/^#[0-9a-f]{6}$/i.test(color)?color:own ?? pinGroups[group].color,place=`transform="translate(${x} ${y}) scale(${scale})"`;
 const back=`<path d="${shape}" fill="${DARK}" stroke="${DARK}" stroke-width="7"/>`;
 if(style==='both')return wrap('-4 -4 108 108',`${back}<path d="${shape}" fill="${fill}" stroke="${fill}" stroke-width="4"/><path d="${shape}" fill="${PAPER}" transform="translate(5.5 5.5) scale(.89)"/><g ${place}>${painted(parts)}</g>`);
 return wrap('-4 -4 108 108',`${back}<path d="${shape}" fill="${fill}" stroke="${GOLD}" stroke-width="4"/><g ${place}>${flat(parts,fill)}</g>`);
}
const made=new Map();
/** The same picture as an address for `img.src` or `background-image`. */
export function pinImage(type,style='shape',color=''){
 const key=type+' '+style+color;
 if(!made.has(key))made.set(key,'data:image/svg+xml,'+encodeURIComponent(pinSvg(type,style,color)));
 return made.get(key);
}
