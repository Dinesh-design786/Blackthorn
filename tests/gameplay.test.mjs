import assert from 'node:assert/strict';
import fs from 'node:fs';
import {pathToFileURL} from 'node:url';
import {score,recordClear,readProgress} from '../dist/progression.js';
const nodes=new Map(),ctx=new Proxy({},{get:()=>()=>({addColorStop(){}})});
function node(){return {style:{},dataset:{},classList:{add(){},remove(){},toggle(){},contains(){return false}},setAttribute(){},addEventListener(){},focus(){},querySelector(){return node()},querySelectorAll(){return[]},getContext(){return ctx},textContent:'',innerHTML:''};}
globalThis.document={getElementById(id){if(!nodes.has(id))nodes.set(id,node());return nodes.get(id)},createElement:node,body:node(),querySelectorAll:()=>[],addEventListener(){},hidden:false};
globalThis.window={devicePixelRatio:1,addEventListener(){}};globalThis.localStorage={getItem:()=>null,setItem(){}};globalThis.matchMedia=()=>({matches:true});globalThis.setTimeout=()=>0;globalThis.clearTimeout=()=>{};globalThis.requestAnimationFrame=()=>{};globalThis.innerWidth=1280;globalThis.innerHeight=800;
let src=fs.readFileSync(new URL('../dist/game.js',import.meta.url),'utf8').replaceAll(/from '(\.\/[^']+)'/g,(_,p)=>`from '${new URL('../dist/'+p.slice(2),import.meta.url)}'`).replace('updateContinue();loadSurfaces().then(init);','');
src+='\nscene=new THREE.Scene();camera=new THREE.PerspectiveCamera();export {state,beginChapter,inspect,attempt,finishChapter,finishGame,caught,revive,flare,updateDemons,player,demons};';
const game=await import('data:text/javascript;base64,'+Buffer.from(src).toString('base64'));
const {state,beginChapter,inspect,attempt,caught,revive,flare}=game;
beginChapter(1);assert.equal(state.chapter,0);
beginChapter(0);assert.equal(game.demons.length,2);inspect(0);assert.equal(score(state),300);
state.mode='playing';flare();assert.equal(state.flares,2);state.time=20;caught();assert.equal(state.dead,true);assert.equal(state.sanity,0);assert.equal(state.deaths,1);assert.equal(score(state),50);
beginChapter(0,true);assert.equal(state.dead,true);assert.equal(state.mode,'modal');revive();assert.equal(state.revives,2);assert.equal(state.dead,false);assert.deepEqual(state.found,[0]);
const {CHAPTERS}=await import('../dist/story.js');
for(let i=0;i<5;i++){beginChapter(i);for(let c=0;c<3;c++)inspect(c);state.chapterTime=80;let p=CHAPTERS[i].puzzle;let answer=i===0?['Pine','Moon','Crow']:i===1?['Amber','Blue','White']:i===2?'0417':i===3?'The unlit lantern':p.options[0];attempt(answer);if(i<4)assert.equal(state.unlocked,i+1);assert.equal(state.best[i],2840);}
const before=[...state.best];game.finishGame('loop');assert.deepEqual(state.best,before);assert.equal(state.endings.length,2);
assert.equal(readProgress({version:2,best:[2840,0,0,0,0],chapter:4}).chapter,1);
console.log('PASS: locked levels, 5 scenes and clears, scoring, fatal contact, saved death, revive, flare, endings, anti-farming, corrupt-save bounds.');
