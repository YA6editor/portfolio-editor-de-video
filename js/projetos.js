// ============================================================
//  SEUS PROJETOS (aparecem na versão em português E em inglês)
//  Cada bloco { ... } é um vídeo que aparece na seção "Trabalhos".
//  Para adicionar um vídeo, copie um bloco, cole embaixo e troque os textos.
//  Não esqueça da vírgula entre um bloco e outro.
//
//  titulo     -> nome do vídeo em português
//  titulo_en  -> nome do vídeo em inglês
//  categoria  -> precisa ser uma destas: "YouTube", "Reels" ou "TikTok"
//                (escreva sempre em português; o site traduz sozinho na versão em inglês)
//  cliente    -> para quem foi feito, em português
//  cliente_en -> para quem foi feito, em inglês
//  duracao    -> duração do vídeo, ex: "12:40"
//  link       -> link do vídeo (YouTube, Vimeo, Drive...)
//  capa       -> (opcional) imagem da thumb, salva na pasta imagens, ex: "imagens/onimusha.png"
//                sem capa, o card mostra um fundo colorido
// ============================================================

const PROJETOS = [
  { titulo: "Gameplay de Onimusha",       titulo_en: "Onimusha gameplay",
    categoria: "YouTube",     cliente: "Canal de Games",    cliente_en: "Gaming channel",     duracao: "30:29", link: "https://www.youtube.com/watch?v=5npzHvPc2hM",
    capa: "imagens/onimusha.png" },

  { titulo: "Gameplay de Champions Return to Arms", titulo_en: "Champions Return to Arms Gameplay",
    categoria: "YouTube", cliente: "Canal de Games", cliente_en: "Gaming channel",    duracao: "22:09",  link: "https://www.youtube.com/watch?v=gGGR3QAqy1Y&t=18s",
    capa: "imagens/champions.png" },

  { titulo: "Evento Revoada Mineira",      titulo_en: "Revoada Mineira event",
    categoria: "Reels",      cliente: "Eventos", cliente_en: "Events",   duracao: "00:38",  link: "https://www.instagram.com/reel/DgYVmc0Bcyx/?avpt=Z2IxdzM4MmVsZnYx",
    capa: "imagens/revoada.jpeg" },

  { titulo: "Evento Revoada Mineira",      titulo_en: "Revoada Mineira event",
    categoria: "Reels",      cliente: "Eventos", cliente_en: "Events",   duracao: "00:15",  link: "https://www.instagram.com/reel/DhEGAznTWlz/?knvt=dmx3YmpnZWw3d3Vx",
    capa: "imagens/revoada 2.jpeg" },

  { titulo: "Por que Black nunca teve continuação ?",      titulo_en: "Why Black never had a sequel?",
    categoria: "TikTok",      cliente: "Shorts", cliente_en: "Shorts",   duracao: "00:58",  link: "https://www.tiktok.com/@ya6retrocesso/video/7675829825856146709?is_from_webapp=1&sender_device=pc",
    capa: "imagens/Black.jpg" },

];
