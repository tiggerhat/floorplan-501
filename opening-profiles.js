/* Dimensionless, editable CAD frame/track linework. No executable SVG is stored. */
(function(root,factory){
  const api=factory();
  if(typeof module==='object'&&module.exports)module.exports=api;
  else root.OpeningProfiles=api;
})(typeof globalThis!=='undefined'?globalThis:this,function(){
  'use strict';
  function valid(profile){
    const lines=Array.isArray(profile)?profile:profile?.lines;
    return (Array.isArray(profile)||typeof profile?.vertical==='boolean')&&Array.isArray(lines)&&lines.length>0&&lines.length<=2000&&lines.every(l=>Array.isArray(l)&&l.length===4&&l.every(n=>typeof n==='number'&&Number.isFinite(n)&&n>=-.00001&&n<=1.00001));
  }
  function lines(profile,rect){
    if(!valid(profile))return null;
    const [x,y,x1,y1]=rect,w=x1-x,h=y1-y;
    const paths=Array.isArray(profile)?profile:profile.lines,rotate=!Array.isArray(profile)&&profile.vertical!==(h>w);
    const p=(a,b)=>rotate?(profile.vertical?[b,1-a]:[1-b,a]):[a,b];
    return paths.map(([a,b,c,d])=>{const u=p(a,b),v=p(c,d);return [x+u[0]*w,y+u[1]*h,x+v[0]*w,y+v[1]*h];});
  }
  function svg(profile,rect,stroke){
    const paths=lines(profile,rect);
    return paths?paths.map(([a,b,c,d])=>`<path d="M${a} ${b}L${c} ${d}" fill="none" ${stroke}/>`).join(''):null;
  }
  function align(geometry){
    if(Array.isArray(geometry.windowProfiles))geometry.windowProfiles=geometry.WINS.map((_,i)=>valid(geometry.windowProfiles[i])?geometry.windowProfiles[i]:null);
    return geometry;
  }
  return {valid,lines,svg,align};
});
