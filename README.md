# Sintonia Interior

Autocuidado possível, no seu ritmo. Um app de práticas curtas de autocuidado que roda no navegador: pergunta como você chega e quanto tempo tem, e sugere um passo do tamanho do seu dia.

Esta é a versão 0.2, evoluída para uso contínuo ao longo dos meses. Para usar, abra https://jeandsprestes.github.io/sintonia-interior-v2/ no celular ou no computador; no celular, dá para adicionar à tela de início.

## Novidades da versão 0.2
- **Leve com você:** convites curtos e rotativos no fecho de cada prática para levar o estado de presença para gestos reais do dia a dia (água, almoço, transições de trabalho).
- **Uso contínuo sem repetição:** acervo ampliado de 18 para 27 práticas (3 por combinação de estado e tempo), rotação que evita repetir a última prática, revisão gentil do cuidado possível após 30 dias e bloco "O que mais te ajudou" em Semana.
- **Segunda trilha curta de 7 dias:** além de *Voltar para mim*, o app traz a trilha *Presença na rotina* e orientações claras de continuidade ao concluir uma trilha.
- **Voz guiada com transcrição (seção 8.2):** tocador pronto para receber gravações em `audio/` com alternância entre ouvir e ler, suporte à tela bloqueada e cache sob demanda.
- **Pílulas do autoconhecimento:** seção temática dentro de Práticas com leitura curta offline, espaço pronto para vídeos próprios em `video/` e ponte direta para a prática relacionada.

## Como abrir no computador

O app é feito só de HTML, CSS e JavaScript, sem etapa de montagem. Basta servir a pasta com qualquer servidor estático. Por exemplo, com Python, na pasta deste repositório:

```
python -m http.server 8000
```

e abrir `http://localhost:8000/` no navegador. Abrir o `index.html` direto do disco não funciona, porque os módulos de JavaScript pedem um servidor.

## Seus dados

Tudo o que você registra fica guardado só no navegador, neste aparelho. Não há conta, servidor, anúncios ou análise de uso, e a própria página bloqueia conexões para fora. Em Ajustes, Seus dados, dá para guardar uma cópia num arquivo, trazer uma cópia de volta ou apagar tudo.

Depois da primeira visita, o app funciona sem internet.

## Aviso

O Sintonia Interior é um apoio para o dia a dia. Ele não é terapia e não substitui acompanhamento psicológico, consulta médica nem atendimento de emergência.

Se estiver em sofrimento intenso, fale com alguém agora: o CVV (Centro de Valorização da Vida) atende de graça, 24 horas, pelo telefone 188 e pelo site cvv.org.br. Em risco imediato à vida, ligue 192 (SAMU).

## Licenças

As fontes Fraunces, Mulish e Josefin Sans estão em `fonts/`, sob a licença SIL Open Font License 1.1 (arquivos `OFL-*.txt`).
