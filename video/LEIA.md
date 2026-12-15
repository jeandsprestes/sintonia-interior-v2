# Vídeos das Pílulas do Autoconhecimento

Esta pasta recebe os vídeos curtos temáticos (1 a 3 minutos) das Pílulas em `js/conteudo/pilulas.js`.

## Formato recomendado
- **Vídeo:** `.mp4` (H.264 / AAC, 720p, bitrate em torno de 1 a 1,5 Mbps, `movflags +faststart`). Um vídeo de 2 minutos fica entre 5 e 12 MB.
- **Capa (opcional):** `.jpg` ou `.webp` leve (ex.: `video/pilula-01.jpg`).
- **Privacidade:** os vídeos ficam na própria origem do app (sem rastreadores e sem abrir exceção na política de segurança). O texto completo continua sempre disponível offline.

## Como ligar um vídeo a uma pílula
Em `js/conteudo/pilulas.js`, substitua `video: null` por:

```js
video: {
  arquivo: "video/pilula-01.mp4",
  poster: "video/pilula-01.jpg",
  segundos: 120
}
```
