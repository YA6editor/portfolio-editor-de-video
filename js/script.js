{
  const cats = ["Todos","YouTube","Reels","Publicidade","Eventos"];
  const col = {YouTube:"var(--coral)",Reels:"var(--sky)",Publicidade:"var(--lilac)",Eventos:"var(--sand)"};
  const grad = {YouTube:"#ff6b4a,#7a2a3c",Reels:"#5ec8f2,#2b3c6e",Publicidade:"#b79cff,#3a2b5e",Eventos:"#f2c879,#7a4a2b"};
  // A lista de vídeos fica em js/projetos.js
  const work = PROJETOS.map(p => ({t:p.titulo, c:p.categoria, who:p.cliente, d:p.duracao, url:p.link}));
  const fl = document.getElementById("filters"), gr = document.getElementById("grid");
  let cur = "Todos";
  const draw = () => {
    fl.innerHTML = cats.map(c => `<button type="button" id="f-${c}" aria-pressed="${c===cur}">${c}</button>`).join("");
    gr.innerHTML = work.filter(w => cur==="Todos" || w.c===cur).map(w => `
      <a class="card" href="${w.url}">
        <div class="thumb" style="background:linear-gradient(135deg,${grad[w.c]})"><span class="play"></span><span class="dur">${w.d}</span></div>
        <div class="txt"><span class="kind" style="color:${col[w.c]}">${w.c}</span><h3>${w.t}</h3><p>${w.who}</p></div>
      </a>`).join("");
  };
  fl.addEventListener("click", e => { const b = e.target.closest("button"); if (b) { cur = b.textContent; draw(); } });
  draw();

  const tc = document.getElementById("tc");
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let f = 84*24+12;
  if (!still) setInterval(() => { f++; const s = Math.floor(f/24), p = n => String(n).padStart(2,"0");
    tc.textContent = `00:${p(Math.floor(s/60)%60)}:${p(s%60)}:${p(f%24)}`; }, 1000/24);
}
