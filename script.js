// =====================================================
//  EDITE SÓ ESTA PARTE
// =====================================================
const PERFIL = {
  usuario: "taynagoes.web",
  bio: "Sites e páginas para o seu negócio aparecer na internet.",
};

// url vazia ("") = o botão aparece como "Em breve".
// Para remover um botão, apague o bloco { ... } dele.
const LINKS = [
  {
    titulo: "WhatsApp",
    descricao: "Peça seu orçamento",
    url: "https://wa.me/5518988071968",
    mensagem: "Olá, Tayna! Vim pelo seu Instagram e quero um orçamento.", // texto já digitado na conversa
    icone: "whatsapp",
    principal: true, // botão em destaque
  },
  {
    titulo: "Portfólio",
    descricao: "Veja meus projetos",
    url: "https://taynagoes.com",
    icone: "site",
  },
  {
    titulo: "Instagram",
    descricao: "@taynagoes.web",
    url: "https://www.instagram.com/taynagoes.web/",
    icone: "instagram",
  },
];

// =====================================================
//  Daqui para baixo não precisa mexer
// =====================================================
const ICONES = {
  whatsapp: '<path d="M4 20l1.3-3.9A8 8 0 1 1 8 18.7L4 20Z"/><path d="M9 9c0 3 3 6 6 6l1-1.500-2-1-1 1c-1-.5-2-1.500-2.500-2.500l1-1-1-2L9 9Z"/>',
  site: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
  instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.500 6.500h.01"/>',
  codigo: '<path d="m8 7-5 5 5 5m8-10 5 5-5 5M14 4l-4 16"/>',
  email: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
};

const $ = (id) => document.getElementById(id);

function montarPerfil() {
  $("bio").textContent = PERFIL.bio;
  $("arroba").textContent = "@" + PERFIL.usuario;
  $("arroba").href = `https://www.instagram.com/${PERFIL.usuario}/`;
}

function criarElemento(tag, classe, texto) {
  const el = document.createElement(tag);
  el.className = classe;
  if (texto) el.textContent = texto;
  return el;
}

const poucoMovimento = window.matchMedia("(prefers-reduced-motion: reduce)");

function adicionarEfeitos(botao) {
  // posição do mouse ou do dedo dentro do botão
  const posicao = (evento) => {
    const area = botao.getBoundingClientRect();
    return [evento.clientX - area.left, evento.clientY - area.top];
  };

  botao.addEventListener("pointermove", (evento) => {
    const [x, y] = posicao(evento);
    botao.style.setProperty("--x", `${x}px`);
    botao.style.setProperty("--y", `${y}px`);
  });

  botao.addEventListener("pointerdown", (evento) => {
    if (poucoMovimento.matches) return;
    const [x, y] = posicao(evento);
    const toque = criarElemento("span", "toque");
    toque.style.left = `${x}px`;
    toque.style.top = `${y}px`;
    toque.addEventListener("animationend", () => toque.remove());
    botao.append(toque);
  });
}

function montarLinks() {
  LINKS.forEach((link, i) => {
    const ativo = Boolean(link.url);
    const botao = criarElemento(ativo ? "a" : "div", "link");

    if (ativo) {
      botao.href = link.mensagem
        ? `${link.url}?text=${encodeURIComponent(link.mensagem)}`
        : link.url;
      adicionarEfeitos(botao);
      if (link.url.startsWith("http")) {
        botao.target = "_blank";
        botao.rel = "noopener";
      }
      if (link.principal) botao.classList.add("principal");
    } else {
      botao.classList.add("em-breve");
    }

    const icone = criarElemento("span", "icone");
    icone.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONES[link.icone] || ICONES.site}</svg>`;

    const texto = criarElemento("span", "texto");
    texto.append(
      criarElemento("strong", "", link.titulo),
      criarElemento("small", "", ativo ? link.descricao : "Em breve")
    );

    botao.append(icone, texto);

    if (ativo) {
      const seta = criarElemento("span", "seta", "→");
      seta.setAttribute("aria-hidden", "true");
      botao.append(seta);
    }

    const item = document.createElement("li");
    item.style.animationDelay = `${0.75 + i * 0.1}s`;
    item.append(botao);
    $("links").append(item);
  });
}

let tempoAviso;
function avisar(mensagem) {
  const aviso = $("aviso");
  aviso.textContent = mensagem;
  aviso.classList.add("visivel");
  clearTimeout(tempoAviso);
  tempoAviso = setTimeout(() => aviso.classList.remove("visivel"), 2500);
}

async function compartilhar() {
  const url = window.location.href;
  try {
    if (navigator.share) {
      await navigator.share({ title: document.title, url });
    } else {
      await navigator.clipboard.writeText(url);
      avisar("Link copiado!");
    }
  } catch (erro) {
    if (erro.name !== "AbortError") avisar("Não deu para compartilhar. Copie o endereço da página.");
  }
}

// faz o efeito de "apertar" funcionar no iPhone
document.addEventListener("touchstart", () => {}, { passive: true });

montarPerfil();
montarLinks();
$("ano").textContent = new Date().getFullYear();
$("compartilhar").addEventListener("click", compartilhar);
