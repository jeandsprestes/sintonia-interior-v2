// Tela de Pílula do Autoconhecimento (#/pilula/:id): vídeo curto (quando disponível em video/)
// acompanhado da leitura completa offline, do lembrete "Leve com você" e de um passo prático ligado ao tema.

import { h, botaoPrincipal, botaoLink, idUnico } from "../ui.js";
import { pilula } from "../conteudo/pilulas.js";
import { marcarPilulaVista } from "../regras.js";
import { navegar } from "../app.js";

export const moldura = {
  aba: null,
  navegacao: "praticas",
  barra: "interna",
  esquerda: "voltar",
  limite: "icone",
  pai: "#/praticas?modo=pilulas"
};

function rotaDaPratica(id) {
  if (id === "DESC") return "#/descarregar?de=praticas";
  if (id === "EXP") return "#/experimento?de=praticas";
  if (id === "RESP") return "#/praticas?respirar=1";
  return `#/praticas/${id}`;
}

export function montar(el, ctx) {
  const p = pilula(ctx.params.id);
  if (!p) {
    ctx.navegar("#/praticas?modo=pilulas", { substituir: true });
    return {};
  }
  marcarPilulaVista(p.id);

  const idLeve = idUnico("pilula-leve");
  const temVideo = Boolean(p.video && p.video.arquivo);
  let blocoVideo = null;

  if (temVideo) {
    const aviso = h("p.apoio.pilula-video-aviso", { hidden: true }, "Vídeo indisponível sem internet. O texto completo está logo abaixo.");
    const video = h("video.pilula-video", {
      controls: true,
      playsinline: true,
      preload: "metadata",
      poster: p.video.poster ?? undefined,
      src: p.video.arquivo
    });
    video.addEventListener("error", () => {
      video.hidden = true;
      aviso.hidden = false;
    });
    blocoVideo = h("div.pilula-midia", null, video, aviso);
  }

  el.append(h("article.coluna.pilula-tela",
    h("p.rotulo.pilula-rotulo", null, `PÍLULA ${p.numero} · ${p.tema.toLocaleUpperCase("pt-BR")} · ${p.duracao.toLocaleUpperCase("pt-BR")}`),
    h("h1.titulo", null, p.titulo),
    h("p.lede.pilula-resumo", null, p.resumo),
    blocoVideo,
    h("div.pilula-texto", null, ...p.texto.map((par) => h("p.texto", null, par))),
    p.leveComVoce ? h("aside.bloco-papel.pilula-leve", { "aria-labelledby": idLeve },
      h("p.rotulo", { id: idLeve }, "LEVE COM VOCÊ"),
      h("p.texto", null, p.leveComVoce)) : null,
    p.praticaId ? h("div.pilula-acoes", null,
      botaoPrincipal(`Experimentar: ${p.praticaTexto}`, () => navegar(rotaDaPratica(p.praticaId))),
      botaoLink("Voltar às Pílulas", () => navegar("#/praticas?modo=pilulas"))) : null
  ));

  return {};
}
