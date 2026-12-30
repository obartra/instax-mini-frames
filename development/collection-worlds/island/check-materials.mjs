import {paletteStore} from '../dist/study/materials.mjs'
import assert from 'node:assert/strict'
const original=['#bd7536','#fff0ce'],a=['#373737','#dcc5bb'],b=['#eeeeee','#bbbccc']
let value,shown
const create=()=>paletteStore('test',original,get=>shown=[get('one'),get('two')],{getItem:()=>value,setItem:(_,s)=>value=s})
let store=create(),session=store.begin('one')
session.select(a);assert.deepEqual(shown,[a,original]);session.cancel()
assert.deepEqual(shown,[original,original])
session=store.begin('one');session.select(a);session.apply()
session=store.begin(null);session.select(b);session.apply()
assert.deepEqual(shown,[a,b])
store=create();store.paint();assert.deepEqual(shown,[a,b])
session=store.begin('one');session.reset();session.apply();assert.deepEqual(shown,[b,b])
session=store.begin('one');session.undo();session.apply();assert.deepEqual(shown,[a,b])
session=store.begin(null);session.select(original);session.undo();session.apply()
assert.deepEqual(shown,[a,b])
console.log('Palette scopes, cancel, storage, inheritance, undo passed')
