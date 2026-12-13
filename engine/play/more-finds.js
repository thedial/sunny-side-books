/* More to find: a page that already has a hunt gets extra critters up to the age's count (tables.json ages[n].finds).
   The book's own finds come first and keep their spots; extras are coordinate-free, so the perches place them.
   Same page, same age: same extras every time (seeded from the page's text), so the hunt chips, counting and bots agree. */
const MORE_KINDS={ land:['ladybug','caterpillar','snail','bee'], sea:['starfish','squid'] };
const SEA_SCENES=['reef','kelp','sand','deep'];
const moreCache=new WeakMap();
function moreFinds(page,own){
  const want=(TABLES.ages[AGE()]||{}).finds||0;
  if(!own.length||page.choice||page.scene==='night'||own.length>=want) return own;
  const key=AGE()+'|'+own.length; let memo=moreCache.get(page); if(memo&&memo.key===key) return memo.list;
  let h=2166136261; for(const c of (page.text||'')+page.scene) h=Math.imul(h^c.charCodeAt(0),16777619);
  const rand=()=>((h=Math.imul(h^(h>>>15),2246822507)^Math.imul(h^(h>>>13),3266489909))>>>0)/4294967296;
  let kinds=MORE_KINDS[SEA_SCENES.includes(page.scene)?'sea':'land'];
  if(page.season==='winter') kinds=kinds.filter(k=>k!=='bee');                       // no bees out in the snow
  const list=own.slice(), first=own[0][0];
  for(let n=0;list.length<want;n++){
    const kind=n===0&&kinds.includes(first)?first:kinds[Math.floor(rand()*kinds.length)];   // one more of the page's own critter first, so she can count two
    list.push([kind]); }
  moreCache.set(page,{key,list}); return list; }
