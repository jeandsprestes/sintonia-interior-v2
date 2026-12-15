/*
  Conteúdo: a trilha de 7 dias "Voltar para mim" (especificação, 6.5), no formato de 7.8.
  Os passos usam o mesmo formato das práticas (ver o topo de praticas.js).

  EXPORTS
    TRILHA                   { nome: "Voltar para mim", dias: 7 }
    FASES                    as três fases, na ordem:
                             { id, nome, rotulo, icone, frase, dias: [n] }
                             rotulo aparece no caminho de T13; frase, na abertura do primeiro dia da fase (T14);
                             icone é o nome do ícone em desenhos.js (as ondas são "emocoes", o ramo é "corpo",
                             a lótus é "espirito").
    DIAS                     os 7 dias, na ordem 1 a 7.
    diaDaTrilha(n)           o dia n (1 a 7, número, "3" ou "T3") ou null.
    faseDoDia(n)             a fase do dia n ou null.
    fraseDoCuidado(cuidado, { pastilhas })  o cartão do cuidado possível (regra de escrita do Dia 6).

  DIA
    {
      id: "T1", n: 1,
      titulo: string,
      fase: "perceber" | "compreender" | "escolher",
      dimensao: "corpo" | "emocoes" | "mente" | "espirito" | null   (Dia 3: null, as quatro dimensões)
      tempo: 5,                       minutos da completa
      minimaMin: 1 | 2,               minutos da mínima (no Dia 7, 2)
      linha: string,                  a linha do dia; faz o papel do "o que é" das práticas
      perguntaAntes?: { texto, sim, nao }   só no Dia 1 (a régua antes do primeiro passo)
      porque: string,
      tom: { pratico: { abre, fecha }, espiritual: { abre, fecha } },
      completa: [passo],
      minima: [passo],
      palavra: string,                a chave da resposta que vira pétala em Olhar o caminho (T15)
      guarda: [string],               as chaves das respostas que o dia guarda (7.6)
      linksNoFecho: [{ texto, destino, se? }],
      audio: null
    }

  RESPOSTAS DE CADA DIA (as chaves de guarda)
    Dia 1  antes, depois (da régua, se mediu), palavra
    Dia 2  palavras (lista), maisForte, lugares (lista)
    Dia 3  corpo, emocoes, mente, espirito (cada uma de 0 a 3: "Quase nenhum" é 0, "Bastante" é 3; no
           desenho do mapa, valor + 1 contornos), dimensao (o nome: "Corpo", "Emoções", "Mente", "Espírito")
    Dia 4  travas (lista), principal, menorVersao
    Dia 5  momento, coisas (lista, vai para fazBem.coisas), musica (fazBem.musica), frase (fazBem.frase), escolha
    Dia 6  gesto, momento, minima (viram cuidadoPossivel)
    Dia 7  percebeu, palavra, mapa2 ({ corpo, emocoes, mente, espirito }, se refez o mapa)
    Nas mínimas, a escolha única grava direto na chave de palavra (Dia 2 maisForte, Dia 4 principal,
    Dia 5 escolha), então a pétala sempre tem de onde vir.

  CHAVES CALCULADAS (não são respostas; quem preenche é a tela)
    Dia 3  {pratica} e {praticaId}: a prática sugerida para a dimensão escolhida (6.5, "Regra da sugestão":
           a primeira daquela dimensão, de P01 a P18, que a pessoa ainda não fez; se já fez todas, a primeira).
    Dia 6  {dia3.dimensao}, {dia4.principal}, {dia5.escolha}: respostas guardadas dos dias anteriores.
    Dia 7  os cartões (DIAS[6].cartoes): {antes}, {depois} e {data}.

  O passo 3 do Dia 7 (refazer o mapa e comparar) usa as quatro perguntas do Dia 3 (perguntasDe: 3) e
  mostra os dois mapas lado a lado, com os rótulos "DIA 3" e "HOJE", sem nenhum comentário do app.
  Se o Dia 7 é o sétimo dia de cuidado do ciclo, a flor abre no fecho dele (regra de 7.5, não daqui).
*/

export const TRILHA = { nome: "Voltar para mim", dias: 7 };

export const FASES = [
  {
    id: "perceber", nome: "Perceber",
    rotulo: "PERCEBER · DIAS 1 A 3", icone: "emocoes",
    frase: "Nos três primeiros dias, o convite é só notar como você está, sem mudar nada ainda.",
    dias: [1, 2, 3]
  },
  {
    id: "compreender", nome: "Compreender",
    rotulo: "COMPREENDER · DIAS 4 E 5", icone: "corpo",
    frase: "Nos dias 4 e 5, você olha para o que atrapalha e para o que ajuda.",
    dias: [4, 5]
  },
  {
    id: "escolher", nome: "Escolher",
    rotulo: "ESCOLHER · DIAS 6 E 7", icone: "espirito",
    frase: "Nos dias 6 e 7, você escolhe um cuidado possível e o que levar adiante.",
    dias: [6, 7]
  }
];

/* ------------------------------------------------------------------ passos repetidos */

const DIA1_PALAVRA = {
  tipo: "escolher", max: 1, chave: "palavra",
  pergunta: "Que palavra descreve este instante?",
  opcoes: ["Pausa", "Pressa", "Silêncio", "Barulho", "Calma", "Peso", "Leveza", "Cansaço"],
  outra: "Outra"
};

// Dia 2: em ordem misturada de propósito, para não separar sentimentos em bons e ruins.
const DIA2_SENTIMENTOS = [
  "Cansaço", "Calma", "Tristeza", "Alívio", "Raiva", "Alegria", "Medo", "Esperança", "Culpa", "Gratidão",
  "Preocupação", "Saudade", "Irritação", "Ternura", "Solidão", "Paz", "Frustração", "Leveza", "Vergonha",
  "Confiança", "Angústia", "Tédio", "Vazio", "Confusão"
];

const DIA3_ESPACO = ["Quase nenhum", "Pouco", "Algum", "Bastante"];
const DIA3_VALORES = [0, 1, 2, 3];
const DIA3_DIMENSOES = ["Corpo", "Emoções", "Mente", "Espírito"];
const DIA3_SUGESTAO = "Uma prática de {dimensao} para um dia destes: {pratica}.";

const DIA4_TRAVAS = [
  "Falta de tempo", "Culpa de parar", "Esqueço", "Acho que não adianta", "Começo e paro",
  "Cansaço demais até para começar", "Não sei por onde começar"
];
const DIA4_PERGUNTA = "Quando você pensa em se cuidar, o que costuma atrapalhar?";
const DIA4_RESPOSTAS = {
  "Falta de tempo": "Por isso tudo aqui cabe em 1 minuto. A versão mínima conta como dia inteiro.",
  "Culpa de parar": "Você não precisa merecer uma pausa. Um minuto seu não tira nada de ninguém.",
  "Esqueço": "No Dia 6, você vai ligar um gesto pequeno a algo que já faz todo dia. Assim fica mais fácil lembrar.",
  "Acho que não adianta": "Faz sentido duvidar. O experimento de 1 minuto mede a sua tensão antes e depois, e o resultado é seu.",
  "Começo e paro": "Aqui, parar não apaga nada. A trilha espera onde você deixou, e a flor só descansa.",
  "Cansaço demais até para começar": "Então comece pelo menor: a versão mínima, ou só respirar no Estou no limite.",
  "Não sei por onde começar": "Comece pelo Hoje. Ele pergunta como você está e sugere duas opções.",
  "Outra coisa": "Anotado. No Dia 7, você vai ver isso de novo."
};

const DIA5_FAZ_BEM = [
  "Dormir bem", "Caminhar", "Conversar com alguém", "Silêncio", "Música", "Natureza", "Escrever",
  "Rezar ou meditar", "Cozinhar", "Ler", "Dançar", "Banho demorado", "Rir", "Arte"
];
const DIA5_GUARDADO = "Isso fica guardado. Num dia pesado, você encontra essas palavras no Estou no limite.";

// Dia 6: as pastilhas fixas do gesto (os itens da lista do Dia 5 entram depois delas) e os momentos.
const DIA6_GESTOS = [
  "Beber um copo d’água devagar", "Respirar fundo três vezes", "Alongar o pescoço", "Olhar longe por um minuto",
  "Pôr a mão no peito", "Ouvir uma música", "Escrever uma linha"
];
const DIA6_GESTO = {
  tipo: "escolher", max: 1, chave: "gesto",
  pergunta: "Escolha um gesto de cuidado que caiba em 2 minutos.",
  opcoes: DIA6_GESTOS,
  opcoesDe: { estado: "fazBem.coisas", posicao: "depois" },
  outra: "Outro", outraDica: "Comece por um verbo, como caminhar ou ligar"
};
const DIA6_MOMENTO = {
  tipo: "escolher", max: 1, opcional: true, chave: "momento",
  pergunta: "Em que momento do dia ele cabe? Escolha algo que você já faz todo dia.",
  opcoes: ["Depois do café", "Depois de escovar os dentes", "Ao chegar em casa", "Ao sentar para trabalhar", "Antes de dormir"],
  outra: "Outro"
};

const DIA7_PALAVRA = {
  tipo: "escolher", max: 1, chave: "palavra",
  pergunta: "Que palavra você quer levar adiante?",
  opcoes: ["Pausa", "Gentileza", "Presença", "Paciência", "Coragem", "Leveza", "Constância", "Descanso"],
  outra: "Outra"
};

/* ------------------------------------------------------------------ os 7 dias */

export const DIAS = [
  {
    id: "T1", n: 1,
    titulo: "Parar por um instante",
    fase: "perceber", dimensao: "mente", tempo: 5, minimaMin: 1,
    linha: "Interromper o piloto automático por alguns minutos.",
    perguntaAntes: { texto: "Quer medir a tensão antes e depois? Leva 5 segundos.", sim: "Medir", nao: "Agora não" },
    porque: "No piloto automático, o dia passa sem que a gente note como está. Parar de propósito, mesmo por um minuto, abre um intervalo para perceber. O resto da trilha parte daqui.",
    tom: {
      pratico: { abre: "Primeiro dia. Hoje, a prática é só parar um pouco.", fecha: "O próximo dia fica para quando você quiser." },
      espiritual: { abre: "Primeiro dia: um instante de silêncio para você.", fecha: "Esse instante é seu. Volte a ele quando precisar." }
    },
    completa: [
      { tipo: "texto", seg: 20, texto: "Pare onde está. Ponha os dois pés no chão." },
      { tipo: "respirar", padrao: "simples", puxa: 4, solta: 6, ciclos: 4,
        texto: "Solte o ar devagar pela boca, como quem sopra a chama de uma vela sem apagar." },
      { tipo: "texto", seg: 40, texto: "Agora deixe a respiração do jeito dela. Só repare: curta ou longa, no peito ou na barriga?" },
      { tipo: "texto", seg: 40, texto: "Olhe em volta. Encontre três coisas que você vê." },
      { tipo: "texto", seg: 40, semTela: true, texto: "Feche os olhos, se quiser. Escute dois sons." },
      { tipo: "texto", seg: 40, texto: "Repare em uma coisa que o corpo sente: a roupa, a cadeira, o chão." },
      DIA1_PALAVRA,
      { tipo: "respirar", padrao: "simples", puxa: 4, solta: 6, ciclos: 4, texto: "Mais quatro respirações devagar." },
      { tipo: "texto", seg: 20, texto: "Abra os olhos. Você parou por alguns minutos." }
    ],
    minima: [
      { tipo: "texto", seg: 10, texto: "Pés no chão." },
      { tipo: "respirar", padrao: "simples", puxa: 4, solta: 6, ciclos: 4, texto: "Solte o ar devagar, quatro vezes." },
      DIA1_PALAVRA
    ],
    palavra: "palavra",
    guarda: ["antes", "depois", "palavra"],
    linksNoFecho: [],
    audio: null
  },

  {
    id: "T2", n: 2,
    titulo: "Como estou por dentro",
    fase: "perceber", dimensao: "emocoes", tempo: 5, minimaMin: 1,
    linha: "Nomear o que sente, sem julgar.",
    porque: "Pôr em palavras o que se sente costuma deixar o sentimento um pouco menos forte. Dar nome ajuda a olhar para ele de um pouco mais longe, sem precisar resolver nada.",
    tom: {
      pratico: { abre: "Segundo dia: dar nome ao que está aí.", fecha: "As palavras ficam guardadas só aqui. No Dia 7, você vai vê-las de novo." },
      espiritual: { abre: "Segundo dia: escute o que se passa por dentro, com gentileza.", fecha: "O que você sente também merece acolhimento." }
    },
    completa: [
      { tipo: "respirar", padrao: "simples", puxa: 4, solta: 6, ciclos: 3, texto: "Três respirações para chegar." },
      { tipo: "texto", seg: 60, texto: "Passe a atenção pelo corpo: testa, mandíbula, ombros, peito, barriga. Só repare." },
      { tipo: "escolher", max: 3, chave: "palavras",
        pergunta: "Que palavras chegam perto do que você sente agora?",
        apoio: "Pode ser mais de uma, e elas podem não combinar entre si.",
        opcoes: DIA2_SENTIMENTOS, outra: "Outra palavra" },
      { tipo: "escolher", max: 1, chave: "maisForte", deMarcadas: "palavras", pergunta: "Qual delas está mais forte agora?" },
      { tipo: "escolher", chave: "lugares", pergunta: "Onde isso aparece no corpo?",
        opcoes: ["Cabeça", "Mandíbula", "Garganta", "Peito", "Ombros", "Estômago", "Barriga", "Mãos", "Pernas", "Não sei"] },
      { tipo: "respirar", padrao: "simples", puxa: 4, solta: 6, ciclos: 4, texto: "Ponha a mão onde você sente. Respire ali, devagar." },
      { tipo: "texto", seg: 20, texto: "Diga por dentro: *isso é {maisForte|minuscula}, e tudo bem sentir.*" },
      { tipo: "texto", seg: 30, texto: "Repare se algo mudou, mesmo que pouco. Se nada mudou, tudo bem também." }
    ],
    minima: [
      { tipo: "escolher", max: 1, chave: "maisForte", pergunta: "Complete: agora eu sinto...",
        opcoes: DIA2_SENTIMENTOS, outra: "Outra palavra" },
      { tipo: "respirar", padrao: "simples", puxa: 4, solta: 6, ciclos: 3, texto: "Mão no peito. Três respirações." }
    ],
    palavra: "maisForte",
    guarda: ["palavras", "maisForte", "lugares"],
    linksNoFecho: [],
    audio: null
  },

  {
    id: "T3", n: 3,
    titulo: "Meu mapa de cuidado",
    fase: "perceber", dimensao: null, tempo: 5, minimaMin: 1,
    linha: "Ver como andam o corpo, as emoções, a mente e o espírito.",
    porque: "Quando a gente cuida de uma parte só, as outras ficam esquecidas sem que se perceba. Ver as quatro juntas ajuda a escolher por onde começar, sem tentar dar conta de tudo de uma vez.",
    tom: {
      pratico: { abre: "Terceiro dia: um retrato rápido de como anda o seu cuidado.", fecha: "Mapa feito. A primeira fase, Perceber, está completa." },
      espiritual: { abre: "Terceiro dia: olhe para você por inteiro.", fecha: "Perceber já é um jeito de se cuidar. A primeira fase está completa." }
    },
    completa: [
      { tipo: "respirar", padrao: "simples", puxa: 4, solta: 6, ciclos: 3, texto: "Três respirações para começar." },
      { tipo: "escolher", max: 1, chave: "corpo", opcoes: DIA3_ESPACO, valores: DIA3_VALORES,
        pergunta: "Corpo: respirar, alongar, beber água, dormir. Quanto espaço isso tem tido na sua vida?" },
      { tipo: "escolher", max: 1, chave: "emocoes", opcoes: DIA3_ESPACO, valores: DIA3_VALORES,
        pergunta: "Emoções: perceber o que sente e se acolher. Quanto espaço isso tem tido?" },
      { tipo: "escolher", max: 1, chave: "mente", opcoes: DIA3_ESPACO, valores: DIA3_VALORES,
        pergunta: "Mente: foco, clareza, cabeça descansada. Quanto espaço isso tem tido?" },
      { tipo: "escolher", max: 1, chave: "espirito", opcoes: DIA3_ESPACO, valores: DIA3_VALORES,
        pergunta: "Espírito: presença, sentido, valores, arte. Quanto espaço isso tem tido?" },
      { tipo: "mostrar", seg: 60, figura: "mapa",
        modelo: "Este é o seu mapa de hoje. Ele pode mudar amanhã, e tudo bem." },
      // Vem marcada a dimensão com menos espaço; no empate, vale a ordem Corpo, Emoções, Mente, Espírito.
      { tipo: "escolher", max: 1, chave: "dimensao", preMarcar: "menosEspaco",
        pergunta: "Qual parte pede mais cuidado agora?", opcoes: DIA3_DIMENSOES },
      { tipo: "mostrar", seg: 30, modelo: DIA3_SUGESTAO }
    ],
    minima: [
      { tipo: "escolher", max: 1, chave: "dimensao", pergunta: "Das quatro, qual pede mais cuidado agora?", opcoes: DIA3_DIMENSOES },
      { tipo: "mostrar", seg: 30, icone: "dimensao", modelo: DIA3_SUGESTAO }
    ],
    palavra: "dimensao",
    guarda: ["corpo", "emocoes", "mente", "espirito", "dimensao"],
    linksNoFecho: [
      { texto: "Abrir {pratica}", destino: "#/pratica/{praticaId}" }
    ],
    audio: null
  },

  {
    id: "T4", n: 4,
    titulo: "O que me trava",
    fase: "compreender", dimensao: "mente", tempo: 5, minimaMin: 1,
    linha: "Descobrir o que atrapalha o seu cuidado.",
    porque: "Saber o que atrapalha permite planejar em volta disso. Quem esquece pode ligar o cuidado a algo que já faz todo dia, e quem duvida pode testar antes de acreditar.",
    tom: {
      pratico: { abre: "Começa a fase Compreender. Hoje, olhar para o que trava, sem bronca.", fecha: "Uma trava conhecida é mais fácil de contornar." },
      espiritual: { abre: "Quarto dia: olhar com paciência para o que te segura.", fecha: "Ver o que trava, sem se culpar, também é cuidado." }
    },
    completa: [
      { tipo: "respirar", padrao: "simples", puxa: 4, solta: 6, ciclos: 4, texto: "Quatro respirações devagar." },
      { tipo: "escolher", max: 2, chave: "travas", pergunta: DIA4_PERGUNTA, opcoes: DIA4_TRAVAS, outra: "Outra coisa" },
      { tipo: "mostrar", seg: 60, chave: "travas", respostasPorOpcao: DIA4_RESPOSTAS },
      { tipo: "escolher", max: 1, chave: "principal", deMarcadas: "travas", pergunta: "Qual delas aparece mais?" },
      { tipo: "escrever", opcional: true, chave: "menorVersao",
        pergunta: "Qual seria a menor versão de cuidado que passa por essa trava?",
        exemplo: "um minuto de respiração antes de abrir o computador" },
      { tipo: "respirar", padrao: "simples", puxa: 4, solta: 6, ciclos: 2, texto: "Mais duas respirações.",
        apoio: "Isso fica guardado para o Dia 7." }
    ],
    minima: [
      { tipo: "escolher", max: 1, chave: "principal", pergunta: DIA4_PERGUNTA, opcoes: DIA4_TRAVAS, outra: "Outra coisa" },
      { tipo: "mostrar", seg: 60, chave: "principal", respostasPorOpcao: DIA4_RESPOSTAS }
    ],
    palavra: "principal",
    guarda: ["travas", "principal", "menorVersao"],
    linksNoFecho: [
      { texto: "Fazer o experimento", destino: "#/experimento", se: { chaves: ["travas", "principal"], valor: "Acho que não adianta" } }
    ],
    audio: null
  },

  {
    id: "T5", n: 5,
    titulo: "O que me faz bem",
    fase: "compreender", dimensao: "espirito", tempo: 5, minimaMin: 1,
    linha: "Lembrar do que ajudou, com uma música ou uma frase.",
    porque: "Na hora do aperto, fica difícil lembrar do que ajuda. Uma lista feita num momento mais calmo fica pronta para os dias pesados, nas suas palavras.",
    tom: {
      pratico: { abre: "Quinto dia: a sua lista do que funciona para você.", fecha: "Lista pronta. Ela está no Estou no limite para quando você precisar." },
      espiritual: { abre: "Quinto dia: lembrar do que te alimenta por dentro.", fecha: "O que te faz bem diz muito de quem você é." }
    },
    completa: [
      { tipo: "respirar", padrao: "simples", puxa: 4, solta: 6, ciclos: 3, texto: "Três respirações." },
      { tipo: "escrever", opcional: true, longo: true, chave: "momento",
        pergunta: "Lembre de um momento recente em que você se sentiu um pouco melhor. O que estava acontecendo?" },
      { tipo: "escolher", max: 5, chave: "coisas", vaiPara: "fazBem.coisas",
        pergunta: "O que costuma te fazer bem?", opcoes: DIA5_FAZ_BEM, outra: "Outra coisa", outraRepete: true },
      { tipo: "escrever", opcional: true,
        campos: [
          { chave: "musica", pergunta: "Uma música que te faz bem", vaiPara: "fazBem.musica" },
          { chave: "frase", pergunta: "Uma frase que te ajuda", vaiPara: "fazBem.frase" }
        ],
        apoio: "Pode ser de alguém, de um livro ou sua." },
      { tipo: "escolher", max: 1, chave: "escolha", deMarcadas: "coisas", pergunta: "Qual destas cabe nos próximos dias?" },
      { tipo: "mostrar", seg: 30, modelo: DIA5_GUARDADO }
    ],
    minima: [
      { tipo: "escolher", max: 1, chave: "escolha", vaiPara: "fazBem.coisas",
        pergunta: "Uma coisa pequena que te faz bem:", opcoes: DIA5_FAZ_BEM, outra: "Outra coisa" },
      { tipo: "mostrar", seg: 30, modelo: DIA5_GUARDADO }
    ],
    palavra: "escolha",
    guarda: ["momento", "coisas", "musica", "frase", "escolha"],
    linksNoFecho: [],
    audio: null
  },

  {
    id: "T6", n: 6,
    titulo: "Meu cuidado possível",
    fase: "escolher", dimensao: "corpo", tempo: 5, minimaMin: 1,
    linha: "Escolher um gesto pequeno que cabe no seu dia.",
    porque: "Ligar um gesto novo a algo que você já faz todo dia ajuda a lembrar sem depender de força de vontade. Um gesto pequeno é mais fácil de repetir num dia cheio, e decidir antes a versão dos dias difíceis tira o peso de decidir na hora.",
    tom: {
      pratico: { abre: "Começa a fase Escolher, com um cuidado só.", fecha: "Combinado. Ele aparece na tela Hoje, com o botão Fiz hoje." },
      espiritual: { abre: "Sexto dia: escolher, com carinho, um jeito de se cuidar.", fecha: "Que esse gesto pequeno te acompanhe nos próximos dias." }
    },
    completa: [
      { tipo: "respirar", padrao: "simples", puxa: 4, solta: 6, ciclos: 3, texto: "Três respirações." },
      { tipo: "mostrar", seg: 20, texto: "Nos últimos dias, você notou:",
        linhas: [
          { modelo: "Pede mais cuidado: {dia3.dimensao}" },
          { modelo: "O que trava: {dia4.principal}" },
          { modelo: "O que ajuda: {dia5.escolha}" }
        ] },
      DIA6_GESTO,
      DIA6_MOMENTO,
      { tipo: "escrever", opcional: true, chave: "minima",
        pergunta: "E a versão mínima dele, para os dias difíceis?", exemplo: "abrir a janela e respirar fundo uma vez" },
      { tipo: "mostrar", seg: 30, cartao: "cuidado", grande: true },
      { tipo: "texto", seg: 60, texto: "Se der, faça o gesto agora, uma vez. Se não der, imagine o lugar e a hora em que ele vai acontecer." },
      { tipo: "texto", seg: 20, texto: "Seu cuidado possível fica na tela Hoje, com o botão Fiz hoje. Se esquecer um dia, ele continua lá." }
    ],
    minima: [
      DIA6_GESTO,
      DIA6_MOMENTO,
      { tipo: "mostrar", seg: 30, cartao: "cuidado", grande: true }
    ],
    // O cartão, grande, em Fraunces. Ver fraseDoCuidado, no fim deste arquivo.
    cartao: {
      comMomento: "{momento}: {gesto}.",
      semMomento: "Meu cuidado possível: {gesto}.",
      minima: "Nos dias difíceis: {minima}."
    },
    palavra: "gesto",
    guarda: ["gesto", "momento", "minima"],
    linksNoFecho: [],
    audio: null
  },

  {
    id: "T7", n: 7,
    titulo: "Olhar o caminho",
    fase: "escolher", dimensao: "espirito", tempo: 5, minimaMin: 2,
    linha: "Ver o que percebeu e escolher o que levar adiante.",
    porque: "Olhar para trás mostra o que já mudou, mesmo que pouco, e o que ainda pede atenção. Escolher uma palavra para levar dá uma direção simples aos próximos dias.",
    tom: {
      pratico: { abre: "Sétimo dia: ver o que ficou desses dias.", fecha: "Trilha completa. Seu cuidado possível continua na tela Hoje." },
      espiritual: { abre: "Sétimo dia: olhar o caminho com gratidão.", fecha: "Voltar para si, um passo possível por vez." }
    },
    completa: [
      { tipo: "respirar", padrao: "simples", puxa: 4, solta: 6, ciclos: 3, texto: "Antes de olhar para trás, três respirações." },
      // Com rolagem, cerca de 2 min; avança no "Próximo".
      { tipo: "mostrar", texto: "Estes foram os seus dias.", cartoesDosDias: true, rolagem: true, estimativa: 120 },
      { tipo: "ferramenta", nome: "mapa", opcional: true, link: "Refazer o mapa de cuidado e comparar",
        chave: "mapa2", perguntasDe: 3, rotulos: ["DIA 3", "HOJE"] },
      { tipo: "escrever", opcional: true, longo: true, chave: "percebeu",
        pergunta: "O que você percebeu sobre você nesses dias?" },
      DIA7_PALAVRA,
      { tipo: "ferramenta", nome: "caminho" },
      { tipo: "texto", seg: 20, texto: "Você terminou a trilha Voltar para mim. Ela fica guardada aqui, e dá para refazer quando quiser." }
    ],
    minima: [
      { tipo: "mostrar", texto: "Estes foram os seus dias.", cartoesDosDias: true, semAnimacao: true },
      DIA7_PALAVRA,
      { tipo: "ferramenta", nome: "caminho" }
    ],
    // Um cartão por dia, só com o que a pessoa guardou. Em porDia, cada item é uma chave das respostas
    // daquele dia; uma lista dentro da lista quer dizer "esta, ou, se não houver, a outra" (a mínima grava
    // a escolha única na chave da palavra). "medicao" é o par antes e depois; "mapa" é o desenho com
    // corpo, emocoes, mente e espirito; "cuidado" é o cartão de fraseDoCuidado.
    // Dia feito na mínima mostra só o que foi respondido; sem nada respondido, mostra semResposta.
    cartoes: {
      medicao: "Antes, {antes}. Depois, {depois}.",
      semResposta: "Feito em {data}, na versão mínima.",
      porDia: {
        1: ["palavra", "medicao"],
        2: [["palavras", "maisForte"], "lugares"],
        3: ["mapa"],
        4: [["travas", "principal"], "menorVersao"],
        5: [["coisas", "escolha"], "musica", "frase"],
        6: ["cuidado"]
      }
    },
    palavra: "palavra",
    guarda: ["percebeu", "palavra", "mapa2"],
    linksNoFecho: [],
    audio: null
  }
];

export const LEVE_TRILHA = {
  T1: "Leve essa pausa de um minuto para o meio da tarde de hoje, antes de trocar de tarefa.",
  T2: "Em algum momento de hoje, pergunte por dentro: qual emoção está mais perto agora?",
  T3: "Olhe com carinho para a dimensão que pediu mais cuidado e dê a ela um gesto pequeno hoje.",
  T4: "Quando a trava aparecer hoje, escolha a menor versão possível em vez de desistir.",
  T5: "Coloque uma coisa simples da sua lista de bem-estar dentro da rotina de amanhã.",
  T6: "Experimente o seu cuidado possível já na próxima vez que aquele momento do dia chegar.",
  T7: "Leve a sua palavra desta semana para a rotina: deixe ela te lembrar de voltar para si."
};

/* ------------------------------------------------------------------ Trilha 2: Presença na rotina (7 dias) */

export const FASES_ROTINA = [
  {
    id: "comecar", nome: "Começar o dia",
    rotulo: "COMEÇAR O DIA · DIAS 1 E 2", icone: "corpo",
    frase: "Nos dois primeiros dias, você traz presença para os gestos mais simples da manhã.",
    dias: [1, 2]
  },
  {
    id: "ritmo", nome: "No meio do ritmo",
    rotulo: "NO MEIO DO RITMO · DIAS 3 A 5", icone: "emocoes",
    frase: "Nos dias 3 a 5, o cuidado entra no almoço, entre tarefas e nos deslocamentos do dia.",
    dias: [3, 4, 5]
  },
  {
    id: "fechar", nome: "Fechar o dia",
    rotulo: "FECHAR O DIA · DIAS 6 E 7", icone: "espirito",
    frase: "Nos dias 6 e 7, você cria um jeito calmo de encerrar o dia e escolhe o que fica na rotina.",
    dias: [6, 7]
  }
];

const R7_PALAVRA = {
  tipo: "escolher", max: 1, chave: "palavra",
  pergunta: "Que palavra resume o que você leva para a sua rotina?",
  opcoes: ["Presença", "Água", "Pausa", "Ritmo", "Sabor", "Calma", "Leveza", "Chão"],
  outra: "Outra"
};

export const DIAS_ROTINA = [
  {
    id: "R1", trilhaId: "rotina", n: 1,
    titulo: "O primeiro minuto ao acordar",
    fase: "comecar", dimensao: "corpo", tempo: 5, minimaMin: 1,
    linha: "Chegar ao dia sentindo o corpo antes de abrir mensagens ou notícias.",
    porque: "Olhar notificações logo ao abrir os olhos coloca a mente em modo de reação imediata. Um minuto no corpo antes da tela muda o ritmo de toda a manhã.",
    tom: {
      pratico: { abre: "Dia 1: começar o dia pelo corpo, antes da pressa.", fecha: "Amanhã, o primeiro minuto do dia já tem um novo caminho." },
      espiritual: { abre: "Dia 1: receber o dia com presença antes do barulho.", fecha: "Que o primeiro respiro da manhã te lembre de habitar o agora." }
    },
    completa: [
      { tipo: "texto", seg: 30, figura: "horizonte", texto: "Imagine o momento em que você acorda. Antes de pegar o celular, há alguns segundos só seus." },
      { tipo: "respirar", padrao: "simples", puxa: 4, solta: 6, ciclos: 8, texto: "Respire sentindo o peito subir e descer com calma.", apoio: "Puxe em 4, solte em 6." },
      { tipo: "texto", seg: 70, semTela: true, texto: "Espreguice devagar ou sinta o contato dos pés tocando o chão ao levantar." },
      { tipo: "escolher", max: 1, chave: "palavra",
        pergunta: "Qual gesto cabe no seu primeiro minuto ao acordar?",
        opcoes: ["Respirar fundo", "Espreguiçar", "Abrir a janela", "Sentir os pés no chão", "Beber água"],
        outra: "Outro gesto" },
      { tipo: "texto", seg: 40, texto: "Guardado. Amanhã cedo, experimente esse gesto antes de abrir qualquer mensagem." }
    ],
    minima: [
      { tipo: "respirar", padrao: "simples", puxa: 4, solta: 6, ciclos: 4, texto: "Quatro respirações lentas para lembrar do seu ritmo.", apoio: "Puxe em 4, solte em 6." },
      { tipo: "escolher", max: 1, chave: "palavra",
        pergunta: "Qual gesto cabe no seu primeiro minuto ao acordar?",
        opcoes: ["Respirar fundo", "Espreguiçar", "Abrir a janela", "Sentir os pés no chão", "Beber água"],
        outra: "Outro gesto" }
    ],
    palavra: "palavra",
    guarda: ["palavra"],
    leveComVoce: "Amanhã, ao acordar, faça esse pequeno gesto antes de olhar a tela do celular.",
    linksNoFecho: [],
    audio: null
  },

  {
    id: "R2", trilhaId: "rotina", n: 2,
    titulo: "Um copo de água inteiro",
    fase: "comecar", dimensao: "corpo", tempo: 5, minimaMin: 1,
    linha: "Usar os sentidos no gesto simples de beber água ao longo do dia.",
    porque: "Beber água acontece várias vezes por dia. Quando você liga esse gesto à atenção nos sentidos, ganha lembretes naturais de presença sem precisar de alarme.",
    tom: {
      pratico: { abre: "Dia 2: atenção aos sentidos num gesto que você já faz todo dia.", fecha: "Cada copo de água pode virar uma pequena âncora de presença." },
      espiritual: { abre: "Dia 2: sentir a vida presente num simples copo de água.", fecha: "O cotidiano guarda pausas inteiras esperando seu olhar." }
    },
    completa: [
      { tipo: "texto", seg: 30, figura: "ondas", texto: "Se puder, pegue um copo de água agora. Se não puder, imagine o próximo que vai beber." },
      { tipo: "texto", seg: 60, semTela: true, figura: "ondas", texto: "Repare no peso do copo, na temperatura da água e no som dela ao cair ou ao ser engolida." },
      { tipo: "texto", seg: 60, semTela: true, figura: "ondas", texto: "Tome cada gole sem pressa, sentindo o frescor descer pelo corpo." },
      { tipo: "escolher", max: 1, chave: "palavra",
        pergunta: "O que chamou mais a sua atenção nesse gesto?",
        opcoes: ["Temperatura", "Som da água", "Peso do copo", "Frescor", "Silêncio", "Calma"],
        outra: "Outra coisa" },
      { tipo: "texto", seg: 30, texto: "Na próxima vez que beber água hoje, repita só os dois primeiros goles assim." }
    ],
    minima: [
      { tipo: "texto", seg: 45, figura: "ondas", texto: "Tome alguns goles de água devagar, sentindo a temperatura e o som." },
      { tipo: "escolher", max: 1, chave: "palavra",
        pergunta: "O que chamou mais a sua atenção?",
        opcoes: ["Temperatura", "Som da água", "Peso do copo", "Frescor", "Calma"],
        outra: "Outra coisa" }
    ],
    palavra: "palavra",
    guarda: ["palavra"],
    leveComVoce: "No próximo copo de água hoje, perceba a temperatura e o som dos dois primeiros goles.",
    linksNoFecho: [{ texto: "Praticar: Beber água com presença", destino: "#/praticas/P25" }],
    audio: null
  },

  {
    id: "R3", trilhaId: "rotina", n: 3,
    titulo: "Comer sem tela por um momento",
    fase: "ritmo", dimensao: "corpo", tempo: 5, minimaMin: 1,
    linha: "Trazer sabor, cheiro e calma para parte de uma refeição ou lanche.",
    porque: "Almoçar passando redes sociais ou ouvindo notícias mantém a mente acelerada na hora em que o corpo precisa digerir e descansar.",
    tom: {
      pratico: { abre: "Dia 3: devolver atenção para a hora de comer.", fecha: "Mesmo três garfadas sem tela já mudam o jeito de almoçar." },
      espiritual: { abre: "Dia 3: estar presente no alimento que sustenta o dia.", fecha: "Sentir o sabor com calma é uma forma simples de gratidão." }
    },
    completa: [
      { tipo: "texto", seg: 30, texto: "Pense em como você costuma almoçar ou lanchar: com tela, podcast, pressa ou silêncio?" },
      { tipo: "texto", seg: 70, semTela: true, texto: "Na sua próxima refeição, experimente deixar o celular longe nos primeiros minutos. Sinta o cheiro, as cores, a textura e o som da mastigação." },
      { tipo: "respirar", padrao: "simples", puxa: 4, solta: 6, ciclos: 6, texto: "Faça seis respirações lentas, imaginando comer sem pressa.", apoio: "Puxe em 4, solte em 6." },
      { tipo: "escolher", max: 1, chave: "palavra",
        pergunta: "Em qual refeição de hoje ou amanhã cabe esse momento sem tela?",
        opcoes: ["Café da manhã", "Almoço", "Lanche", "Jantar", "Só um café ou chá"],
        outra: "Outro momento" },
      { tipo: "texto", seg: 30, texto: "Não precisa ser a refeição inteira. Os primeiros minutos já contam." }
    ],
    minima: [
      { tipo: "texto", seg: 45, texto: "Decida agora qual refeição ou lanche terá pelo menos três garfadas sem tela." },
      { tipo: "escolher", max: 1, chave: "palavra",
        pergunta: "Qual momento você escolhe?",
        opcoes: ["Café da manhã", "Almoço", "Lanche", "Jantar", "Um café ou chá"],
        outra: "Outro momento" }
    ],
    palavra: "palavra",
    guarda: ["palavra"],
    leveComVoce: "Na refeição escolhida, sinta o cheiro, o sabor e o som da mastigação sem olhar a tela.",
    linksNoFecho: [{ texto: "Praticar: Refeição ou lanche sem tela", destino: "#/praticas/P27" }],
    audio: null
  },

  {
    id: "R4", trilhaId: "rotina", n: 4,
    titulo: "Pausa entre uma tarefa e outra",
    fase: "ritmo", dimensao: "mente", tempo: 5, minimaMin: 1,
    linha: "Fazer um minuto de respiração ao fechar uma atividade ou antes de uma reunião.",
    porque: "Quando não há intervalo entre tarefas, a urgência se acumula ao longo do dia. Uma micro-pausa limpa o espaço mental para o que vem depois.",
    tom: {
      pratico: { abre: "Dia 4: criar pequenas margens dentro de um dia cheio.", fecha: "Um minuto entre tarefas evita carregar o peso de uma para a outra." },
      espiritual: { abre: "Dia 4: abrir um claro de silêncio no meio do dia.", fecha: "Entre um fazer e outro, você pode sempre voltar para si." }
    },
    completa: [
      { tipo: "texto", seg: 30, figura: "horizonte", texto: "Pense nas transições do seu dia: fim de uma tarefa, antes de uma reunião, saída de casa." },
      { tipo: "respirar", padrao: "simples", puxa: 4, solta: 6, ciclos: 10, texto: "Pratique agora esse minuto de transição, soltando o ar devagar.", apoio: "Puxe em 4, solte em 6." },
      { tipo: "escolher", max: 1, chave: "palavra",
        pergunta: "Em qual transição do dia essa pausa de um minuto faz mais sentido?",
        opcoes: ["Antes de reunião", "Ao fechar tarefa", "Ao trocar de tela", "No meio da tarde", "Ao chegar em casa"],
        outra: "Outra transição" },
      { tipo: "texto", seg: 40, texto: "Quando esse momento chegar hoje, solte os ombros e respire por um minuto." }
    ],
    minima: [
      { tipo: "respirar", padrao: "simples", puxa: 4, solta: 6, ciclos: 5, texto: "Cinco respirações lentas como pausa de transição.", apoio: "Puxe em 4, solte em 6." },
      { tipo: "escolher", max: 1, chave: "palavra",
        pergunta: "Onde essa pausa cabe melhor?",
        opcoes: ["Antes de reunião", "Ao fechar tarefa", "No meio da tarde", "Ao chegar em casa"],
        outra: "Outra transição" }
    ],
    palavra: "palavra",
    guarda: ["palavra"],
    leveComVoce: "Faça um minuto de respiração lenta ao concluir uma tarefa ou antes da próxima reunião.",
    linksNoFecho: [{ texto: "Praticar: Espaço entre uma coisa e outra", destino: "#/praticas/P23" }],
    audio: null
  },

  {
    id: "R5", trilhaId: "rotina", n: 5,
    titulo: "Um som e uma cor no caminho",
    fase: "ritmo", dimensao: "emocoes", tempo: 5, minimaMin: 1,
    linha: "Sair do piloto automático olhando e escutando o ambiente à volta.",
    porque: "Os sentidos vivem no presente. Reparar em cores, luzes e sons do lugar onde você já está traz a atenção de volta sem exigir silêncio perfeito.",
    tom: {
      pratico: { abre: "Dia 5: usar o ambiente ao redor para voltar ao presente.", fecha: "Presença não exige um lugar perfeito: começa onde você está." },
      espiritual: { abre: "Dia 5: despertar o olhar e a escuta para o agora.", fecha: "O mundo ao redor te chama para fora da pressa." }
    },
    completa: [
      { tipo: "texto", seg: 40, texto: "Olhe ao redor do lugar onde você está agora. Encontre três cores diferentes sem se apressar." },
      { tipo: "texto", seg: 60, semTela: true, texto: "Agora escute: qual é o som mais próximo e qual é o som mais distante que chega até você?" },
      { tipo: "texto", seg: 60, semTela: true, texto: "Note um objeto comum perto de você como se fosse a primeira vez que repara na forma dele." },
      { tipo: "escolher", max: 1, chave: "palavra",
        pergunta: "Qual sentido te trouxe mais rápido para o presente?",
        opcoes: ["Visão", "Audição", "Tato", "Olfato", "Respiração"],
        outra: "Outro" },
      { tipo: "texto", seg: 30, texto: "Sempre que o dia parecer no automático, volte para esse sentido por trinta segundos." }
    ],
    minima: [
      { tipo: "texto", seg: 45, texto: "Encontre duas cores e dois sons no ambiente agora, respirando devagar." },
      { tipo: "escolher", max: 1, chave: "palavra",
        pergunta: "Qual sentido te ajudou mais?",
        opcoes: ["Visão", "Audição", "Tato", "Olfato"],
        outra: "Outro" }
    ],
    palavra: "palavra",
    guarda: ["palavra"],
    leveComVoce: "No próximo deslocamento ou pausa hoje, procure duas cores e um som distante à sua volta.",
    linksNoFecho: [{ texto: "Praticar: Cinco coisas por perto", destino: "#/praticas/P13" }],
    audio: null
  },

  {
    id: "R6", trilhaId: "rotina", n: 6,
    titulo: "Desligar o dia com calma",
    fase: "fechar", dimensao: "espirito", tempo: 5, minimaMin: 1,
    linha: "Criar um pequeno sinal de encerramento entre a correria e o descanso.",
    porque: "Sem um fechamento claro, a mente continua trabalhando mesmo deitada. Um gesto curto à noite avisa o corpo de que o turno do dia terminou.",
    tom: {
      pratico: { abre: "Dia 6: encerrar o dia para o descanso acontecer de verdade.", fecha: "O que não coube hoje pode esperar até amanhã." },
      espiritual: { abre: "Dia 6: entregar o dia que passou e abrir espaço para o descanso.", fecha: "Você fez o que foi possível hoje. Agora pode descansar." }
    },
    completa: [
      { tipo: "texto", seg: 30, figura: "ramo", texto: "Pense no fim do seu dia. O que costuma manter a cabeça ligada depois da hora de parar?" },
      { tipo: "escrever", opcional: true, chave: "encerrar", pergunta: "Que gesto pequeno pode marcar o fim do seu dia hoje?", exemplo: "fechar o caderno, tomar um banho calmo, deixar o celular longe" },
      { tipo: "respirar", padrao: "simples", puxa: 4, solta: 6, ciclos: 8, texto: "Respire soltando as pendências que ficam para amanhã.", apoio: "Puxe em 4, solte em 6." },
      { tipo: "escolher", max: 1, chave: "palavra",
        pergunta: "Qual sinal de descanso combina com a sua noite?",
        opcoes: ["Luz mais baixa", "Banho com calma", "Celular longe", "Chá quente", "Respirar na cama", "Silêncio"],
        outra: "Outro sinal" },
      { tipo: "texto", seg: 30, texto: "Experimente esse sinal hoje à noite, mesmo que dure só dois minutos." }
    ],
    minima: [
      { tipo: "texto", seg: 40, figura: "ramo", texto: "Diga por dentro: *O que coube hoje já basta. O resto fica para amanhã.*" },
      { tipo: "escolher", max: 1, chave: "palavra",
        pergunta: "Qual sinal de descanso combina com a sua noite?",
        opcoes: ["Luz mais baixa", "Banho com calma", "Celular longe", "Respirar na cama", "Silêncio"],
        outra: "Outro sinal" }
    ],
    palavra: "palavra",
    guarda: ["encerrar", "palavra"],
    leveComVoce: "Hoje à noite, faça o seu sinal de encerramento antes de deitar e deixe o dia descansar.",
    linksNoFecho: [],
    audio: null
  },

  {
    id: "R7", trilhaId: "rotina", n: 7,
    titulo: "O que ficou na sua rotina",
    fase: "fechar", dimensao: "espirito", tempo: 5, minimaMin: 2,
    linha: "Olhar os gestos dos últimos dias e escolher o que continua fora da tela.",
    porque: "Quando você escolhe conscientemente o que funcionou na vida real, o autocuidado deixa de depender do aplicativo e passa a morar no seu cotidiano.",
    tom: {
      pratico: { abre: "Dia 7: colher o que funcionou de verdade no seu dia a dia.", fecha: "O aplicativo guia por minutos; o cuidado continua na sua rotina." },
      espiritual: { abre: "Dia 7: reconhecer a presença que floresceu no comum.", fecha: "Leve consigo o que tocou o seu ritmo nestes dias." }
    },
    completa: [
      { tipo: "respirar", padrao: "simples", puxa: 4, solta: 6, ciclos: 3, texto: "Antes de olhar para trás, três respirações lentas." },
      { tipo: "escrever", opcional: true, longo: true, chave: "percebeu", pergunta: "Qual gesto desta semana mudou mais o seu estado de presença no dia a dia?" },
      R7_PALAVRA,
      { tipo: "ferramenta", nome: "caminho" },
      { tipo: "texto", seg: 20, texto: "Você terminou a trilha Presença na rotina. Ela fica guardada aqui e pode ser refeita quando quiser." }
    ],
    minima: [
      R7_PALAVRA,
      { tipo: "ferramenta", nome: "caminho" }
    ],
    palavra: "palavra",
    guarda: ["percebeu", "palavra"],
    leveComVoce: "Leve a sua palavra escolhida para a semana: deixe ela te acompanhar fora da tela.",
    linksNoFecho: [],
    audio: null
  }
];

export const TRILHAS = [
  {
    id: "voltar",
    nome: TRILHA.nome,
    prefixo: "T",
    descricao: "Sete dias para perceber como você está, entender o que te ajuda e escolher um cuidado possível.",
    dias: 7,
    fases: FASES,
    itens: DIAS
  },
  {
    id: "rotina",
    nome: "Presença na rotina",
    prefixo: "R",
    descricao: "Sete dias para levar o estado de presença para gestos reais do cotidiano: acordar, beber água, comer, pausar e fechar o dia.",
    dias: 7,
    fases: FASES_ROTINA,
    itens: DIAS_ROTINA
  }
];

export function trilhaPorId(id = "voltar") {
  return TRILHAS.find((t) => t.id === id) || TRILHAS[0];
}

export function trilhaDeIdDoDia(id) {
  if (typeof id === "string" && /^R[1-7]$/i.test(id)) return "rotina";
  return "voltar";
}

export function diaDaTrilha(n, trilhaId = null) {
  if (typeof n === "string" && /^[TR][1-7]$/i.test(n)) {
    const tid = trilhaId || trilhaDeIdDoDia(n);
    const numero = Number(n.slice(1));
    const t = trilhaPorId(tid);
    const d = t.itens.find((x) => x.n === numero) || null;
    if (!d) return null;
    return d.leveComVoce ? d : { ...d, leveComVoce: LEVE_TRILHA[d.id] ?? null };
  }
  const numero = Number(n);
  const t = trilhaPorId(trilhaId || "voltar");
  const d = t.itens.find((x) => x.n === numero) || null;
  if (!d) return null;
  return d.leveComVoce ? d : { ...d, leveComVoce: LEVE_TRILHA[d.id] ?? null };
}

export function faseDoDia(n, trilhaId = null) {
  const tid = trilhaId || (typeof n === "string" ? trilhaDeIdDoDia(n) : "voltar");
  const dia = diaDaTrilha(n, tid);
  const t = trilhaPorId(tid);
  return dia ? t.fases.find((f) => f.id === dia.fase) || null : null;
}

/* ------------------------------------------------------------------ o cartão do cuidado possível */

// Regra de escrita do cartão (6.5): sempre "{Momento}: {gesto}.", com a primeira letra do gesto em
// minúscula quando ele vem de uma pastilha; o que a pessoa escreveu fica como ela escreveu. Sem
// momento: "Meu cuidado possível: {gesto}.". A mínima, se houver: "Nos dias difíceis: {mínima}.".
// pastilhas: as do passo 3; passe também os itens de fazBem.coisas, que aparecem ali como pastilhas.
// O momento começa a frase, então ganha a primeira letra maiúscula.
// Devolve { frase, minima } (minima é null quando não há) ou null sem gesto.
export function fraseDoCuidado({ gesto = null, momento = null, minima = null } = {}, { pastilhas = DIA6_GESTOS } = {}) {
  const limpo = (t) => (typeof t === "string" ? t.trim() : "");
  const g0 = limpo(gesto);
  if (!g0) return null;
  const m0 = limpo(momento);
  const n0 = limpo(minima);
  const g = pastilhas.includes(g0) ? g0.charAt(0).toLocaleLowerCase("pt-BR") + g0.slice(1) : g0;
  const m = m0 ? m0.charAt(0).toLocaleUpperCase("pt-BR") + m0.slice(1) : "";
  const comPonto = (t) => (/[.!?…]$/.test(t) ? t : t + ".");
  const cartao = DIAS[5].cartao;
  // A troca usa função para que um "$" escrito pela pessoa não seja lido como padrão de troca.
  const frase = m
    ? cartao.comMomento.replace("{momento}", () => m).replace("{gesto}.", () => comPonto(g))
    : cartao.semMomento.replace("{gesto}.", () => comPonto(g));
  return { frase, minima: n0 ? cartao.minima.replace("{minima}.", () => comPonto(n0)) : null };
}
