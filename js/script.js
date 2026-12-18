{
  // Idioma da página: <html lang="en"> no en.html, <html lang="pt-BR"> no index.html
  const en = document.documentElement.lang.startsWith("en");
  const cats = ["Todos","YouTube","Reels","TikTok"];
  const nome = en ? {Todos:"All",YouTube:"YouTube",Reels:"Reels",TikTok:"TikTok",Publicidade:"Ads",Eventos:"Events"}
                  : {Todos:"Todos",YouTube:"YouTube",Reels:"Reels",TikTok:"TikTok",Publicidade:"Publicidade",Eventos:"Eventos"};
  const col = {YouTube:"var(--rosa)",Reels:"var(--roxo)",TikTok:"var(--amarelo)",Publicidade:"var(--lilas)",Eventos:"var(--amarelo)"};
  const grad = {YouTube:"#ff4fa3,#6e1747",Reels:"#a66bff,#3a1d6e",TikTok:"#ffd23f,#8a3a6e",Publicidade:"#e4a8ff,#5a2b7e",Eventos:"#ffd23f,#8a3a6e"};
  // A lista de vídeos fica em js/projetos.js
  const work = PROJETOS.map(p => ({
    t: en ? (p.titulo_en || p.titulo) : p.titulo,
    who: en ? (p.cliente_en || p.cliente) : p.cliente,
    c: p.categoria, d: p.duracao, url: p.link, capa: p.capa
  }));
  const fl = document.getElementById("filters"), gr = document.getElementById("grid");
  let cur = "Todos";
  const draw = () => {
    fl.innerHTML = cats.map(c => `<button type="button" id="f-${c}" data-k="${c}" aria-pressed="${c===cur}">${nome[c]}</button>`).join("");
    gr.innerHTML = work.filter(w => cur==="Todos" || w.c===cur).map(w => `
      <a class="card" href="${w.url}">
        <div class="thumb" style="background:${w.capa ? `url('${w.capa}') center/cover` : `linear-gradient(135deg,${grad[w.c]})`}"><span class="play"></span><span class="dur">${w.d}</span></div>
        <div class="txt"><span class="kind" style="color:${col[w.c]}">${nome[w.c]}</span><h3>${w.t}</h3><p>${w.who}</p></div>
      </a>`).join("");
  };
  fl.addEventListener("click", e => { const b = e.target.closest("button"); if (b) { cur = b.dataset.k; draw(); } });
  draw();

  const tc = document.getElementById("tc");
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let f = 84*24+12;
  if (!still) setInterval(() => { f++; const s = Math.floor(f/24), p = n => String(n).padStart(2,"0");
    tc.textContent = `00:${p(Math.floor(s/60)%60)}:${p(s%60)}:${p(f%24)}`; }, 1000/24);
}
