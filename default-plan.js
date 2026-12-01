/* 501 original drawing, mm. Origin: the leftmost dimension axis / north balcony.
 * Dimension chains are transcribed; unlabelled wall thicknesses and openings
 * are traced estimates. Black solid wall segments are bearing walls (s).
 */
(function(root,factory){
  const plan=factory();
  if(typeof module==='object'&&module.exports)module.exports=plan;
  else root.DefaultFloorplan501=plan;
})(typeof globalThis!=='undefined'?globalThis:this,function(){
  'use strict';
  const id='501-original-20261201';
  const dimensions={
    top:{start:0,at:-1450,segments:[1100,3100,3400,5300,2200]},
    left:{start:0,at:-1500,segments:[2150,3400,2500,2900,3700,3000,2100]},
    bottom:{start:0,at:21100,segments:[4000,3600,6500]}
  };
  const WALLS=[
    [1000,2150,1200,4400,"s"],
    [900,2150,1000,2550,"s"],
    [4100,2150,4300,4800,"s"],
    [4300,4600,4800,4800,"s"],
    [7500,2000,7700,6800,"s"],
    [7200,4600,7500,4800,"s"],
    [7700,2000,8050,2200,"s"],
    [1000,7150,1200,8150,"s"],
    [1200,7950,2900,8150,"s"],
    [2700,8150,2900,9550,"s"],
    [-100,7950,100,11050,"s"],
    [100,7950,1000,8150,"u"],
    [-100,12950,100,14750,"s"],
    [100,14550,400,14750,"s"],
    [7000,14550,7700,14750,"s"],
    [7500,12950,7700,17650,"s"],
    [12600,2000,13000,2200,"s"],
    [12800,2200,13000,4950,"s"],
    [12500,4750,12800,4950,"s"],
    [15000,2000,15800,2200,"s"],
    [15000,2200,15200,4950,"s"],
    [14700,4750,15000,4950,"s"],
    [9300,6500,11000,6700,"s"],
    [13400,6500,15800,6700,"s"],
    [9300,6700,9500,9400,"s"],
    [11950,9200,15800,9400,"s"],
    [9300,11375,9500,13150,"s"],
    [9500,12950,9800,13150,"s"],
    [11200,12950,15800,13150,"s"],
    [11200,10700,13700,10900,"s"],
    [11200,10900,11400,11375,"s"],
    [11200,12475,11400,12950,"s"],
    [14300,10700,15800,10900,"s"],
    [14300,10900,14500,12950,"s"],
    [14000,15550,14200,17750,"s"],
    [13550,17550,14775,17750,"s"],
    [7500,17550,8150,17750,"s"],
    [4100,4800,4200,6800,"u"],
    [1200,5550,2900,5750,"u"],
    [2800,6550,2900,7950,"u"],
    [4100,6800,5300,6900,"u"],
    [6200,6800,7500,6900,"u"],
    [4300,2250,4900,2350,"u"],
    [7200,2150,7500,2350,"u"],
    [2800,9550,2900,10950,"u"],
    [100,10950,2900,11050,"u"],
    [3950,10350,4050,14650,"u"],
    [4100,10250,6200,10350,"u"],
    [7200,10250,7500,10350,"u"],
    [5900,8050,6000,10250,"u"],
    [7500,10350,7700,12950,"u"],
    [11000,4950,11100,5300,"u"],
    [11000,6200,11100,6500,"u"],
    [11000,6500,13400,6600,"u"],
    [15780,2200,15800,6500,"u"],
    [10450,2000,11200,2200,"u"],
    [9300,9400,9500,10175,"u"],
    [10900,6700,11000,9400,"u"],
    [9500,7400,10900,7500,"u"],
    [15780,6700,15800,12950,"u"],
    [13700,10900,13900,12950,"u"],
    [9800,12950,11200,13150,"u"],
    [14000,13150,14200,15550,"u"],
    [4900,1700,5100,2350,"u"]
  ];
  const WINS=[],windowHeights=[],windowStyles=[],windowProfiles=[];
  function win(rect,style='casement',sill=900,panels=2){
    WINS.push(rect);windowHeights.push({sill,head:2400});windowStyles.push({style,panels});
    windowProfiles.push(null);
  }
  function bay(x0,x1,y0,y1,north,left=200,right=200){
    win([x0,y0,x0+left,y1],'bay',450,1);
    win([x0,north?y0:y1-200,x1,north?y0+200:y1],'bay',450,3);
    win([x1-right,y0,x1,y1],'bay',450,1);
  }
  bay(1000,4250,1575,2150,true,200,150);
  bay(4900,7200,1575,2150,true,200,100);
  // The upper middle bay has an opaque left return. Its placeholder is removed
  // together with aligned frame metadata below, after assigning CAD sections.
  WINS[4][0]=5100;
  bay(800,4050,14600,15350,false,200,100);
  bay(4550,7250,14650,15350,false);
  // The concrete return above the lower-right side glazing remains intact.
  WINS[11][1]=14750;
  win([1000,4400,1200,7150]);
  win([-100,11050,100,12950]);
  win([11200,2000,12600,2200],'sliding',900,2);
  win([13000,2000,15000,2200],'sliding',1500,2);
  // Balcony perimeter: projected railing profiles; heights remain editable defaults.
  win([7450,-50,7650,2000],'fixed',100,1);
  win([7450,-50,13050,200],'fixed',100,1);
  win([12850,-50,13050,2000],'fixed',100,1);
  win([7450,17750,7650,19900],'fixed',100,1);
  win([7450,19700,14200,19900],'fixed',100,1);
  win([14000,17750,14200,19900],'fixed',100,1);
  function door(name,rect,h,c,o,entry=false){
    return {name,rect,h,c,o,len:Math.max(rect[2]-rect[0],rect[3]-rect[1]),...(entry?{entry:true}:{})};
  }
  const DOORS=[
    door('入户门',[9300,10175,9500,11375],[9400,10175],[0,1],[1,0],true),
    door('楼梯间上门',[10950,8050,12300,8250],[12300,8150],[-1,0],[0,-1]),
    door('楼梯间下门',[10950,9200,11950,9400],[10950,9200],[1,0],[0,-1]),
    door('水井检修门',[9750,9300,10450,9500],[9750,9400],[1,0],[0,1])
  ];
  const SLIDES=[
    {name:'上侧阳台推拉门',rect:[8050,2000,10450,2200],v:false,panels:2,height:2400},
    {name:'生活阳台推拉门',rect:[8150,17550,13550,17750],v:false,panels:4,height:2400}
  ];
  function room(id,name,poly,at,mat='tile800',extra={}){return {id,name,poly,at,mat,...extra};}
  function rectRoom(id,name,x0,y0,x1,y1,mat='tile800',extra={}){
    return room(id,name,[[x0,y0],[x1,y0],[x1,y1],[x0,y1]],[(x0+x1)/2,(y0+y1)/2],mat,extra);
  }
  const ROOMS=[
    rectRoom('bed1','左上卧室',1200,2150,4100,5550,'wood'),
    room('bed2','上侧卧室',[[4300,2350],[5100,2350],[5100,2150],[7200,2150],[7200,2350],[7500,2350],[7500,6800],[4300,6800]],[5850,4500],'wood'),
    rectRoom('bath2','左上卫生间',1200,5750,2800,7950,'antislip'),
    rectRoom('mbath','左下卫生间',100,8150,2800,10950,'antislip'),
    rectRoom('master','主卧',100,11050,3950,14550,'wood'),
    rectRoom('bed3','下侧卧室',4050,10350,7500,14550,'wood'),
    rectRoom('dressing','衣帽间',2900,8150,5900,10250,'wood'),
    room('hall','过道',[[2900,5550],[4100,5550],[4100,6900],[7500,6900],[7500,10250],[6000,10250],[6000,8050],[2900,8050]],[5500,7600]),
    rectRoom('hall-south','卧室过道',2900,10350,3950,11050),
    rectRoom('dining','餐厅',7700,2200,11000,6500),
    rectRoom('kitchen','厨房',11000,2200,12800,4950),
    room('bath3','右侧卫生间',[[13000,2200],[15000,2200],[15000,4950],[15780,4950],[15780,6500],[11100,6500],[11100,4950],[13000,4950]],[13500,5700],'antislip'),
    room('entry','玄关',[[7700,6700],[9300,6700],[9300,13150],[7700,13150],[7700,10350],[7500,10350],[7500,7000],[7700,7000]],[8450,10250]),
    rectRoom('living','客厅',7700,13150,14000,17550),
    rectRoom('balcony-north','阳台',7650,200,12850,2000,'antislip',{counted:false,category:'balcony'}),
    rectRoom('service','生活阳台',7650,17750,14000,19700,'antislip',{counted:false,category:'balcony'}),
    rectRoom('bay1','飘窗',1200,1775,4100,2150,'tile800',{counted:false,category:'bay'}),
    rectRoom('bay2','飘窗',5100,1775,7100,2150,'tile800',{counted:false,category:'bay'}),
    rectRoom('bay3','飘窗',1000,14600,3950,15150,'tile800',{counted:false,category:'bay'}),
    rectRoom('bay4','飘窗',4750,14650,7050,15150,'tile800',{counted:false,category:'bay'}),
    rectRoom('stairs','楼梯',11000,6700,15780,9200,'tile600',{counted:false,category:'common',stairLayout:{landing:1300,treadDepth:260}}),
    rectRoom('lift-lobby','电梯厅',9500,9400,15780,10700,'tile600',{counted:false,category:'common'}),
    rectRoom('lift1','电梯',11400,10900,13700,12950,'tile600',{counted:false,category:'common'}),
    rectRoom('lift2','电梯',14500,10900,15780,12950,'tile600',{counted:false,category:'common'})
  ];
  const FACILITIES=[
    {type:'ventshaft',name:'风井',rect:[9500,6700,10900,7400],height:2800},
    {type:'plumbing',name:'水井',rect:[9500,7500,10900,9300],height:2800}
  ];
  // CAD-confirmed frame sections; image-only bay position stays image-derived.
  windowProfiles[0]=[[1,0.333333333,1,1],[1,1,0.8,1],[0.8,1,0.8,0.266666667],[0.55,0.183333333,0.55,1],[0.3,0.1,0.3,1],[1,1,1,0.333333333],[0,1,0,0]];
  windowProfiles[1]=[[0.939393939,1,0.060606061,1],[0.048484848,0.8,0.951515152,0.8],[0.966666667,0.55,0.033333333,0.55],[0.981818182,0.3,0.018181818,0.3],[0.060606061,1,0.939393939,1],[0,0,1,0]];
  windowProfiles[2]=[[0.2,1,0,1],[0,1,0,0.333333333],[0.2,0.266666667,0.2,1],[0.45,1,0.45,0.183333333],[0.7,1,0.7,0.1],[0,0.333333333,0,1],[1,0,1,1]];
  windowProfiles[3]=[[1,0.333333333,1,1],[1,1,0.8,1],[0.8,1,0.8,0.266666667],[0.55,0.183333333,0.55,1],[0.3,0.1,0.3,1],[1,1,1,0.333333333],[0,1,0,0]];
  windowProfiles[4]=[[0.939393939,1,0.060606061,1],[0.048484848,0.8,0.951515152,0.8],[0.966666667,0.55,0.033333333,0.55],[0.981818182,0.3,0.018181818,0.3],[0.060606061,1,0.939393939,1],[0,0,1,0]];
  windowProfiles[5]=[[0.2,1,0,1],[0,1,0,0.333333333],[0.2,0.266666667,0.2,1],[0.45,1,0.45,0.183333333],[0.7,1,0.7,0.1],[0,0.333333333,0,1],[1,0,1,1]];
  windowProfiles[6]=[[0.25,0.916666667,0.25,0],[0.5,0.833333333,0.5,0],[1,0.666666667,1,0],[0.8,0.733333333,0.8,0],[0,1,0,0]];
  windowProfiles[7]=[[0.984848485,0.75,0.015151515,0.75],[0.96969697,0.5,0.03030303,0.5],[0.939393939,0,0.060606061,0],[0.951515152,0.2,0.048484848,0.2],[1,1,0,1]];
  windowProfiles[8]=[[0.75,0,0.75,0.916666667],[0.5,0,0.5,0.833333333],[0,0,0,0.666666667],[0.2,0,0.2,0.733333333],[1,0,1,1]];
  windowProfiles[9]=[[0.25,0.916666667,0.25,0],[0.5,0.833333333,0.5,0],[1,0.666666667,1,0],[0.8,0.733333333,0.8,0],[0,1,0,0]];
  windowProfiles[10]=[[0.981481481,0.75,0.018518519,0.75],[0.962962963,0.5,0.037037037,0.5],[0.925925926,0,0.074074074,0],[0.940740741,0.2,0.059259259,0.2],[1,1,0,1]];
  windowProfiles[11]=[[0.75,0,0.75,0.916666667],[0.5,0,0.5,0.833333333],[0,0,0,0.666666667],[0.2,0,0.2,0.733333333],[1,0,1,1]];
  windowProfiles[14]=[[0,1,0,0],[1,0,1,1],[0,0.333333335,1,0.333333335],[0,0.666666665,1,0.666666665],[1,1,0,1],[1,0,0,0]];
  SLIDES[0].profile=[[0.268050953,0.484383488,0.268050953,0.6],[0.35,0.6,0.268050953,0.484383488],[0.15,0.6,0.35,0.6],[0.85,1,0.65,1],[1,0.8,1,0.6],[0.476009776,0.8,1,0.8],[0.476009776,0.6,0.476009776,0.8],[1,0.6,0.476009776,0.6],[0,1,0,0.8],[0.519243988,1,0,1],[0.519243988,0.8,0.519243988,1],[0,0.8,0.519243988,0.8],[1,0,0,0]];
  SLIDES[1].profile=[[0.314328492,0,0.462975814,0],[0.2125,0.271136033,0.2125,0.4952987],[0.5,0.271136033,0.2125,0.271136033],[0.5,0.4952987,0.5,0.271136033],[0.2125,0.4952987,0.5,0.4952987],[0,0.067251294,0,0.271136033],[0.28125,0.067251294,0,0.067251294],[0.28125,0.271136033,0.28125,0.067251294],[0,0.271136033,0.28125,0.271136033],[0.685671508,0,0.537024186,0],[0.7875,0.271136033,0.7875,0.4952987],[0.5,0.271136033,0.7875,0.271136033],[0.7875,0.4952987,0.5,0.4952987],[1,0.067251294,1,0.271136033],[0.71875,0.067251294,1,0.067251294],[0.71875,0.271136033,0.71875,0.067251294],[1,0.271136033,0.71875,0.271136033],[1,1,0,1]];
  windowProfiles[12]=[[1,1,0,1],[0,0,1,0],[0.333333335,1,0.333333335,0],[0.666666665,1,0.666666665,0],[1,0,1,1],[0,0,0,1]];
  windowProfiles[13]=[[1,1,0,1],[0,0,1,0],[0.333333335,1,0.333333335,0],[0.666666665,1,0.666666665,0],[1,0,1,1],[0,0,0,1]];
  windowProfiles[15]=[[1.2039e-05,0,1,0],[1.2039e-05,0.25,1,0.25],[0.025014318,0,0,0],[0,1,1,1],[0,0.7,1,0.7],[0,0.5,1,0.5]];
  SLIDES[0].profile=SLIDES[0].profile.map(([a,b,c,d])=>[a,b*0.6249999999999989,c,d*0.6249999999999989]);
  SLIDES[1].profile=SLIDES[1].profile.map(([a,b,c,d])=>[a,0.3139976849999948+b*0.6859990649999963,c,0.3139976849999948+d*0.6859990649999963]);
  // Railing profiles are traced from the image; the CAD drawing differs here.
  const railingWindows=[16,17,18,19,20,21];
  railingWindows.forEach(i=>{
    const r=WINS[i],horizontal=r[2]-r[0]>=r[3]-r[1];
    windowProfiles[i]=[0,.25,.75,1].map(t=>horizontal?[0,t,1,t]:[t,0,t,1]);
    windowHeights[i]={sill:100,head:1100};
  });
  // Source-photo glazing census: 3 + 2 + 3 + 3 bay sides, not four U windows.
  [WINS,windowHeights,windowStyles,windowProfiles].forEach(a=>a.splice(3,1));
  railingWindows.forEach((i,j)=>railingWindows[j]=i-1);
  windowProfiles.forEach((lines,i)=>{
    if(lines)windowProfiles[i]={vertical:WINS[i][3]-WINS[i][1]>WINS[i][2]-WINS[i][0],lines};
  });
  SLIDES.forEach(s=>s.profile={vertical:s.v,lines:s.profile});
  // Opening hosts restore wall when a door/window is moved, shrunk or deleted.
  // Hosts never change the bearing classification of the traced solid segments.
  const hosts=[...WINS.map((r,i)=>[...r,railingWindows.includes(i)?'low':'u']),...DOORS.map(d=>[...d.rect,'u']),...SLIDES.map(d=>[...d.rect,'u'])];
  const isOriginalTemplate=g=>/^501-original-\d{8}$/.test(g?.templateId||'');
  return {id,dimensions,isOriginalTemplate,geometry:{templateId:id,WALLS:[...WALLS,...hosts],WINS,DOORS,SLIDES,ROOMS,FACILITIES,windowHeights,windowStyles,windowProfiles,railingWindows}};
});
