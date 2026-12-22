// Exercise the real journal UI with a small DOM adapter. Browser layout and
// native details keyboard behavior are reviewed separately in the live page.
import assert from 'node:assert/strict';
import {createProgressUI} from '../dist/progress-ui.mjs';
import {createExplorationProgress} from '../dist/exploration-progress.mjs';
import {explorationCatalog,explorationRegions} from '../dist/exploration-catalog.mjs';
import {hayvenhurstRevealId,hayvenhurstHouseIds} from '../dist/hayvenhurst-reveal.mjs';
import {vehicleUnlockSteps} from '../dist/vehicle-unlocks.mjs';
import {vehicleUnlockData} from '../dist/vehicle-unlock-data.mjs';
import {vehicleLocationHint} from '../dist/vehicle-location-data.mjs';

class Element{
 constructor(doc,tag){
  this.ownerDocument=doc;this.tagName=tag.toUpperCase();this.children=[];this.parentNode=null;
  this.className='';this.attributes=new Map();this.listeners=new Map();this.style={setProperty(name,value){this[name]=String(value)}};this.hidden=false;this.open=false;
  this.id='';this._text='';
  this.classList={contains:name=>this.className.split(/\s+/).includes(name)};
 }
 get textContent(){return this._text+this.children.map(child=>child.textContent).join('')}
 set textContent(value){this.ownerDocument.writes++;this._text=String(value);for(const child of this.children)child.parentNode=null;this.children=[]}
 append(...nodes){for(const node of nodes){if(node.parentNode)node.parentNode.children.splice(node.parentNode.children.indexOf(node),1);node.parentNode=this;this.children.push(node)}}
 before(node){const parent=this.parentNode;assert(parent);if(node.parentNode)node.parentNode.children.splice(node.parentNode.children.indexOf(node),1);node.parentNode=parent;parent.children.splice(parent.children.indexOf(this),0,node)}
 replaceChildren(...nodes){this._text='';for(const child of this.children)child.parentNode=null;this.children=[];this.append(...nodes)}
 setAttribute(name,value){this.ownerDocument.writes++;this.attributes.set(name,String(value));if(name==='id')this.id=String(value);if(name==='class')this.className=String(value)}
 getAttribute(name){return name==='id'?this.id||null:name==='class'?this.className||null:this.attributes.get(name)??null}
 removeAttribute(name){this.attributes.delete(name)}
 addEventListener(name,fn){this.listeners.set(name,fn)}
 closest(selector){for(let node=this;node;node=node.parentNode)if(matches(node,selector))return node;return null}
 querySelector(selector){return descendants(this).find(node=>matches(node,selector))||null}
 getAnimations(){return []}
 focus(){this.ownerDocument.activeElement=this}
}
function descendants(node){return node.children.flatMap(child=>[child,...descendants(child)])}
function matches(node,selector){
 if(selector.includes(' '))return false;
 if(selector.startsWith('#'))return node.id===selector.slice(1);
 if(selector.startsWith('.'))return node.classList.contains(selector.slice(1));
 return node.tagName===selector.toUpperCase();
}
const doc={hidden:false,created:0,writes:0,activeElement:null,
 createElement(tag){this.created++;return new Element(this,tag)},
 createTextNode(text){const node=this.createElement('#text');node.textContent=text;return node},
 addEventListener(){}
};
const root=doc.createElement('main');root.id='galleria-window';
const footer=doc.createElement('footer'),button=doc.createElement('button');button.id='progress-meter';footer.append(button);
const panel=doc.createElement('dialog');panel.id='panel';panel.open=true;
const content=doc.createElement('section');content.id='progress-content';panel.append(content);root.append(footer,panel);
const priorObserver=globalThis.MutationObserver;
globalThis.MutationObserver=class{observe(){}};
// Public activity instructions may name their subject. Distinct sentinels in
// hidden categories detect any accidental rendering of their catalog labels.
const uiCatalog={...explorationCatalog,...Object.fromEntries(['props','eggs','cars','specials'].map(category=>
 [category,explorationCatalog[category].map(entry=>({...entry,label:'Hidden objective '+category+':'+entry.id}))]))};
let replays=0;
const ui=createProgressUI({button,content,catalog:uiCatalog,regions:explorationRegions,onRestartRewards(){
 replays++;progress.restartVehicleRewards();ui.render(progress.snapshot());return '';
}});
globalThis.MutationObserver=priorObserver;
const all=()=>descendants(content),withClass=name=>all().filter(node=>node.classList.contains(name));
const one=name=>{const nodes=withClass(name);assert.equal(nodes.length,1,name+' must be unique');return nodes[0]};
const details=withClass('progress-group').filter(node=>node.getAttribute('data-category')),objectives=withClass('progress-objective');
const vehicleClues=one('progress-vehicle-clues'),clueList=one('progress-vehicle-clue-list');
const rewardIds=vehicleUnlockSteps.map(step=>step.id),clueEntries=()=>withClass('progress-vehicle-clue');
const card=id=>withClass('progress-focus-card').find(node=>node.getAttribute('data-category')===id);
const group=(category,id)=>details.find(node=>node.getAttribute('data-category')===category&&node.getAttribute('data-section')===id);
const objective=(category,id)=>objectives.find(node=>node.getAttribute('data-category')===category&&node.getAttribute('data-goal')===id);
const status=node=>node.querySelector('.progress-objective-status').textContent;
const store=new Map(),storage={getItem:key=>store.get(key)??null,setItem:(key,value)=>store.set(key,value)};
const progress=createExplorationProgress({catalog:explorationCatalog,storage});
ui.render(progress.snapshot());

assert.equal(details.length,explorationRegions.length+7+3+2,'Every region, six Valley districts and street frontages, three reading groups and both activity sections are present');
assert.equal(objectives.length,explorationCatalog.areas.length+explorationCatalog.sights.length+explorationCatalog.readings.length+explorationCatalog.interactions.length);
for(const [category,entries] of [['areas',explorationCatalog.areas],['sights',explorationCatalog.sights],['readings',explorationCatalog.readings],['interactions',explorationCatalog.interactions]]){
 for(const entry of entries){
  const row=objective(category,entry.id);assert(row,'Every scored public goal has a checklist row: '+entry.id);
  assert.equal(row.querySelector('.progress-objective-label').textContent,entry.requiresEgg?'Valley tribute':entry.label);
  assert.equal(status(row),entry.requiresEgg?'To find':entry.requires?'Hidden':category==='readings'?'Unread':category==='interactions'?'To try':'To visit');
  assert.equal(row.getAttribute('data-locked'),String(!!(entry.requires||entry.requiresEgg)));
  assert.equal(row.getAttribute('data-complete'),'false');
  assert(row.querySelector('.progress-objective-era').textContent,'Every objective names its available eras');
  if(entry.hint)assert.equal(row.querySelector('.progress-objective-hint').textContent,entry.hint);
 }
}
assert.equal(new Set(objectives.map(node=>node.getAttribute('data-category')+':'+node.getAttribute('data-goal'))).size,objectives.length,'Each goal appears exactly once');
assert(details.every(node=>node.children[0].tagName==='SUMMARY'&&!node.open),'Native disclosures start collapsed');
assert.equal(withClass('progress-category').length,5,'Hidden discoveries remain aggregate categories');
const newGameButtons=new Set(['progress-new-game-open','progress-new-game-cancel','progress-new-game-confirm','progress-replay-cancel','progress-replay-confirm'].map(one));
assert(!all().some(node=>['INPUT','BUTTON','A','SELECT'].includes(node.tagName)&&!newGameButtons.has(node)),'Only the separately confirmed restart controls are interactive. Journal goals cannot be completed or jumped to manually');
assert([...newGameButtons].every(node=>node.type==='button'),'New-game actions have no implicit form submission');
assert(one('progress-new-game-confirmation').hidden,'Destructive confirmation starts closed');
assert.equal(one('progress-new-game-heading').textContent,'Start a new game?');
assert.equal(one('progress-new-game-open').textContent,'Reset game');
assert.equal(one('progress-new-game-description').textContent,'This will erase your exploration progress, discoveries, collectibles, and earned vehicle unlocks in this browser. You will restart in the 1980s. This cannot be undone.');
assert.equal(one('progress-new-game-note').textContent,'Arcade records and scenery damage will also reset. Sound will start on. Your graphics and touch-control settings will be kept.');
assert.equal(typeof ui.cancelNewGame,'function','The controller can disarm confirmation when switching panels');
assert(!all().some(node=>['checkbox','switch'].includes(node.getAttribute('role'))),'Read-only progress is not presented as an interactive checkbox');
assert.equal(one('progress-lead').textContent,'Every goal counts once. Visit every stop and open each history and story to reach 100%.');
assert.equal(one('progress-era-note').textContent,'Some stops and activities are available only in certain eras.');
assert.equal(one('progress-reward-count').textContent,'0 of 16 rewards unlocked');
assert.equal(one('progress-reward-next').textContent,'Next up · Ghostbusters Ecto-1 (1984) · 1:30 of active play and 2 more goals');
assert.match(content.textContent,/90-second intervals, then one every two minutes/);
assert.match(content.textContent,/Each reward includes a clue/);
assert(vehicleClues.hidden&&!vehicleClues.open,'A new game does not expose or open the earned-clue disclosure');
assert.equal(vehicleClues.querySelector('.progress-group-label').textContent,'Unlocked vehicle clues');
assert.equal(clueList.children.length,0,'Locked location clues must not be present in hidden markup');
for(const id of rewardIds)assert(!content.textContent.includes(vehicleLocationHint(id)),'A fresh journal must not reveal a future reward location');
assert.equal(one('progress-goals').textContent,'0 of '+progress.snapshot().totalGoals+' goals complete');
assert.equal(card('areas').querySelector('.progress-focus-count').textContent,'0 / '+explorationCatalog.areas.length);
assert.equal(card('interactions').querySelector('.progress-focus-count').textContent,'0 / '+explorationCatalog.interactions.length);
assert.equal(one('progress-save').textContent,'Saved on this device');assert.equal(one('progress-save').getAttribute('role'),'status');
assert.equal(button.getAttribute('aria-controls'),'panel');assert.equal(button.getAttribute('aria-haspopup'),'dialog');
assert.equal(button.getAttribute('aria-label'),'Open exploration journal, 0 percent explored');
assert.equal(button.querySelector('.progress-meter-label').textContent,'Explored 0%');
assert(button.parentNode.classList.contains('discovery-meter'),'The existing reward remains beside the footer meter');
assert.equal(one('progress-summary').id,'progress-summary');assert.equal(one('progress-summary').tabIndex,-1,'The controller retains its focus destination');
for(const node of withClass('progress-section'))assert(all().some(item=>item.id===node.getAttribute('aria-labelledby')),'Section has a real heading label');
for(const category of ['props','eggs','cars','specials'])for(const entry of uiCatalog[category]){
 assert(!content.textContent.includes(entry.label),'Hidden discovery names are not revealed in the journal: '+entry.label);
}
assert.match(content.textContent,/30 minutes of active play and 32 goals/);
assert.equal(card('readings').querySelector('.progress-focus-count').textContent,'0 / 66');
assert.equal(card('sights').querySelector('.progress-focus-count').textContent,'0 / 146');
assert(one('progress-replay').hidden);
const reads=createExplorationProgress({catalog:explorationCatalog,storage:null});
const tribute=explorationCatalog.readings.find(r=>r.requiresEgg);
reads.discover('eggs',tribute.requiresEgg);ui.render(reads.snapshot());
const tributeRow=objective('readings',tribute.id);
assert.equal(status(tributeRow),'Unread');
assert.equal(tributeRow.querySelector('.progress-objective-label').textContent,tribute.label);
reads.discover('readings',tribute.id);ui.render(reads.snapshot());
assert.equal(status(tributeRow),'Read');
ui.render(progress.snapshot());

const opened=group('areas','galleria'),other=group('interactions','activities');
opened.open=true;other.open=true;
const focused=opened.children[0];focused.focus();
const nodesBefore=all(),createdBefore=doc.created;
const firstArea=explorationCatalog.areas.find(entry=>entry.region==='galleria');
progress.discover('areas',firstArea.id);progress.discover('interactions','climb-gym-rope');
ui.render(progress.snapshot());
assert.equal(status(objective('areas',firstArea.id)),'Done');
assert.equal(status(objective('interactions','climb-gym-rope')),'Done');
assert.equal(opened.querySelector('.progress-group-count').textContent,'1 / '+explorationCatalog.areas.filter(entry=>entry.region==='galleria').length);
assert.equal(other.querySelector('.progress-group-count').textContent,'1 / '+explorationCatalog.interactions.filter(entry=>entry.section==='activities').length);
assert.equal(card('areas').querySelector('.progress-focus-count').textContent,'1 / '+explorationCatalog.areas.length);
assert.equal(card('interactions').querySelector('.progress-focus-count').textContent,'1 / '+explorationCatalog.interactions.length);
assert.equal(one('progress-goals').textContent,'2 of '+progress.snapshot().totalGoals+' goals complete');
assert.equal(button.querySelector('.progress-meter-label').textContent,'Explored '+progress.snapshot().percent+'%');
assert.equal(button.getAttribute('aria-label'),'Open exploration journal, '+progress.snapshot().percent+' percent explored');
assert(opened.open&&other.open);assert.equal(doc.activeElement,focused);
assert.equal(doc.created,createdBefore,'A progress change reuses the existing checklist DOM');
assert.deepEqual(all(),nodesBefore,'A progress change retains every existing node');
const stableWrites=doc.writes;
for(let frame=0;frame<30;frame++)ui.render(progress.snapshot());
assert.equal(doc.writes,stableWrites,'Unchanged snapshots do not rewrite text or attributes');
assert.equal(doc.activeElement,focused);assert(opened.open&&other.open);

// Previously earned rewards remain readable from their saved IDs, even at a
// lower current score. No locked reward has a clue node or hidden hint text.
const earnedIds=rewardIds.slice(0,2),earnedValues=new Map([['galleria-exploration-v1',JSON.stringify({version:2,discovered:{},unlockedVehicles:earnedIds})]]);
const earnedStorage={getItem:key=>earnedValues.get(key)??null,setItem:(key,value)=>earnedValues.set(key,value)};
const earned=createExplorationProgress({catalog:explorationCatalog,storage:earnedStorage});
assert.equal(earned.snapshot().percent,0);assert.deepEqual(earned.takeVehicleUnlocks(),[]);
ui.render(earned.snapshot());
assert(!vehicleClues.hidden&&!vehicleClues.open,'Newly available clues stay collapsed until the player opens them');
assert.deepEqual(clueEntries().map(node=>node.getAttribute('data-vehicle-id')),earnedIds);
for(const [index,id] of earnedIds.entries()){
 const entry=vehicleUnlockData[id],row=clueEntries()[index];
 assert.equal(row.querySelector('.progress-objective-label').textContent,`${entry.name} (${entry.year})`);
 assert.equal(row.querySelector('.progress-objective-hint').textContent,vehicleLocationHint(id));
}
for(const id of rewardIds.slice(2))assert(!content.textContent.includes(vehicleLocationHint(id)),'Locked reward clues must stay absent from all journal text');
assert(!descendants(vehicleClues).some(node=>['BUTTON','A','INPUT','SELECT'].includes(node.tagName)),'Clues do not provide teleport or completion controls');
vehicleClues.open=true;const clueFocus=vehicleClues.children[0];clueFocus.focus();
const clueNodes=descendants(vehicleClues),clueWrites=doc.writes;
for(let frame=0;frame<30;frame++)ui.render(earned.snapshot());
assert.equal(doc.writes,clueWrites);assert.deepEqual(descendants(vehicleClues),clueNodes);
assert(vehicleClues.open);assert.equal(doc.activeElement,clueFocus);
const earnedReload=createExplorationProgress({catalog:explorationCatalog,storage:earnedStorage});
assert.deepEqual(earnedReload.snapshot(),earned.snapshot());assert.deepEqual(earnedReload.takeVehicleUnlocks(),[]);
ui.render(earnedReload.snapshot());assert.deepEqual(descendants(vehicleClues),clueNodes);assert(vehicleClues.open);
focused.focus();ui.render(progress.snapshot());
assert(vehicleClues.hidden&&!vehicleClues.open);assert.equal(clueList.children.length,0);

// A release-132 visit is retained in the totals but cannot expose a hidden
// house before the new mailbox interaction has been completed.
const oldHomes=createExplorationProgress({catalog:explorationCatalog,storage:null});
oldHomes.discover('areas',hayvenhurstHouseIds[0]);ui.render(oldHomes.snapshot());
for(const id of hayvenhurstHouseIds){
 const row=objective('areas',id);assert.equal(status(row),'Hidden');
 assert.equal(row.getAttribute('data-locked'),'true');assert.equal(row.getAttribute('data-complete'),'false');
}
assert.equal(card('areas').querySelector('.progress-focus-count').textContent,'1 / '+explorationCatalog.areas.length,'Prior discoveries remain counted');
oldHomes.discover('interactions',hayvenhurstRevealId);ui.render(oldHomes.snapshot());
for(const [index,id] of hayvenhurstHouseIds.entries()){
 const row=objective('areas',id);assert.equal(status(row),index===0?'Done':'To visit');
 assert.equal(row.getAttribute('data-locked'),'false');
}
assert.equal(status(objective('interactions',hayvenhurstRevealId)),'Done');
assert.equal(doc.activeElement,focused);assert(opened.open&&other.open);
ui.render(progress.snapshot());

ui.render({...progress.snapshot(),storageAvailable:false,sessionOnly:true});
assert.equal(one('progress-save').textContent,'Progress lasts for this visit');
for(const [category,entries] of Object.entries(explorationCatalog)){
 const target=category==='specials'?'specialDriven':category;
 for(const {id} of entries)progress.discover(target,id);
}
for(let second=0;second<1800;second++)progress.advanceVehicleTime(1);
ui.render(progress.snapshot());
assert.equal(one('progress-total').textContent,'100%');
assert.equal(one('progress-reward-count').textContent,'16 of 16 rewards unlocked');
assert.equal(one('progress-reward-next').textContent,'Your full vehicle collection is unlocked.');
assert.equal(clueEntries().length,16);assert(!vehicleClues.hidden&&!vehicleClues.open);
assert.equal(one('progress-goals').textContent,progress.snapshot().totalGoals+' of '+progress.snapshot().totalGoals+' goals complete');
assert(objectives.every(node=>status(node)===(node.getAttribute('data-category')==='readings'?'Read':'Done')&&node.getAttribute('data-complete')==='true'));
assert(details.every(node=>{const counts=node.querySelector('.progress-group-count').textContent.split(' / ');return counts[0]===counts[1]}));
assert.equal(one('progress-save').textContent,'Saved on this device');
assert(opened.open&&other.open);assert.equal(doc.activeElement,focused);
const replay=one('progress-replay'),confirm=one('progress-replay-confirm').listeners.get('click');
assert(!replay.hidden&&!replay.open);
confirm();assert.equal(replays,0);
replay.open=true;one('progress-replay-cancel').listeners.get('click')();
assert(!replay.open);assert.equal(replays,0);
replay.open=true;ui.cancelNewGame();assert(!replay.open);
replay.open=true;confirm();assert.equal(replays,1);
assert(replay.hidden&&!replay.open);
assert.equal(progress.snapshot().percent,100,'Replaying never discards completed goals');
assert.equal(progress.snapshot().unlockedVehicles.length,0);
assert.equal(one('progress-reward-next').textContent,'Next up · Ghostbusters Ecto-1 (1984) · 1:30 of active play');
assert(!clueList.children.length&&vehicleClues.hidden);
progress.reset();ui.render(progress.snapshot());
assert(objectives.every(node=>node.getAttribute('data-complete')==='false'),'A reset clears all displayed completion states');
assert.equal(one('progress-total').textContent,'0%');
assert.equal(one('progress-reward-count').textContent,'0 of 16 rewards unlocked');
assert.equal(one('progress-reward-next').textContent,'Next up · Ghostbusters Ecto-1 (1984) · 1:30 of active play and 2 more goals');
assert(vehicleClues.hidden&&!vehicleClues.open);assert.equal(clueList.children.length,0);
for(const id of rewardIds)assert(!content.textContent.includes(vehicleLocationHint(id)),'Reset removes earlier earned clues from the DOM');
assert(opened.open&&other.open,'Resetting goals does not collapse the visitor’s checklist');

// A freshly constructed journal after reload restores only the earned clues
// in a closed disclosure and does not announce a new discovery or unlock.
const reloadRoot=doc.createElement('main');reloadRoot.id='galleria-window';
const reloadFooter=doc.createElement('footer'),reloadButton=doc.createElement('button');reloadFooter.append(reloadButton);
const reloadPanel=doc.createElement('dialog');reloadPanel.id='panel';reloadPanel.open=true;
const reloadContent=doc.createElement('section');reloadPanel.append(reloadContent);reloadRoot.append(reloadFooter,reloadPanel);
globalThis.MutationObserver=class{observe(){}};
const reloadUI=createProgressUI({button:reloadButton,content:reloadContent,catalog:uiCatalog,regions:explorationRegions});
globalThis.MutationObserver=priorObserver;
reloadUI.render(earnedReload.snapshot());
const restoredClues=reloadContent.querySelector('.progress-vehicle-clues');
assert(!restoredClues.hidden&&!restoredClues.open);
assert.deepEqual(descendants(restoredClues).filter(node=>node.classList.contains('progress-vehicle-clue')).map(node=>node.getAttribute('data-vehicle-id')),earnedIds);
for(const id of earnedIds)assert(restoredClues.textContent.includes(vehicleLocationHint(id)));
for(const id of rewardIds.slice(2))assert(!reloadContent.textContent.includes(vehicleLocationHint(id)));
assert(reloadRoot.querySelector('.discovery-reward').hidden);assert.equal(reloadRoot.querySelector('.discovery-announcement').textContent,'');

console.log(JSON.stringify({status:'PASS',areas:explorationCatalog.areas.length,interactions:explorationCatalog.interactions.length,
 checklists:details.length,aggregateCategories:withClass('progress-category').length,totalGoals:progress.snapshot().totalGoals,
 checks:['real production UI','all objectives and era hints','no manual completion or travel controls','hidden discovery names protected',
 'save/session notices','partial and complete counts','reward timer and goal requirements','landmark guidance','collapsed earned-only vehicle clues','locked clues absent from DOM','quiet earned-clue reload','retained old house visits remain hidden until mailbox use','reset','stable disclosures, focus and DOM','quiet unchanged renders','no time-goal language'],
 browserLayoutVerified:false}));
