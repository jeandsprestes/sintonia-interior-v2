# Áudios guiados (voz humana)

Esta pasta recebe as gravações curtas de voz guiada (de segundos até 3 minutos, com som suave de fundo já mixado, se desejado).

## Formato recomendado
- **Arquivo:** `.m4a` (AAC, 64 kbps, mono) ou `.mp3` (64 a 96 kbps, mono). Um áudio de 2 minutos fica em torno de 1 MB e funciona tanto no iPhone (Safari) quanto no Android (Chrome).
- **Cache offline:** o `sw.js` guarda cada áudio no aparelho **na primeira vez em que a pessoa escuta**, sem pesar na instalação inicial.

## Como ligar um áudio a uma prática ou dia da trilha
Em `js/conteudo/praticas.js` ou `js/conteudo/trilha.js`, substitua `audio: null` por:

```js
audio: {
  arquivo: "audio/p10-respiracao.m4a",
  segundos: 120,
  // opcional: início de cada passo em segundos, para avançar a tela junto com a voz
  marcas: [0, 20, 60, 100],
  // opcional: texto alternativo de transcrição (se omitido, o app monta a transcrição pelos passos)
  transcricao: null
}
```

Assim que `audio` tiver `arquivo`, o cartão ganha automaticamente o selo **COM VOZ**, o tocador exibe a opção **Ouvir a voz guiada** / **Ler transcrição** e ativa os controles de tela bloqueada.
