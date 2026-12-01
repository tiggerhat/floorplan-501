const {test}=require('node:test'),assert=require('node:assert/strict');
const source=require('./fixtures/original-photo-annotations.json'),P=require('../default-plan.js'),G=require('../geometry-core.js');
const {xMm,xPixels,yMm,yPixels}=source.registration,tolerance=source.pixelTolerance;
const lerp=(v,a,b,c,d)=>c+(v-a)*(d-c)/(b-a);
function yPixel(y){let i=yMm.findIndex((v,j)=>j<yMm.length-1&&y<=yMm[j+1]);if(i<0)i=yMm.length-2;return lerp(y,yMm[i],yMm[i+1],yPixels[i],yPixels[i+1]);}
const xPixel=x=>lerp(x,...xMm,...xPixels);
function inPixels(r){return [xPixel(r[0]),yPixel(r[1]),xPixel(r[2]),yPixel(r[3])];}
const g=G.normalize(P.geometry),solid=G.solidRects(g),inside=(p,r)=>p[0]>=r[0]&&p[1]>=r[1]&&p[0]<=r[2]&&p[1]<=r[3];

test('bearing landmarks and non-bearing grey edges agree with independent source-photo annotations',()=>{
 const bearing=solid.filter(s=>s.rect[4]==='s').map(s=>inPixels(s.rect));
 for(const [name,x,y] of source.bearingSamples)assert.ok(bearing.some(r=>inside([x,y],r)),name);
 for(const [name,x,y] of source.notBearingSamples)assert.ok(!bearing.some(r=>inside([x,y],r)),name);
});
test('every glazing footprint agrees with the source photo, including the two-sided upper middle bay',()=>{
 assert.equal(g.WINS.length,source.windowFootprints.length);
 for(const [i,[name,expected]] of source.windowFootprints.entries()){
  const actual=inPixels(g.WINS[i]);
  actual.forEach((v,j)=>assert.ok(Math.abs(v-expected[j])<=tolerance,`${name}: edge ${j}, ${v} versus ${expected[j]} source pixels`));
 }
 const returnPoint=[541,305];
 assert.ok(solid.some(s=>s.rect[4]==='u'&&inside(returnPoint,inPixels(s.rect))),'opaque stepped bay return');
 assert.ok(!g.WINS.some(r=>inside(returnPoint,inPixels(r))),'the return is not glazing');
});
test('openings leave every traced bearing segment intact',()=>{
 const openings=[...g.WINS,...g.DOORS.map(d=>d.rect),...g.SLIDES.map(d=>d.rect)];
 for(const w of g.WALLS.filter(w=>w[4]==='s'))for(const r of openings){
  const overlap=Math.max(0,Math.min(w[2],r[2])-Math.max(w[0],r[0]))*Math.max(0,Math.min(w[3],r[3])-Math.max(w[1],r[1]));
  assert.equal(overlap,0,`opening ${r} cuts bearing segment ${w}`);
 }
});
test('right bathroom grey walls follow the image and the entry has no invented lower jamb',()=>{
 const grey=solid.filter(s=>s.rect[4]==='u').map(s=>inPixels(s.rect));
 for(const [name,expected] of source.rightBathroom.greyWallFootprints){
  assert.ok(grey.some(actual=>actual.every((v,j)=>Math.abs(v-expected[j])<=tolerance)),name);
 }
 for(const p of source.rightBathroom.passageSamples){
  assert.ok(!solid.some(s=>inside(p,inPixels(s.rect))),`right bathroom passage blocked at source pixel ${p}`);
 }
});
test('right bathroom floor stays inside the east wall and excludes the exterior recess',()=>{
 const poly=g.ROOMS.find(r=>r.id==='bath3').poly.map(([x,y])=>[xPixel(x),yPixel(y)]);
 function contains([x,y]){
  let result=false;
  for(let i=0,j=poly.length-1;i<poly.length;j=i++){
   const [xi,yi]=poly[i],[xj,yj]=poly[j];
   if((yi>y)!==(yj>y)&&x<(xj-xi)*(y-yi)/(yj-yi)+xi)result=!result;
  }
  return result;
 }
 source.rightBathroom.interiorSamples.forEach(p=>assert.equal(contains(p),true,`missing bathroom floor at source pixel ${p}`));
 source.rightBathroom.exteriorSamples.forEach(p=>assert.equal(contains(p),false,`bathroom floor outside its wall at source pixel ${p}`));
 const innerEast=source.rightBathroom.greyWallFootprints[0][1][0];
 assert.ok(poly.every(([x])=>x<=innerEast+tolerance),'floor must stop at the source-photo inner face of the east wall');
});
test('entry and stair hinges agree with source; stair doors span the landing horizontally',()=>{
 g.DOORS.forEach((d,i)=>{const [name,x,y]=source.doorHinges[i];assert.ok(Math.abs(xPixel(d.h[0])-x)<=tolerance&&Math.abs(yPixel(d.h[1])-y)<=tolerance,name);});
 assert.equal(g.DOORS[0].len,1200);
 assert.deepEqual(g.DOORS[1].c,[-1,0]);assert.deepEqual(g.DOORS[1].o,[0,-1]);
 assert.deepEqual(g.DOORS[2].c,[1,0]);assert.deepEqual(g.DOORS[2].o,[0,-1]);
 const stairs=g.ROOMS.find(r=>r.id==='stairs');
 assert.equal(stairs.stairLayout.landing,1300);assert.equal(stairs.stairLayout.treadDepth,260);
});
test('the revised template keeps original dimension annotations for existing saved template versions',()=>{
 assert.equal(P.isOriginalTemplate({templateId:'501-original-20261130'}),true);
 assert.equal(P.isOriginalTemplate(g),true);
 assert.equal(P.isOriginalTemplate({templateId:'custom'}),false);
});
