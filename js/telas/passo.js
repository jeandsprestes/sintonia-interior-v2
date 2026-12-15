// T07 · Seu passo de agora: duas opções do tamanho do dia (regra fixa de 7.7), começar com um toque.

import { h, iconeEl, botaoPrincipal, botaoLink, idUnico, plural } from "../ui.js";
import { checkinRecente, passoDeAgora, lembrarEscolha } from "../regras.js";
import { pratica as praticaPorId, nomeDaDimensao } from "../conteudo/praticas.js";
import { diaDaTrilha, trilhaPorId } from "../conteudo/trilha.js";
import { navegar, voltarPara, abrirLimite } from "../app.js";

export const moldura = { aba: null, navegacao: "hoje", barra: "interna", esquerda: "voltar", limite: "pilula", pai: "#/hoje" };

const PARA = { cansaco: "Para o cansaço", sobrecarga: "Para a sobrecarga", desconexao: "Para a desconexão" };
const EM = { 2: "em 1 ou 2 minutos", 5: "em uns 5 minutos", 10: "em 10 minutos ou mais" };

export function montar(el, ctx) {
  const checkin = checkinRecente();
  if (!checkin) {
    ctx.navegar("#/hoje", { substituir: true });
    return {};
  }
  if (!checkin.tempo) {
    ctx.navegar("#/hoje/tempo", { substituir: true });
    return {};
  }
  const celula = `${checkin.estado}-${checkin.tempo}`;
  const escolha = passoDeAgora(checkin.estado, checkin.tempo);
  const curto = checkin.tempo === 2;

  const cartoes = h("div.passo-cartoes");
  const raiz = h("div.coluna.passo-de-agora",
    h("p.rotulo", null, "SEU PASSO DE AGORA"),
    h("div.passo-contexto",
      h("p", null, `${PARA[checkin.estado]}, ${EM[checkin.tempo]}.`),
      botaoLink("Mudar", () => voltarPara("#/hoje"))),
    h("h1.titulo.passo-titulo", null, "Fique com a opção que parecer mais possível."),
    cartoes,
    h("p.passo-dificil", null, botaoLink("Hoje está difícil", () => abrirLimite()))
  );

  // O primeiro cartão (o dia da trilha ou a primeira prática sugerida) e o segundo.
  const [primeiro, segundo] = escolha.cartoes;
  cartoes.append(primeiro.trilha ? cartaoDaTrilha(primeiro.trilha, primeiro.versao, primeiro.trilhaId) : cartaoDaPratica(primeiro.pratica));
  let segundoEl = cartaoDaPratica(segundo.pratica);
  cartoes.append(segundoEl);

  const opcoes = escolha.opcoes ?? (escolha.trocarPor ? [segundo.pratica, escolha.trocarPor] : []);
  if (opcoes.length > 1) {
    let idx = 0;
    const trocar = botaoLink("", () => {
      idx = (idx + 1) % opcoes.length;
      const novo = cartaoDaPratica(opcoes[idx]);
      novo.classList.add("trocando");
      segundoEl.replaceWith(novo);
      segundoEl = novo;
      rotularTroca();
    });
    const rotularTroca = () => {
      const proxima = opcoes[(idx + 1) % opcoes.length];
      trocar.textContent = `Trocar por: ${praticaPorId(proxima)?.titulo ?? ""}`;
    };
    rotularTroca();
    cartoes.append(h("p.passo-trocar", null, trocar));
  }

  el.append(raiz);
  return {};

  function porQue(texto) {
    const id = idUnico("porque");
    const corpo = h("div.abre-fecha", { id }, h("div", null, h("p.porque-texto", null, texto)));
    const botao = h("button.link.link-porque", { type: "button", "aria-expanded": "false", "aria-controls": id }, "Por que funciona");
    botao.addEventListener("click", () => {
      const aberto = botao.getAttribute("aria-expanded") !== "true";
      botao.setAttribute("aria-expanded", String(aberto));
      corpo.classList.toggle("aberto", aberto);
    });
    return [botao, corpo];
  }

  function cartaoDaTrilha(n, versao, trilhaId = "voltar") {
    const tDef = trilhaPorId(trilhaId);
    const dia = diaDaTrilha(n, trilhaId);
    const idTitulo = idUnico("cartao");
    const minimo = dia.minimaMin ?? 1;
    const minutos = curto ? minimo : dia.tempo;
    const comVoz = Boolean(dia.audio && dia.audio.arquivo);
    const ir = (v) => navegar(`#/pratica/${tDef.prefixo}${n}?de=hoje&v=${v}`);
    return h("article.cartao.cartao-pratica", { "aria-labelledby": idTitulo },
      h("p.rotulo.cartao-pratica-dim", null, iconeEl("trilha", { tamanho: 18 }),
        h("span", null, `TRILHA · DIA ${n} DE 7${comVoz ? " · COM VOZ" : ""}`)),
      h("h2.titulo-cartao.cartao-pratica-titulo", { id: idTitulo }, dia.titulo),
      h("p.cartao-pratica-oque", null, dia.linha),
      ...porQue(dia.porque),
      botaoPrincipal(`Começar · ${minutos} min`, () => ir(curto ? "minima" : versao), {
        "aria-label": `Começar ${dia.titulo}, ${plural(minutos, "minuto", "minutos")}`
      }),
      curto ? null : h("p.cartao-pratica-minima", null, botaoLink(`Versão mínima · ${minimo} min`, () => ir("minima"), {
        "aria-label": `Versão mínima de ${dia.titulo}, ${plural(minimo, "minuto", "minutos")}`
      }))
    );
  }

  function cartaoDaPratica(id) {
    const p = praticaPorId(id);
    const idTitulo = idUnico("cartao");
    const minimo = p.minimaMin ?? 1;
    const comVoz = Boolean(p.audio && p.audio.arquivo);
    const ir = (v) => navegar(`#/pratica/${id}?de=hoje${v === "minima" ? "&v=minima" : ""}`);
    return h("article.cartao.cartao-pratica", { "aria-labelledby": idTitulo },
      h("p.rotulo.cartao-pratica-dim", null, iconeEl(p.dimensao, { tamanho: 18 }),
        h("span", null, `${String(nomeDaDimensao(p.dimensao)).toLocaleUpperCase("pt-BR")} · ${p.tempo} MIN${comVoz ? " · COM VOZ" : ""}`)),
      h("h2.titulo-cartao.cartao-pratica-titulo", { id: idTitulo }, p.titulo),
      h("p.cartao-pratica-oque", null, p.oQueE),
      ...porQue(p.porque),
      botaoPrincipal(`Começar · ${p.tempo} min`, () => { lembrarEscolha(celula, id); ir("completa"); }, {
        "aria-label": `Começar ${p.titulo}, ${plural(p.tempo, "minuto", "minutos")}`
      }),
      h("p.cartao-pratica-minima", null, botaoLink(`Versão mínima · ${minimo} min`, () => ir("minima"), {
        "aria-label": `Versão mínima de ${p.titulo}, ${plural(minimo, "minuto", "minutos")}`
      }))
    );
  }
}
