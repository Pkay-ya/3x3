(() => {
const faces = ['U','R','F','D','L','B'];
const normals = [[0,1,0],[1,0,0],[0,0,1],[0,-1,0],[-1,0,0],[0,0,-1]];
const dot = (a,b) => a.reduce((s,v,i)=>s+v*b[i],0);
const cross = (a,b) => [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const right = [[1,0,0],[0,0,-1],[1,0,0],[1,0,0],[0,0,1],[-1,0,0]];
const down = [[0,0,1],[0,-1,0],[0,-1,0],[0,0,-1],[0,-1,0],[0,-1,0]];
const stickers = [];
normals.forEach((n,f)=>{for(let r=0;r<3;r++) for(let c=0;c<3;c++)
  stickers.push({n,p:n.map((v,i)=>v+(c-1)*right[f][i]+(r-1)*down[f][i])});});
const key = (p,n)=>p.join(',')+'|'+n.join(',');
const lookup = new Map(stickers.map((s,i)=>[key(s.p,s.n),i]));
function rotate(v,n){const d=dot(v,n), c=cross(n,v);return n.map((x,i)=>x*d-c[i]);}
const moves = {};
normals.forEach((n,f)=>{
  const perm = stickers.map(s=>dot(s.p,n)===1 ? lookup.get(key(rotate(s.p,n),rotate(s.n,n))) : lookup.get(key(s.p,s.n)));
  moves[faces[f]]=perm;
});
const solved = stickers.map((_,i)=>Math.floor(i/9));
function turn(s,t){let n=t.endsWith('2')?2:t.endsWith("'")?3:1;const p=moves[t[0]];
  while(n--){const a=Array(54);p.forEach((v,i)=>a[v]=s[i]);s=a;}return s;}
const run=(s,alg)=>alg.trim().split(/\s+/).filter(Boolean).reduce(turn,s);
const inv=alg=>alg.trim().split(/\s+/).filter(Boolean).reverse().map(t=>t.endsWith('2')?t:t.endsWith("'")?t[0]:t+"'").join(' ');
const simplify=alg=>{const a=[];for(const t of alg.split(/\s+/).filter(Boolean)){
  const v=t.endsWith('2')?2:t.endsWith("'")?3:1;const last=a.at(-1);
  if(last && last[0]===t[0]){a.pop();const q=((last.endsWith('2')?2:last.endsWith("'")?3:1)+v)%4;
    if(q)a.push(t[0]+(['','','2',"'"][q]));}else a.push(t);}return a.join(' ');};

window.Cube = { solved, run, turn, inv, faces, stickers, normals, right, down }; })();
