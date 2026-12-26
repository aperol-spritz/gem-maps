import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {pinGroups,pinTypes,pinStyles,pinType,pinName,pinSvg,pinStyleOf} from '../../pin-icons.mjs';
import {categories} from '../../records.mjs';
const books=['places','underground','baldurs-gate','everlund','high-forest'];
test('every bundled place has a drawing of its own kind',async()=>{
  for(const book of books)for(const place of JSON.parse(await fs.readFile(new URL('../../data/'+book+'.json',import.meta.url),'utf8')))assert.ok(Object.hasOwn(pinTypes,place.icon),place.id);
  for(const category of categories)assert.ok(pinTypes[pinType({category})],category);assert.equal(pinType({category:'landmark'}),'star');
});
test('all drawings are complete in both languages and in every drawn style',()=>{
  for(const type of Object.keys(pinTypes)) {
    assert.ok(pinGroups[pinTypes[type][0]],type);assert.ok(pinName(type,'ru') && pinName(type,'uk'),type);
    for(const style of ['both','shape','art'])assert.match(pinSvg(type,style),/^<svg [^>]+viewBox="[-\d ]+">.+<\/svg>$/s);
    assert.doesNotMatch(pinSvg(type,'both'),/undefined|NaN/,type);
  }
  assert.match(pinSvg('castle','both','#123456'),/#123456/);assert.doesNotMatch(pinSvg('castle','both','"><script>'),/script/);
});
test('an animated picture stays the default look of its place',()=>{
  assert.equal(pinStyleOf({asset:'a.gif'},'shape'),'picture');assert.equal(pinStyleOf({asset:'a.gif',pinStyle:'art'},'shape'),'art');
  assert.equal(pinStyleOf({},'shape'),'shape');assert.equal(pinStyleOf({},'constructor'),'both');assert.deepEqual(Object.keys(pinStyles).sort(),['art','both','classic','shape']);
});
