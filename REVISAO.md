# Revisão do código — Amigos do Silas

Base: versão atual do GitHub (lucasandrela/jogos, commit 40f9022).
Todos os testes foram feitos em Chromium (Playwright) com servidor local.

## Correções aplicadas

| # | Jogo | Problema | Arquivo | Correção |
|---|------|----------|---------|----------|
| 1 | Tadeu | A poeira animada (`.dust`, 160% de largura) vazava da tela e alargava a página. No celular o navegador dava zoom-out e o botão "Seguir os rastros" ficava fora da área visível (toque falhava em 4 de 5 tamanhos de tela). | `jogo tadeu/style.css` | `overflow:hidden` nos fundos + `overflow-x:hidden` em html/body |
| 2 | Clarice | A grade das placas usava `minmax(120px,1fr)` x 3 colunas (376px) e estourava telas de 360px ou menos; armadilhas animadas também ampliavam a página. | `jogo clarice/style.css` | `minmax(0,1fr)`, `.chamber{overflow:hidden}`, fonte menor abaixo de 400px |
| 3 | Silas | `particles.splice` dentro de `forEach` pulava partículas (efeito piscando) e o loop de canvas rodava para sempre. | `jogo silas/script.js` | Laço de trás para frente; o loop só roda enquanto há partículas |
| 4 | Silas | `AudioContext` criado antes de qualquer toque gerava aviso do navegador. | `jogo silas/script.js` | Só cria depois da primeira interação do usuário |

## Já estava correto no GitHub (não alterado)
Caminhos de imagens, som do Silas no `game-ui.js`, `localStorage` protegido (`GameStore`), leitura de pixels do Tadeu removida.

## Sugestões (não aplicadas)
- Renomear pastas com espaço (`jogo bento` -> `jogo-bento`) e atualizar os links do hub.
- Bento: `animateAim` roda em `requestAnimationFrame` o tempo todo; pode iniciar só no modo de mira.
- Silas: `onclick="..."` inline no HTML; migrar para `addEventListener`.
- Em celulares de 640px de altura, a barra de ajuda fixa cobre parte dos botões de resposta até rolar a página (Clarice e Tadeu).

## Não verificado
Safari/iOS e Firefox, aparelhos reais, e a lógica de pontuação/fases em partidas completas.
