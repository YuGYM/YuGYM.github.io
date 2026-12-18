(() => {
  const sky = document.querySelector("#profile-details");
  const map = sky.querySelector(".capabilities");
  const canvas = sky.querySelector("canvas");
  const ctx = canvas.getContext("2d");
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const narrow = matchMedia("(max-width: 899px)");
  // Percent coordinates follow the existing skill list and tool list.
  const wide = [[48,45],[21,40],[10,62],[33,19],[32,67],[84,38],[12,84],[12,12],[87,78],[69,58],[76,14],[63,87],[47,88],
    [57,20],[95,20],[94,56],[41,9],[23,91],[53,68],[79,92]];
  const small = [[39,43],[42,16],[20,26],[75,24],[29,34],[68,81],[31,90],[29,5],[76,95],[52,64],[25,73],[72,72],[72,49],
    [71,38],[18,81],[47,98],[14,54],[36,57],[86,57],[83,7]];
  const baseLinks = [[7,1],[1,2],[1,3],[2,6],[3,4],[1,4],[4,0],[3,0],[0,12],[4,12],[0,13],[13,9],[13,12],[0,9],[9,10],[9,11],[10,11],[9,5],[5,14],[5,15],[5,8],[11,8],[0,16],[0,17],[12,18],[6,5]];
  const desktopLinks = [...baseLinks,[8,19],[7,3],[0,6]];
  const mobileLinks = [...baseLinks,[3,19],[7,19],[10,6]];
  const links = () => narrow.matches ? mobileLinks : desktopLinks;
  let active = -1, selected = -1, frame, visible = false, dx = 0, dy = 0;
  const nodes = [...map.querySelectorAll("li")].map((li,i) => {
    const button = document.createElement("button");
    button.type = "button";
    if (li.title) {
      button.setAttribute("aria-label",li.title);
      li.removeAttribute("role");
    }
    button.append(...li.childNodes);
    li.append(button);
    li.classList.toggle("core",[0,1,9].includes(i));
    button.setAttribute("aria-pressed","false");
    button.onpointerenter = e => { if (e.pointerType === "mouse") highlight(i); };
    button.onpointerleave = () => highlight(selected);
    button.onfocus = () => highlight(i);
    button.onblur = () => highlight(selected);
    button.onclick = () => select(selected === i ? -1 : i);
    return {li,button};
  });
  function select(i) {
    selected = i;
    nodes.forEach(({button},j) => button.setAttribute("aria-pressed",String(i === j)));
    highlight(i);
  }
  function highlight(i) {
    active = i;
    nodes.forEach(({li},j) => li.classList.toggle("muted",i >= 0 && i !== j &&
      !links().some(pair => pair.includes(i) && pair.includes(j))));
    if (still.matches) draw(0);
  }
  sky.addEventListener("click",e => { if (!e.target.closest("button")) select(-1); });
  sky.onkeydown = e => { if (e.key === "Escape") select(-1); };
  sky.onpointermove = e => {
    if (e.pointerType !== "mouse" || still.matches) return;
    dx = (e.clientX / innerWidth - .5)*12;
    dy = (e.clientY / innerHeight - .5)*12;
  };

  const dust = document.createElement("canvas");
  const stars = dust.getContext("2d");
  function layout() {
    const w = sky.clientWidth, h = sky.clientHeight;
    const scale = Math.min(devicePixelRatio,2);
    canvas.width = dust.width = w*scale;
    canvas.height = dust.height = h*scale;
    ctx.scale(scale,scale);
    stars.scale(scale,scale);
    const edge = bottom => Array.from({length:161},(_,i) => {
      const u = bottom ? 160-i : i;
      const t = u/160;
      const y = 34+19*Math.sin(t*6+bottom*3-1)+8*Math.cos(t*14+bottom)+3*Math.sin(u*.68)+2*Math.sin(u*2.4);
      return t*100+"% "+(bottom ? h-y : y)+"px";
    });
    sky.style.clipPath = "polygon("+[...edge(0),...edge(1)].join(",")+")";
    // Render the faint stellar band once per resize.
    stars.clearRect(0,0,w,h);
    for (let i=0;i<w*h/220;i++) {
      const x = Math.random()*w;
      const y = i%2 ? Math.random()*h : h*(.8-.47*x/w+(Math.random()-Math.random())*.33);
      const r = Math.random()**6;
      stars.fillStyle = "rgba(193,211,255,"+(.13+r*.65)+")";
      stars.beginPath();
      stars.arc(x,y,.34+r*.8,0,Math.PI*2);
      stars.fill();
      if (i%127 === 0) {
        stars.fillStyle = "#d5ddffac";
        stars.fillRect(x-3,y,6,.8);
        stars.fillRect(x,y-4,.8,8);
      }
    }
    nodes.forEach((node,i) => {
      const [x,y] = (narrow.matches ? small : wide)[i];
      node.left = x*map.clientWidth/100;
      node.top = y*map.clientHeight/100;
      node.anchor = i<13 ? (node.button.offsetHeight - parseFloat(getComputedStyle(node.button).lineHeight))/2 + (node.li.classList.contains("core") ? 6 : 0) : 0;
    });
    draw(0);
  }
  function draw(t) {
    const w = sky.clientWidth, h = sky.clientHeight;
    ctx.clearRect(0,0,w,h);
    ctx.drawImage(dust,still.matches ? 0 : dx,still.matches ? 0 : dy,w,h);
    ctx.save();
    ctx.translate(map.offsetLeft,map.offsetTop);
    nodes.forEach((n,i) => {
      n.x = n.left + (still.matches ? 0 : Math.sin(t*.6+i*4)*3);
      n.y = n.top + (still.matches ? 0 : Math.cos(t*.83+i*8)*5);
      n.li.style.left = n.x+"px";
      n.li.style.top = n.y+"px";
      n.y -= n.anchor;
    });
    links().forEach(([a,b],i) => {
      const start=nodes[a], end=nodes[b];
      const lit = active===a || active===b;
      ctx.strokeStyle = lit ? "#b8d4ff" : active<0 ? "#93afff66" : "#93afff1c";
      ctx.beginPath();
      ctx.moveTo(start.x,start.y);
      ctx.lineTo(end.x,end.y);
      ctx.stroke();
      const p = (t*.32+i*.733)%5;
      if (p<1 && !still.matches && (active<0 || lit)) {
        ctx.fillStyle="#e1faff";
        ctx.shadowColor="#76acff";
        ctx.shadowBlur=7;
        ctx.beginPath();
        ctx.arc(start.x+(end.x-start.x)*p,start.y+(end.y-start.y)*p,1.7,0,7);
        ctx.fill();
        ctx.shadowBlur=0;
      }
    });
    ctx.restore();
  }
  function animate(ms) {
    draw(ms/1000);
    frame=requestAnimationFrame(animate);
  }
  function sync() {
    cancelAnimationFrame(frame);
    if (visible && !still.matches) frame=requestAnimationFrame(animate);
    else draw(0);
  }
  layout();
  new ResizeObserver(layout).observe(sky);
  new IntersectionObserver(([entry]) => { visible=entry.isIntersecting; sync(); }).observe(sky);
  still.onchange=sync;
})();
