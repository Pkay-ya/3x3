(() => {
  'use strict';
  // Face order U, R, F, D, L, B. Yellow up and green front puts orange on R.
  const palette=['#f6cf42','#ef9a48','#39ba83','#e8eaf0','#e96365','#5787e8'];
  const add=(a,b,k=1)=>a.map((v,i)=>v+b[i]*k);
  const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0);
  function rotate(v,yaw,pitch){
    const a=yaw*Math.PI/180,b=pitch*Math.PI/180;
    const x=Math.cos(a)*v[0]+Math.sin(a)*v[2],z=-Math.sin(a)*v[0]+Math.cos(a)*v[2];
    return [x,Math.cos(b)*v[1]-Math.sin(b)*z,Math.sin(b)*v[1]+Math.cos(b)*z];
  }
  function quad(center,right,down,radius){
    return [[-1,-1],[1,-1],[1,1],[-1,1]].map(([x,y])=>add(add(center,right,x*radius),down,y*radius));
  }
  function render(faceColors,yaw=-35,pitch=27){
    const C=window.Cube;
    const project=v=>{const p=rotate(v,yaw,pitch),scale=31*8/(8-p[2]);return [110+p[0]*scale,99-p[1]*scale];};
    const points=vs=>vs.map(v=>project(v).map(n=>n.toFixed(2)).join(',')).join(' ');
    const visible=C.normals.map((n,f)=>({n,f,v:rotate(n,yaw,pitch)}))
      .filter(o=>o.v[2]*8>1.5).sort((a,b)=>a.v[2]-b.v[2]);
    let shapes='';
    for(const {n,f} of visible){
      const r=C.right[f],d=C.down[f],center=n.map(v=>v*1.49);
      shapes+='<polygon points="'+points(quad(center,r,d,1.5))+'" fill="#151927" stroke="#101421" stroke-width="2.5" stroke-linejoin="round"/>';
      for(let j=0;j<9;j++){
        const i=f*9+j,s=C.stickers[i],c=add(s.p,n,.505);
        const col=typeof faceColors[i]==='string'?faceColors[i]:palette[faceColors[i]];
        shapes+='<polygon points="'+points(quad(c,r,d,.425))+'" fill="'+(col||'#525b71')+'" stroke="'+(col==='#080b12'?'#343a49':'#111522')+'" stroke-width="1.2" stroke-linejoin="round"/>';
      }
    }
    return '<svg viewBox="0 0 220 198" role="img" aria-label="Khối Rubik 3D" xmlns="http://www.w3.org/2000/svg">'+shapes+'</svg>';
  }
  window.Cube3D={render,palette};
})();
