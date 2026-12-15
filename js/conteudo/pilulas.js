/*
  Conteúdo: Pílulas do Autoconhecimento (ensinamentos curtos por tema, com leitura offline e lugar pronto
  para vídeos curtos próprios em video/). Mantém 100% privacidade e política de segurança fechada.

  EXPORTS
    PILULAS            lista das pílulas na ordem temática.
    pilula(id)         a pílula com aquele id ("PIL01"...) ou null.
    TEMAS_PILULAS      lista única de temas presentes nas pílulas.

  VÍDEO (quando gravado)
    video: null        ou { arquivo: "video/pilula-01.mp4", poster: "video/pilula-01.jpg", segundos: 120 }
*/

export const PILULAS = [
  {
    id: "PIL01",
    numero: 1,
    tema: "Autossabotagem",
    titulo: "Procrastinação e autossabotagem",
    duracao: "2 min",
    resumo: "Por que adiar nem sempre é preguiça, e como quebrar o ciclo sem culpa.",
    texto: [
      "Muita gente trata a procrastinação como falta de força de vontade. Na maior parte das vezes, ela é uma tentativa do corpo e da mente de fugir de um desconforto: medo de errar, excesso de cobrança ou uma tarefa grande demais sem ponto de partida.",
      "Quanto mais você se culpa por ter adiado, maior fica o peso emocional da tarefa, e mais vontade dá de fugir de novo. A culpa não organiza o dia; ela só consome a energia que faltava para começar.",
      "O caminho mais possível quase nunca é esperar motivação. É diminuir o tamanho do primeiro passo até ele caber em dois minutos: abrir o arquivo, separar três linhas no papel ou escolher só o que depende de você agora."
    ],
    leveComVoce: "Escolha hoje uma tarefa que você vem adiando e reduza o começo dela a um gesto de dois minutos.",
    praticaId: "DESC",
    praticaTexto: "Descarregar a cabeça",
    video: null
  },
  {
    id: "PIL02",
    numero: 2,
    tema: "Respiração",
    titulo: "A importância da respiração",
    duracao: "2 min",
    resumo: "Por que alongar a saída do ar é o atalho mais direto para desacelerar o corpo.",
    texto: [
      "Quando o dia aperta, quase ninguém repara que a respiração ficou curta e alta, presa no peito. Sem perceber, esse ritmo avisa o corpo de que existe alguma urgência o tempo todo.",
      "A respiração é uma das poucas funções do corpo que acontece sozinha, mas que você também pode conduzir quando quiser. Soltar o ar um pouco mais devagar do que puxa envia um sinal físico de desaceleração, mesmo quando a cabeça ainda está agitada.",
      "Você não precisa de uma sala silenciosa nem de meia hora livre. Um minuto respirando mais devagar antes de uma reunião, ao acordar ou ao fechar uma tarefa já muda a forma como o corpo atravessa o resto do dia."
    ],
    leveComVoce: "Antes de começar sua próxima reunião ou tarefa, faça quatro respirações soltando o ar mais devagar.",
    praticaId: "P10",
    praticaTexto: "Soltar mais do que puxa",
    video: null
  },
  {
    id: "PIL03",
    numero: 3,
    tema: "Presença",
    titulo: "Estado de presença na rotina",
    duracao: "2 min",
    resumo: "Como sair do piloto automático usando gestos que você já faz todos os dias.",
    texto: [
      "É fácil achar que autocuidado só existe quando você para tudo, senta em silêncio e abre um aplicativo. Mas a maior parte da vida acontece entre uma obrigação e outra: bebendo água, almoçando, caminhando até a porta.",
      "Se almoçamos passando mensagens e notícias, o corpo até se alimenta, mas a mente continua correndo. Quando você traz um sentido de cada vez para o momento, como sentir o cheiro da comida, o som da água ou a temperatura do copo, o piloto automático se desfaz por alguns instantes.",
      "O objetivo de uma prática curta na tela nunca é te prender ao celular. É treinar esse estado de presença para que você consiga retomar ele no meio do dia comum."
    ],
    leveComVoce: "Na sua próxima refeição ou copo de água, deixe a tela de lado nos primeiros segundos e repare nos sentidos.",
    praticaId: "P25",
    praticaTexto: "Beber água com presença",
    video: null
  },
  {
    id: "PIL04",
    numero: 4,
    tema: "Culpa e ritmo",
    titulo: "Quando a culpa atrapalha o cuidado",
    duracao: "2 min",
    resumo: "Por que falhar um dia não apaga o caminho e como recomeçar leve.",
    texto: [
      "Muitas pessoas desistem de cuidar de si porque acreditam que só vale se for todo dia, sem falhar, com meia hora de silêncio perfeito. Quando um dia corrido impede a prática, vem a frustração e o pensamento de que não adiantou nada.",
      "O cuidado real acompanha as ondas da vida. Há semanas em que cabe mais tempo e semanas em que só cabe um minuto de respiração ou nem isso. Parar por alguns dias não destrói o que você já construiu.",
      "Voltar depois de uma pausa sem se cobrar é parte do próprio aprendizado: a flor descansa, espera e segue de onde parou."
    ],
    leveComVoce: "Se hoje o ritmo estiver apertado, aceite fazer a versão mínima de um minuto sem se cobrar mais.",
    praticaId: "P20",
    praticaTexto: "Reconhecer o cansaço sem brigar",
    video: null
  },
  {
    id: "PIL05",
    numero: 5,
    tema: "Pausas",
    titulo: "Pequenas pausas mudam o ritmo",
    duracao: "2 min",
    resumo: "Por que intervalos curtos entre tarefas protegem a clareza mental.",
    texto: [
      "Quando emendamos uma atividade na outra sem espaço nenhum, o cansaço da tarefa anterior se soma à próxima. No fim da tarde, tudo parece mais difícil do que realmente é.",
      "Uma margem de um ou dois minutos longe da tela, olhando pela janela ou apenas soltando os ombros, funciona como uma vírgula no texto do dia. Ela não faz você render menos; ela evita que a cabeça chegue ao limite sem aviso.",
      "Pequenos gestos se somam: algumas pausas curtas bem colocadas costumam ajudar mais do que esperar pelas férias para respirar."
    ],
    leveComVoce: "Ao encerrar a próxima atividade hoje, faça uma pausa de sessenta segundos antes de abrir a seguinte.",
    praticaId: "P23",
    praticaTexto: "Espaço entre uma coisa e outra",
    video: null
  },
  {
    id: "PIL06",
    numero: 6,
    tema: "Escuta do corpo",
    titulo: "O que o cansaço tenta avisar",
    duracao: "2 min",
    resumo: "Nem todo cansaço é sono: aprender a ouvir de onde ele vem ajuda a responder melhor.",
    texto: [
      "Chamamos tudo de cansaço, mas existem cansaços muito diferentes. Às vezes falta sono; outras vezes o corpo ficou horas parado na mesma posição; em outras, a cabeça recebeu estímulos demais ou você passou dias cuidando de todo mundo menos de si.",
      "Quando tratamos todo cansaço do mesmo jeito, como rolando a tela do celular no sofá, muitas vezes terminamos mais esgotados do que começamos.",
      "Parar por dois minutos para perguntar ao corpo que tipo de cansaço é esse abre escolhas simples: água, movimento leve, silêncio ou simplesmente dormir um pouco mais cedo."
    ],
    leveComVoce: "Da próxima vez que disser que está sem energia, pergunte antes: é sono, corpo parado ou excesso de estímulo?",
    praticaId: "P02",
    praticaTexto: "Que cansaço é esse?",
    video: null
  }
];

export const TEMAS_PILULAS = [...new Set(PILULAS.map((p) => p.tema))];

export function pilula(id) {
  return PILULAS.find((p) => p.id === id) || null;
}
