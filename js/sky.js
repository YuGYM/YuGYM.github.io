(() => {
  const sky = document.querySelector("#profile-details");
  const canvas = sky.querySelector("canvas");
  const ctx = canvas.getContext("2d");
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const stacked = matchMedia("(max-width: 999px)");
  const CORE = "core";
  const CORE_X = .5, CORE_Y = .86;

  // Lines inside each constellation. Names match the skill buttons.
  const shapes = {
    ia: { color: "110,168,255", links: [[CORE,"Sitemap"],[CORE,"User Flows"],["Sitemap","User Flows"],["Sitemap","Feature Benchmarking"]] },
    ux: { color: "157,125,255", links: [[CORE,"Wireframe"],["Wireframe","Responsive Design"],[CORE,"Prototype"],["Prototype","Localization Design"],["Wireframe","Prototype"]] },
    ds: { color: "206,139,255", links: [[CORE,"Design Tokens"],[CORE,"Component Library"],[CORE,"Design QA"],["Design Tokens","Component Library"],["Component Library","Design QA"]] }
  };
  // Relationships between constellations, revealed only for the active skill.
  const bridges = [["User Flows","Wireframe"],["Sitemap","Localization Design"],["Design Tokens","Responsive Design"],
    ["Component Library","Prototype"],["Design QA","Responsive Design"],["Feature Benchmarking","Wireframe"]];

  const skills = new Map();
  const groups = [...sky.querySelectorAll(".constellation")].map((element, g) => {
    const group = { element, map: element.querySelector(".constellation-map"), ...shapes[element.dataset.group] };
    group.core = { phase: g*2.1 };
    group.nodes = [...group.map.querySelectorAll("li")].map((li, i) => {
      const button = li.querySelector("button");
      const node = { li, button, group, name: button.textContent.trim(), phase: g*5 + i*4 };
      skills.set(node.name, node);
      return node;
    });
    group.lines = group.links.map(pair => pair.map(name => name === CORE ? group.core : skills.get(name)));
    return group;
  });
  const crossings = bridges.map(pair => pair.map(name => skills.get(name)));

  let active = null, selected = null, hoveredGroup = null;
  let frame, visible = false, dx = 0, dy = 0;

  function highlight(node) {
    active = node;
    skills.forEach(other => other.li.classList.toggle("muted", Boolean(node) && other.group !== node.group &&
      !crossings.some(pair => pair.includes(node) && pair.includes(other))));
    if (still.matches) draw(0);
  }
  function select(node) {
    selected = node;
    skills.forEach(other => other.button.setAttribute("aria-pressed", String(other === node)));
    highlight(node);
  }
  skills.forEach(node => {
    const { button } = node;
    button.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") highlight(node); });
    button.addEventListener("pointerleave", () => highlight(selected));
    button.addEventListener("focus", () => highlight(node));
    button.addEventListener("blur", () => highlight(selected));
    button.addEventListener("click", () => select(selected === node ? null : node));
  });
  groups.forEach(group => {
    group.element.addEventListener("pointerenter", () => { hoveredGroup = group; if (still.matches) draw(0); });
    group.element.addEventListener("pointerleave", () => { hoveredGroup = null; if (still.matches) draw(0); });
  });
  sky.addEventListener("click", e => { if (!e.target.closest("button, a")) select(null); });
  sky.addEventListener("keydown", e => { if (e.key === "Escape") select(null); });
  sky.addEventListener("pointermove", e => {
    if (e.pointerType !== "mouse" || still.matches) return;
    dx = (e.clientX / innerWidth - .5)*12;
    dy = (e.clientY / innerHeight - .5)*12;
  });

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
      stars.fillStyle = "rgba(193,211,255,"+(.1+r*.55)+")";
      stars.beginPath();
      stars.arc(x,y,.34+r*.8,0,Math.PI*2);
      stars.fill();
      if (i%211 === 0) {
        stars.fillStyle = "#d5ddff80";
        stars.fillRect(x-3,y,6,.8);
        stars.fillRect(x,y-4,.8,8);
      }
    }
    const origin = sky.getBoundingClientRect();
    groups.forEach(group => {
      const box = group.map.getBoundingClientRect();
      const left = box.left-origin.left, top = box.top-origin.top;
      group.core.left = left+box.width*CORE_X;
      group.core.top = top+box.height*CORE_Y;
      group.nodes.forEach(node => {
        node.left = left+node.li.offsetLeft;
        node.top = top+node.li.offsetTop;
      });
    });
    draw(0);
  }

  function float(node, t, amount) {
    const ox = still.matches ? 0 : Math.sin(t*.6+node.phase)*amount*.6;
    const oy = still.matches ? 0 : Math.cos(t*.83+node.phase*2)*amount;
    node.x = node.left+ox;
    node.y = node.top+oy;
    if (node.li) node.li.style.transform = `translate(${ox}px,${oy}px)`;
  }
  function glow(x, y, radius, color, alpha) {
    const fill = ctx.createRadialGradient(x,y,0,x,y,radius);
    fill.addColorStop(0,`rgba(${color},${alpha})`);
    fill.addColorStop(.3,`rgba(${color},${alpha*.32})`);
    fill.addColorStop(1,`rgba(${color},0)`);
    ctx.fillStyle = fill;
    ctx.fillRect(x-radius,y-radius,radius*2,radius*2);
  }
  function dot(x, y, radius) {
    ctx.fillStyle = "#fff";
    ctx.beginPath();
    ctx.arc(x,y,radius,0,Math.PI*2);
    ctx.fill();
  }
  function coreStar({x, y}, color, lit, t) {
    const pulse = still.matches ? 1 : 1+Math.sin(t*1.1+x)*.05;
    glow(x,y,(lit ? 104 : 88)*pulse,color,lit ? .95 : .8);
    // Four tapered rays make the core read as the brightest star.
    [[62,1.7],[1.7,46]].forEach(([rx,ry]) => {
      ctx.fillStyle = `rgba(${color},.75)`;
      ctx.beginPath();
      ctx.moveTo(x-rx*pulse,y);
      ctx.quadraticCurveTo(x,y,x,y-ry*pulse);
      ctx.quadraticCurveTo(x,y,x+rx*pulse,y);
      ctx.quadraticCurveTo(x,y,x,y+ry*pulse);
      ctx.quadraticCurveTo(x,y,x-rx*pulse,y);
      ctx.fill();
      ctx.fillRect(x-rx*.6,y-Math.min(ry,.6),rx*1.2,Math.min(ry,.6)*2);
    });
    dot(x,y,9);
  }

  function draw(t) {
    const w = sky.clientWidth, h = sky.clientHeight;
    ctx.clearRect(0,0,w,h);
    ctx.drawImage(dust,still.matches ? 0 : dx,still.matches ? 0 : dy,w,h);
    groups.forEach(group => {
      float(group.core,t,2);
      group.nodes.forEach(node => float(node,t,4));
    });
    if (active && !stacked.matches) {
      ctx.setLineDash([3,6]);
      ctx.strokeStyle = "#dbe6ffcc";
      ctx.lineWidth = 1.2;
      crossings.filter(pair => pair.includes(active)).forEach(pair => {
        const [a,b] = [...pair].sort((m,n) => m.x-n.x);
        // Arrive on the side without a label so the curve never covers text.
        const arrive = b.li.dataset.side === "top" ? 80 : -90;
        ctx.beginPath();
        ctx.moveTo(a.x,a.y);
        ctx.bezierCurveTo(a.x+20,a.y+70,b.x-60,b.y+arrive,b.x,b.y);
        ctx.stroke();
      });
      ctx.setLineDash([]);
    }
    groups.forEach(group => {
      const lit = active ? active.group === group : hoveredGroup === group;
      const dim = active && !lit;
      ctx.lineWidth = lit ? 1.6 : 1.2;
      group.lines.forEach(([a,b],i) => {
        ctx.strokeStyle = `rgba(${group.color},${lit ? .95 : dim ? .22 : .55})`;
        ctx.beginPath();
        ctx.moveTo(a.x,a.y);
        ctx.lineTo(b.x,b.y);
        ctx.stroke();
        const p = (t*.32+i*.933+group.core.phase)%5;
        if (p<1 && !still.matches && !dim) {
          const x = a.x+(b.x-a.x)*p, y = a.y+(b.y-a.y)*p;
          glow(x,y,8,"190,220,255",.8);
          dot(x,y,1.6);
        }
      });
      group.nodes.forEach(node => {
        const on = node === active;
        glow(node.x,node.y,on ? 30 : 20,group.color,on ? 1 : .85);
        dot(node.x,node.y,on ? 5 : 3.6);
      });
      coreStar(group.core,group.color,lit,t);
    });
  }
  function animate(ms) {
    draw(ms/1000);
    frame = requestAnimationFrame(animate);
  }
  function sync() {
    cancelAnimationFrame(frame);
    if (visible && !still.matches) frame = requestAnimationFrame(animate);
    else draw(0);
  }
  layout();
  new ResizeObserver(layout).observe(sky);
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); }).observe(sky);
  still.onchange = sync;
})();
