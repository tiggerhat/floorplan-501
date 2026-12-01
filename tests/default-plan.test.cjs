const {test}=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const G=require('../geometry-core.js'),P=require('../default-plan.js'),OpeningProfiles=require('../opening-profiles.js');
const html=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');

function app(saved=null,cloud=false){
  const context={FloorGeometry:G,OpeningProfiles,BASE_GEOMETRY:G.normalize(P.geometry),defaultFurniture:()=>[],MATS:{wood:{},tile800:{},tile600:{},antislip:{}},window:{FLOORPLAN_CLOUD:{enabled:cloud}},localStorage:{getItem:()=>saved&&JSON.stringify(saved)}};
  vm.createContext(context);
  vm.runInContext(html.slice(html.indexOf('function defaultState(){'),html.indexOf('const PX_MM')),context);
  return context;
}
test('original 501 template preserves all three marked dimension chains and orientation',()=>{
  const g=G.normalize(P.geometry),byId=id=>g.ROOMS.find(r=>r.id===id);
  assert.deepEqual(P.dimensions.top.segments,[1100,3100,3400,5300,2200]);
  assert.deepEqual(P.dimensions.left.segments,[2150,3400,2500,2900,3700,3000,2100]);
  assert.deepEqual(P.dimensions.bottom.segments,[4000,3600,6500]);
  assert.equal(P.dimensions.left.segments.reduce((a,b)=>a+b),19750);
  assert.ok(['bed1','bed2','master','bed3'].every(id=>byId(id).at[0]<7600));
  assert.ok(byId('living').at[0]>7600&&byId('living').at[1]>14650);
  assert.ok(byId('kitchen').at[0]>11000&&byId('kitchen').at[1]<5550);
  assert.ok(['bath2','mbath','bath3'].every(id=>byId(id)));
  assert.equal(g.SLIDES.length,2);
  assert.equal(g.windowStyles.filter(s=>s.style==='bay').length,11);
  assert.ok(g.ROOMS.filter(r=>r.category==='common').every(r=>r.counted===false));
  assert.deepEqual(G.normalize(JSON.parse(JSON.stringify(g))),g);
});
test('traced bearing wall landmarks survive opening cuts and deleting a window restores its host',()=>{
  const g=G.normalize(P.geometry),solids=G.solidRects(g);
  for(const [x,y] of [[1100,3000],[4200,3000],[7600,4000],[12900,3500],[9400,8000],[14100,17000]]){
    assert.ok(solids.some(({rect:r})=>r[4]==='s'&&x>=r[0]&&x<r[2]&&y>=r[1]&&y<r[3]),`Missing bearing wall at ${x},${y}`);
  }
  // The west bathroom window restores a grey host, never a new bearing segment.
  const i=g.WINS.findIndex(r=>r[0]===1000&&r[1]===4400),r=g.WINS[i];
  const covers=parts=>parts.some(({rect:w})=>w[0]<=r[0]&&w[1]<=r[1]&&w[2]>=r[2]&&w[3]>=r[3]);
  assert.equal(covers(solids),false);
  assert.equal(covers(G.solidRects(G.remove(g,'window',i))),true);
  assert.ok(!solids.some(({rect:r})=>r[0]<7700&&r[2]>7500&&r[1]<10250&&r[3]>7000),'The passage must connect to the entrance without a wall or interior glazing');
});
test('new local/cloud users and legacy furniture-only imports share the original default without mutating it',()=>{
  const before=JSON.stringify(P.geometry),local=app(),cloud=app(null,true);
  assert.equal(local.load(),null);assert.equal(cloud.load(),null);
  assert.deepEqual(local.defaultState().geometry,cloud.defaultState().geometry);
  assert.deepEqual(local.fixState({furniture:[]}).geometry,local.defaultState().geometry);
  const changed=local.defaultState();changed.geometry.WALLS[0][0]+=10;
  assert.equal(JSON.stringify(P.geometry),before);
  assert.notEqual(changed.geometry.WALLS[0][0],local.defaultState().geometry.WALLS[0][0]);
});
test('existing saved geometry and room names are preserved, while reset returns the shared original',()=>{
  const saved={version:2,geometry:{WALLS:[[0,0,4000,240,'u']],WINS:[],DOORS:[],SLIDES:[],ROOMS:[{id:'custom',name:'自定义房间',mat:'wood',poly:[[0,240],[4000,240],[4000,4000],[0,4000]]}]},furniture:[],rooms:{custom:{name:'我的方案',mat:'wood'}},demolished:[],measures:[]};
  const local=app(saved),cloud=app(saved,true);
  assert.deepEqual(local.load().geometry.WALLS,saved.geometry.WALLS);
  assert.equal(local.load().rooms.custom.name,'我的方案');
  assert.equal(cloud.load(),null);
  assert.deepEqual(cloud.fixState(saved).geometry.WALLS,saved.geometry.WALLS);
  assert.equal(local.defaultState().geometry.templateId,P.id);
});

test('CAD frame/track profiles resize with their opening and reject nonnumeric SVG input',()=>{
 const g=G.normalize(P.geometry),i=1,profile=g.windowProfiles[i],r=g.WINS[i];
 assert.ok(OpeningProfiles.valid(profile));
 const a=OpeningProfiles.lines(profile,r),b=OpeningProfiles.lines(profile,[r[0]+100,r[1]+200,r[2]+500,r[3]+200]);
 assert.equal(a.length,b.length);
 for(let j=0;j<a.length;j++)for(let axis=0;axis<4;axis++){
  if(axis%2===1)assert.ok(Math.abs(b[j][axis]-a[j][axis]-200)<1e-6);
 }
 assert.ok(g.SLIDES.every(s=>OpeningProfiles.valid(s.profile)));
 assert.deepEqual(OpeningProfiles.lines({vertical:false,lines:[[0,.25,1,.25]]},[100,200,300,2200]),[[250,200,250,2200]]);
 const track=g.SLIDES[0].profile.lines.flatMap(l=>[l[1],l[3]]);
 assert.ok(Math.abs((Math.max(...track)-Math.min(...track))*200-125)<.001,'CAD track depth must stay 125 mm inside its 200 mm host wall');
 assert.deepEqual(g.railingWindows,[15,16,17,18,19,20]);
 assert.ok(g.railingWindows.every(j=>g.windowHeights[j].head===1100));
 assert.equal(OpeningProfiles.svg([[0,0,'<script>',1]],r,''),null);
 assert.equal(OpeningProfiles.svg([[0,0,Infinity,1]],r,''),null);
 const old=G.clone(g);old.windowProfiles[0]=['invalid'];
 assert.equal(OpeningProfiles.align(old).windowProfiles[0],null);
});
