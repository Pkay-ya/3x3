(() => {
  'use strict';
  const $=s=>document.querySelector(s);
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const colors={y:'#f6cf42',g:'#525b71',u:'#f6cf42',r:'#ef9a48',f:'#39ba83',d:'#e8eaf0',l:'#e96365',b:'#5787e8'};
  const icons={
    home:'<path d="m3 10 9-7 9 7v10H3z"/><path d="M9 20v-7h6v7"/>',
    notation:'<path d="M4 5h16v14H4zM8 9h8M8 13h5"/>',
    basic:'<path d="m12 3 9 5-9 5-9-5zM3 8v9l9 5 9-5V8M12 13v9"/>',
    f2l:'<path d="m12 3 9 5-9 5-9-5zM3 8v9l9 5 9-5V8M12 13v9M3 13l9 5 9-5"/>',
    oll:'<path d="M4 4h16v16H4zM4 9h16M4 15h16M9 4v16M15 4v16"/>',
    pll:'<path d="M4 8h15l-4-4M20 16H5l4 4M19 8l-4 4M5 16l4-4"/>',
    timer:'<circle cx="12" cy="14" r="8"/><path d="M9 2h6M12 6V2M12 10v4l3 2"/>',
    saved:'<path d="M6 3h12v18l-6-4-6 4z"/>'
  };
  const svgIcon=k=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+icons[k]+'</svg>';
  const nav=[['home','Tổng quan'],['notation','Ký hiệu'],['basic','Cơ bản'],['f2l','F2L'],['oll','OLL'],['pll','PLL'],['timer','Luyện tập'],['saved','Đã lưu']];
  const lessons=[
    ['basic','Dấu cộng trắng','','Ghép bốn cạnh trắng với tâm bên tương ứng. Dùng mặt vàng làm mặt trên để tạo bông hoa, xoay U căn màu cạnh rồi xoay mặt bên 180° đưa cạnh xuống.'],
    ['basic','Góc tầng một',"R U R' U'","Giữ khe cần lắp ở dưới, phía trước bên phải. Đưa góc trắng lên trên khe rồi lặp chuỗi cho đến khi góc vào đúng hướng."],
    ['basic','Chèn cạnh sang phải',"U R U' R' U' F' U F","Giữ tầng trắng ở dưới. Căn cạnh không có màu vàng với tâm mặt trước, rồi dùng chuỗi này nếu cạnh cần đi sang phải."],
    ['basic','Chèn cạnh sang trái',"U' L' U L U F U' F'","Căn cạnh với tâm mặt trước. Dùng khi cạnh cần đi vào khe bên trái."],
    ['basic','Tạo dấu cộng vàng',"F R U R' U' F'","Mặt vàng ở trên. Với hình chữ L, đặt hai cạnh vàng ở phía sau và bên trái. Với đường thẳng, đặt ngang. Lặp và chỉnh U khi cần."],
    ['basic','Hướng góc vàng — Sune',"R U R' U R U2 R'","Dùng khi các cạnh vàng đã hướng lên và có thế Sune. Xoay U để khớp hình nhận dạng ở mục OLL."],
    ['basic','Xoay góc tại chỗ',"R' D' R D","Đặt góc cần xoay ở trên, trước, phải. Lặp đến khi vàng hướng lên, sau đó chỉ xoay U đưa góc tiếp theo vào vị trí. Khối có thể tạm thời trông bị xáo trộn."],
    ['basic','Đổi cạnh tầng cuối',"R U' R U R U R U' R' U' R2","Khi góc đã đúng và ba cạnh cần hoán vị theo một vòng, giữ cạnh đã đúng ở phía sau. Kiểm tra chiều hoán vị trước khi dùng."],
    ['f2l','Chèn cặp bên phải',"U R U' R'","Giữ cặp góc–cạnh ở tầng trên, khe trước phải còn trống. Chuỗi này chèn cặp đã ghép vào khe."],
    ['f2l','Chèn cặp bên trái',"U' L' U L","Giữ cặp đã ghép trên tầng trên, khe trước trái còn trống."],
    ['f2l','Lấy cặp ra bên phải',"R U' R'","Dùng để đưa một cặp đã lắp ở khe trước phải lên tầng trên, sau đó quan sát và ghép lại."],
    ['f2l','Lấy cặp ra bên trái',"L' U L","Đưa cặp ở khe trước trái lên tầng trên để ghép lại."],
    ['f2l','Tách cặp trên tầng trên',"R U2 R'","Đây là thao tác chuẩn bị. Quan sát hướng góc và cạnh trước khi chọn cách chèn."],
    ['f2l','Ghép cặp phía trước phải',"R U R'","Thao tác cơ bản để đưa góc và cạnh vào vị trí tương đối mới. Kiểm tra khe trước khi thực hiện."]
  ].map(([type,name,alg,note],i)=>({id:'lesson-'+i,type:type==='basic'?'Cơ bản':'F2L',name,alg,note}));
  const cases=window.CUBE_CASES;
  const all=[...lessons.filter(c=>c.type!=='F2L'),...cases];
  const byId=new Map(all.map(c=>[c.id,c]));
  const read=(k,f)=>{try{return JSON.parse(localStorage.getItem(k))??f}catch{return f}};
  const write=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
  let saved=new Set(read('ca-saved',[])),learned=new Set(read('ca-learned',[])),times=read('ca-times',[]);
  let maskEnabled=read('ca-mask',true);
  let page='home',query='',filter='all',current=null,step=0,clockStart=0,running=false,interval=null,scramble='';
  let yaw=-35,pitch=27,drag=null;
  const norm=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').toLowerCase();
  function toast(s){const el=$('#toast');el.textContent=s;el.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove('show'),1800);}
  function progress(){let n=learned.size,p=Math.round(n/all.length*100);$('#progressCount').textContent=n+' / '+all.length;$('#progressPercent').textContent=p+'%';$('#progressBar').style.width=p+'%';}
  function navigation(){
    $('#navigation').innerHTML=nav.map(([id,label])=>'<button class="nav-item '+(page===id?'active':'')+'" data-page="'+id+'">'+svgIcon(id)+label+(id==='saved'?'<span class="count">'+saved.size+'</span>':'')+'</button>').join('');
    $('#crumb').textContent=nav.find(n=>n[0]===page)?.[1]||'Kết quả';
    progress();
  }
  function heroArt(){
    const pts=[[[160,24],[265,78],[160,132],[55,78]],[[55,78],[160,132],[160,237],[55,183]],[[160,132],[265,78],[265,183],[160,237]]];
    const palettes=[['#c6f56a','#b5e45e','#d1ff81'],['#9a7bff','#8062e9','#ad92ff'],['#648cff','#4d70e3','#80a3ff']];
    let tiles='';
    pts.forEach((p,f)=>{const at=(u,v)=>[0,1].map(i=>(1-v)*((1-u)*p[0][i]+u*p[1][i])+v*((1-u)*p[3][i]+u*p[2][i]));
      tiles+='<polygon points="'+p.map(x=>x.join(',')).join(' ')+'" fill="#171c2e" stroke="#111526" stroke-width="4" stroke-linejoin="round"/>';
      for(let r=0;r<3;r++)for(let c=0;c<3;c++){let u=c/3+.018,v=r/3+.018,w=1/3-.036;let q=[at(u,v),at(u+w,v),at(u+w,v+w),at(u,v+w)];
        tiles+='<polygon points="'+q.map(x=>x.join(',')).join(' ')+'" fill="'+palettes[f][(r*2+c)%3]+'" stroke="#ffffff30" stroke-width="1.2" stroke-linejoin="round"/>';}}
    );
    return '<svg viewBox="0 0 320 270" aria-hidden="true"><defs><radialGradient id="glow"><stop stop-color="#a18aff" stop-opacity=".42"/><stop offset="1" stop-color="#a18aff" stop-opacity="0"/></radialGradient><filter id="shadow"><feGaussianBlur stdDeviation="8"/></filter></defs><ellipse cx="160" cy="139" rx="155" ry="126" fill="url(#glow)"/><ellipse cx="160" cy="238" rx="95" ry="13" fill="#0c1022" opacity=".7" filter="url(#shadow)"/><ellipse cx="160" cy="150" rx="145" ry="68" transform="rotate(-25 160 150)" stroke="#aaa0ff" opacity=".25" fill="none" stroke-dasharray="4 6"/>'+tiles+'<path d="M29 54v12m-6-6h12M287 181v12m-6-6h12" stroke="#c6f56a" opacity=".75" stroke-width="2"/></svg>';
  }
  function diagram(c){
    const state=Cube.run(Cube.solved,Cube.inv(c.alg||''));
    return window.Cube3D.render(paint(c,state,0));
  }
  const black='#080b12';
  function initialMask(c,state){
    if(c.type==='OLL')return state.map(v=>v===0);
    if(c.type==='PLL')return state.map((_,i)=>{const f=Math.floor(i/9);return f===0||(f!==3&&i%9<3);});
    if(c.pair)return c.pair.map((v,i)=>v!=='g'&&(i%9!==4||[0,1,2,3].includes(Math.floor(i/9))));
    if(!c.alg)return state.map(()=>true);
    const ids=Array.from({length:54},(_,i)=>i),p=Cube.run(ids,c.alg),moved=new Set(p.filter((v,i)=>v!==i));
    return ids.map(i=>moved.has(i));
  }
  function paint(c,state,n){
    if(!maskEnabled)return state;
    const initial=Cube.run(Cube.solved,Cube.inv(c.alg||'')),tokens=c.alg?c.alg.split(/\s+/):[];
    const mask=Cube.run(initialMask(c,initial),tokens.slice(0,n).join(' '));
    return state.map((v,i)=>mask[i]?v:black);
  }
  function maskControl(){
    return '<label class="mask-control"><input type="checkbox" data-mask '+(maskEnabled?'checked':'')+'><span>Tô đen ô không cần thiết</span></label>';
  }
  function card(c){
    const tag=c.type==='Cơ bản'?'basic':c.type.toLowerCase();
    return '<article class="card"><button class="save '+(saved.has(c.id)?'saved':'')+'" data-save="'+c.id+'" aria-label="'+(saved.has(c.id)?'Bỏ lưu':'Lưu')+'">'+(saved.has(c.id)?'★':'☆')+'</button><button class="card-open" data-open="'+c.id+'"><div class="visual">'+diagram(c)+'</div><div class="card-body"><span class="tag '+tag+'">'+esc(c.type)+'</span><h3>'+esc(c.name)+'</h3><div class="alg-preview">'+esc(c.alg||'Hướng dẫn từng bước')+'</div></div></button></article>';
  }
  function grid(items){return '<div class="grid">'+(items.length?items.map(card).join(''):'<div class="empty">Chưa có công thức phù hợp.</div>')+'</div>';}
  function overview(){
    const featured=[lessons[1],lessons[2],...cases.filter(c=>['Sune','Sune nghịch đảo','T perm','Ua perm','Y perm'].includes(c.name)).slice(0,4)];
    const stats=[['78','Thế OLL + PLL','▦'],['57','OLL','◈'],['21','PLL','⇄'],['41','Thế F2L','✦']];
    return '<section class="hero"><div class="hero-copy"><span class="eyebrow">THƯ VIỆN SPEEDCUBING</span><h1>CubeAtlas</h1><p>Khám phá công thức Rubik 3×3 từ những bước đầu tiên đến OLL và PLL. Nhận dạng, luyện tập và ghi nhớ mỗi thế xoay.</p><div class="hero-actions"><button class="primary" data-page="basic">Bắt đầu học →</button><button class="secondary" data-page="oll">Xem OLL</button></div></div><div class="hero-art">'+heroArt()+'</div></section>'+
      '<div class="stats">'+stats.map(([n,l,i])=>'<div class="stat"><div class="stat-icon">'+i+'</div><div><strong>'+n+'</strong><small>'+l+'</small></div></div>').join('')+'</div>'+
      '<div class="section-head"><div><h2>Khám phá công thức</h2><p>Một số bài học và thế xoay để bắt đầu.</p></div></div>'+
      '<div class="filters">'+[['all','Nổi bật'],['Cơ bản','Cơ bản'],['F2L','F2L'],['OLL','OLL'],['PLL','PLL']].map(([v,l])=>'<button class="filter '+(filter===v?'active':'')+'" data-filter="'+v+'">'+l+'</button>').join('')+'</div>'+
      '<div class="view-options">'+maskControl()+'</div>'+
      grid(filter==='all'?featured:all.filter(c=>c.type===filter).slice(0,6))+
      (filter!=='all'?'<div class="actions"><button class="secondary" data-page="'+({'Cơ bản':'basic',F2L:'f2l',OLL:'oll',PLL:'pll'}[filter])+'">Xem toàn bộ →</button></div>':'');
  }
  const notation=[['U','Mặt trên'],['D','Mặt dưới'],['R','Mặt phải'],['L','Mặt trái'],['F','Mặt trước'],['B','Mặt sau'],["′",'Ngược chiều kim đồng hồ'],['2','Xoay 180°'],['M','Lớp giữa, cùng chiều L'],['E','Lớp giữa, cùng chiều D'],['S','Lớp giữa, cùng chiều F'],['x / y / z','Xoay toàn khối theo R / U / F'],['r / l','Xoay hai lớp phải / trái'],['u / d','Xoay hai lớp trên / dưới'],['f / b','Xoay hai lớp trước / sau']];
  function notationPage(){return '<div class="page-intro"><h1 class="page-title">Ký hiệu Rubik</h1><p class="intro">Đọc chuỗi động tác từ trái sang phải. Chiều xoay được tính khi nhìn thẳng vào mặt đang xoay.</p></div><section class="panel"><h2>Ký hiệu chuẩn</h2><div class="notation-grid">'+notation.map(([k,v])=>'<div class="notation-item"><b>'+esc(k)+'</b><span>'+esc(v)+'</span></div>').join('')+'</div></section><section class="panel"><h3>Ví dụ R U R′ U′</h3><p>Xoay mặt phải theo chiều kim đồng hồ, xoay mặt trên theo chiều kim đồng hồ, sau đó xoay phải và trên ngược chiều. Dấu nháy trong công thức được viết bằng dấu <b>\'</b>.</p><button class="secondary" data-open="lesson-1">Mở bài thực hành</button></section>';}
  function listPage(){
    let type={basic:'Cơ bản',f2l:'F2L',oll:'OLL',pll:'PLL'}[page];
    let desc={basic:'Các bước và thao tác nền tảng cho phương pháp từng tầng.',f2l:'41 thế ghép góc và cạnh. Sơ đồ làm nổi bật cặp cần ghép và các tâm.',oll:'57 thế định hướng tầng cuối. Màu vàng trên sơ đồ đánh dấu các sticker hướng lên.',pll:'21 thế hoán vị tầng cuối. Sơ đồ thể hiện màu các cạnh bên.',saved:'Các công thức bạn đã lưu trên thiết bị này.'}[page];
    let items=page==='saved'?all.filter(c=>saved.has(c.id)):all.filter(c=>c.type===type);
    return '<div class="page-intro"><h1 class="page-title">'+esc(nav.find(n=>n[0]===page)[1])+'</h1><p class="intro">'+esc(desc)+'</p></div><div class="view-options">'+maskControl()+'</div>'+grid(items);
  }
  function render(){
    navigation();
    if(query){let q=norm(query);let result=all.filter(c=>norm([c.name,c.type,c.alg,c.note||''].join(' ')).includes(q));$('#crumb').textContent='Tìm kiếm';$('#content').innerHTML='<div class="page-intro"><h1 class="page-title">Kết quả tìm kiếm</h1><p class="intro">'+result.length+' kết quả cho “'+esc(query)+'”</p></div><div class="view-options">'+maskControl()+'</div>'+grid(result);return;}
    $('#content').innerHTML=page==='home'?overview():page==='notation'?notationPage():page==='timer'?timerPage():listPage();
  }
  function go(id){if(!nav.some(n=>n[0]===id))id='home';page=id;query='';$('#search').value='';$('#sidebar').classList.remove('open');if(location.hash!=='#'+id)location.hash=id;render();window.scrollTo(0,0);}
  function currentState(){
    const tokens=current.alg?current.alg.split(/\s+/):[];
    return Cube.run(Cube.run(Cube.solved,Cube.inv(current.alg||'')),tokens.slice(0,step).join(' '));
  }
  function viewer(state){
    return '<div class="cube-viewer"><div class="cube-viewport" tabindex="0" role="group" aria-label="Khối 3D, kéo hoặc dùng phím mũi tên để xoay">'+window.Cube3D.render(paint(current,state,step),yaw,pitch)+'</div><div class="cube-hint">Kéo để xoay khối</div>'+maskControl()+'<button class="small-button" data-view-reset>Góc nhìn mặc định</button></div>';
  }
  function refreshViewer(){
    const view=$('.cube-viewport');
    if(view&&current)view.innerHTML=window.Cube3D.render(paint(current,currentState(),step),yaw,pitch);
  }
  function show(id){current=byId.get(id);if(!current)return;step=0;yaw=-35;pitch=27;drawDetail();if(!$('#detail').open)$('#detail').showModal();}
  function drawDetail(){
    const c=current, tokens=c.alg?c.alg.split(/\s+/):[];
    const state=currentState();
    $('#detailBody').innerHTML='<div class="detail-inner"><div class="detail-head"><div><span class="tag">'+esc(c.type)+'</span><h2>'+esc(c.name)+'</h2></div><button class="icon-button" data-close aria-label="Đóng">✕</button></div>'+
      '<div class="detail-layout"><div class="detail-diagram">'+diagram(c)+'</div><div class="net-wrap">'+viewer(state)+'</div></div>'+
      '<p class="detail-note">'+esc(c.note||'Giữ khối với mặt vàng ở trên. Xoay U để khớp hình nhận dạng rồi thực hiện chuỗi. Kéo khối bên phải để quan sát từ các phía.')+'</p>'+
      (tokens.length?'<div class="moves">'+tokens.map((t,i)=>'<button class="move '+(i===step-1?'current':'')+'" data-step="'+(i+1)+'">'+esc(t)+'</button>').join('')+'</div><div class="step-controls"><button class="small-button" data-step="'+Math.max(0,step-1)+'" '+(step===0?'disabled':'')+'>←</button><span>'+step+' / '+tokens.length+'</span><button class="small-button" data-step="'+Math.min(tokens.length,step+1)+'" '+(step===tokens.length?'disabled':'')+'>→</button><button class="small-button" data-step="0">Đặt lại</button></div>':'')+
      '<div class="actions">'+(c.alg?'<button class="primary" data-copy>Chép công thức</button>':'')+'<button class="secondary" data-learn>'+(learned.has(c.id)?'✓ Đã học':'Đánh dấu đã học')+'</button><button class="secondary" data-save="'+c.id+'">'+(saved.has(c.id)?'★ Đã lưu':'☆ Lưu')+'</button></div></div>';
  }
  function newScramble(){const f=['R','L','U','D','F','B'],s=['','2',"'"];let a=[],last='';for(let i=0;i<20;i++){let x;do{x=f[Math.floor(Math.random()*6)]}while(x===last);a.push(x+s[Math.floor(Math.random()*3)]);last=x;}return a.join(' ');}
  function fmt(ms){let n=Math.floor(ms/10),sec=Math.floor(n/100),cs=String(n%100).padStart(2,'0');return (sec>=60?Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0'):sec)+'.'+cs;}
  function timerPage(){
    if(!scramble)scramble=newScramble();
    const best=times.length?Math.min(...times):null,avg=times.length>=5?times.slice(-5).reduce((a,b)=>a+b,0)/5:null;
    return '<div class="page-intro"><h1 class="page-title">Luyện tập</h1><p class="intro">Tạo chuỗi xáo trộn và bấm giờ luyện giải 3×3.</p></div><section class="panel center"><span class="tag">Xáo trộn 3×3</span><p class="scramble">'+esc(scramble)+'</p><button class="secondary" data-scramble '+(running?'disabled':'')+'>Chuỗi mới</button><div class="timer" id="timerDisplay">'+fmt(running?performance.now()-clockStart:0)+'</div><button class="primary" data-timer>'+(running?'Dừng':'Bắt đầu')+'</button><p>Hoặc nhấn phím cách để bắt đầu và dừng.</p></section><section class="panel"><h2>Kết quả trên thiết bị</h2><p>Tốt nhất: '+(best===null?'—':fmt(best))+' · Trung bình 5 lần gần nhất: '+(avg===null?'—':fmt(avg))+'</p><div class="times">'+times.slice().reverse().slice(0,20).map((t,i)=>'<div class="time-row"><span>Lần '+(times.length-i)+'</span><strong>'+fmt(t)+'</strong></div>').join('')+'</div></section>';
  }
  function toggleTimer(){if(!running){running=true;clockStart=performance.now();interval=setInterval(()=>{let d=$('#timerDisplay');if(d)d.textContent=fmt(performance.now()-clockStart);},31);}else{let t=performance.now()-clockStart;running=false;clearInterval(interval);times.push(t);write('ca-times',times);scramble=newScramble();toast('Đã lưu thời gian '+fmt(t));}render();if(!running&&times.length)$('#timerDisplay').textContent=fmt(times.at(-1));}
  document.addEventListener('click',async e=>{
    let b=e.target.closest('button');if(!b)return;const d=b.dataset;
    if(d.page){go(d.page);return;}
    if(d.filter){filter=d.filter;render();return;}
    if(d.open){show(d.open);return;}
    if(d.save){saved.has(d.save)?saved.delete(d.save):saved.add(d.save);write('ca-saved',[...saved]);toast(saved.has(d.save)?'Đã lưu công thức':'Đã bỏ lưu');if($('#detail').open)drawDetail();else render();return;}
    if('close'in d){$('#detail').close();return;}
    if('viewReset'in d){yaw=-35;pitch=27;refreshViewer();return;}
    if(d.step!==undefined){step=Number(d.step);drawDetail();return;}
    if('learn'in d&&current){learned.has(current.id)?learned.delete(current.id):learned.add(current.id);write('ca-learned',[...learned]);drawDetail();navigation();return;}
    if('copy'in d&&current){try{await navigator.clipboard.writeText(current.alg);toast('Đã chép công thức');}catch{toast('Không thể chép tự động. Hãy chọn văn bản công thức.');}return;}
    if('scramble'in d&&!running){scramble=newScramble();render();return;}
    if('timer'in d){toggleTimer();return;}
  });
  $('#search').addEventListener('input',e=>{query=e.target.value.trim();render();});
  document.addEventListener('change',e=>{
    if(!e.target.matches?.('[data-mask]'))return;
    maskEnabled=e.target.checked;write('ca-mask',maskEnabled);render();
    if($('#detail').open)drawDetail();
  });
  $('#menuButton').addEventListener('click',()=>$('#sidebar').classList.toggle('open'));
  document.addEventListener('pointerdown',e=>{
    const view=e.target.closest('.cube-viewport');if(!view)return;
    drag={id:e.pointerId,x:e.clientX,y:e.clientY};view.setPointerCapture?.(e.pointerId);e.preventDefault();
  });
  document.addEventListener('pointermove',e=>{
    if(!drag||drag.id!==e.pointerId)return;
    yaw+=(e.clientX-drag.x)*.65;pitch=Math.max(-85,Math.min(85,pitch+(e.clientY-drag.y)*.65));
    drag.x=e.clientX;drag.y=e.clientY;refreshViewer();
  });
  for(const event of ['pointerup','pointercancel'])document.addEventListener(event,e=>{if(drag?.id===e.pointerId)drag=null;});
  document.addEventListener('keydown',e=>{if(e.key==='/'&&!['INPUT','TEXTAREA'].includes(document.activeElement.tagName)&&!$('#detail').open){e.preventDefault();$('#search').focus();}
    if(e.target?.closest?.('.cube-viewport')&&['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)){
      e.preventDefault();yaw+=e.key==='ArrowLeft'?-12:e.key==='ArrowRight'?12:0;
      pitch=Math.max(-85,Math.min(85,pitch+(e.key==='ArrowUp'?-12:e.key==='ArrowDown'?12:0)));refreshViewer();return;
    }
    if(e.code==='Space'&&page==='timer'&&!query&&!$('#detail').open&&!['INPUT','BUTTON','TEXTAREA'].includes(document.activeElement.tagName)&&!e.repeat){e.preventDefault();toggleTimer();}});
  window.addEventListener('hashchange',()=>{let id=location.hash.slice(1);if(nav.some(n=>n[0]===id)&&id!==page){page=id;query='';$('#search').value='';render();}});
  let initial=location.hash.slice(1);if(nav.some(n=>n[0]===initial))page=initial;render();
})();
