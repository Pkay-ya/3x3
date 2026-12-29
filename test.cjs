const fs=require('fs'),vm=require('vm'),assert=require('assert');
const ctx={window:{}};
vm.createContext(ctx);
for(const file of ['cube.js','cube3d.js','cases.js'])vm.runInContext(fs.readFileSync(__dirname+'/'+file,'utf8'),ctx,{filename:file});
const {Cube:C,CUBE_CASES:cases}=ctx.window;
assert.equal(ctx.window.Cube3D.palette[1],'#ef9a48','Right face should be orange');
assert.equal(ctx.window.Cube3D.palette[4],'#e96365','Left face should be red');
for(const [yaw,pitch] of [[-35,27],[45,-35],[180,0],[0,80],[-120,-60]]){
  const svg=ctx.window.Cube3D.render(C.solved,yaw,pitch);
  assert(svg.includes('<polygon')&&!svg.includes('NaN')&&!svg.includes('undefined'),'Invalid 3D view');
}
assert.equal(cases.filter(c=>c.type==='OLL').length,57);
assert.equal(cases.filter(c=>c.type==='PLL').length,21);
assert.equal(cases.filter(c=>c.type==='F2L').length,41);
assert.equal(new Set(cases.map(c=>c.id)).size,119);
for(const face of C.faces){
  assert.equal(C.run(C.solved,[face,face,face,face].join(' ')).join(),C.solved.join());
}
for(const c of cases.filter(c=>c.type!=='F2L')){
  assert(/^[URFDLB2' ]+$/.test(c.alg),'Invalid notation '+c.id);
  const state=C.run(C.solved,C.inv(c.alg));
  assert.equal(C.run(state,c.alg).join(),C.solved.join(),'Inverse failed '+c.id);
  assert.deepEqual(Array.from(c.diagram.top),Array.from(state.slice(0,9),v=>v===0?'y':'g'),'Top diagram '+c.id);
  const f=['u','r','f','d','l','b'];
  const sides=[5,1,2,4].map((face,j)=>(j<2?[2,1,0]:[0,1,2]).map(col=>{const v=state[face*9+col];return v===0?'y':f[v];}));
  assert.equal(JSON.stringify(c.diagram.sides),JSON.stringify(sides),'Side diagram '+c.id);
  for(let i=0;i<54;i++){
    const face=Math.floor(i/9),row=Math.floor((i%9)/3);
    if(face===3||(face!==0&&row!==0))assert.equal(state[i],C.solved[i],'Lower layer '+c.id);
  }
}
for(const c of cases.filter(c=>c.type==='F2L')){
  const state=C.run(C.solved,C.inv(c.alg)),target=new Set([12,15,23,26,29]);
  assert.equal(c.pair.length,54);
  assert.equal(C.run(state,c.alg).join(),C.solved.join());
  for(let i=0;i<54;i++){
    const f=Math.floor(i/9),row=Math.floor((i%9)/3);
    if((f===3||(f!==0&&row>0))&&!target.has(i))assert.equal(state[i],C.solved[i],'Protected piece '+c.id);
  }
}
console.log('OK: 119 cases, diagrams, inverse moves and protected layers.');
