# Explicações Individuais - Grupo Cuidare

## Integrante: Aparecida
- **Minha contribuição:** Escrevi os textos informativos das páginas `sobre.html` e `cuidados.html` e organizei a parte da foto com texto ao lado.
- **Arquivo e trecho/seletor:** `sobre.html` (seção `#historia-resgate`, classes `.img-float` e `.clear-fix`) e `cuidados.html` (seções `#pilares-cuidados` e `#alerta-alimentos`).
- **Decisão de HTML ou CSS e seu efeito:** Na página `sobre.html`, coloquei `float: left` na foto do cachorro para o texto ficar do lado direito dela, e coloquei uma `<div class="clear-fix"></div>` com `clear: both` logo embaixo para a próxima seção não subir e ficar grudada na imagem.
- **Interação que consigo explicar:** Quando a pessoa muda a cor no `<select id="seletor-fundo">`, o evento `change` chama a função `alterarFundoPainel()`, que lê o `value` da opção escolhida e muda só o `style.backgroundColor` do `#painel-interativo`.
- **Teste ou problema investigado:** Nas primeiras vezes testando `sobre.html`, a seção "Nossa Missão" subiu para o lado da foto e ficou tudo desalinhado, e no celular o texto ficou muito fino ao lado da imagem.
- **O que foi observado e o que foi corrigido:** Colocamos o `clear: both` depois do texto para segurar a seção de baixo no lugar certo e fizemos a imagem ocupar 100% da largura no celular (`float: none`).

---

## Integrante: Kamile
- **Minha contribuição:** Montei a vitrine com os 10 animais para adoção em `contato.html` e fiz a lista de perguntas frequentes (FAQ) em `index.html`.
- **Arquivo e trecho/seletor:** `contato.html` (seção `#vitrine-pets`, classes `.pet-destaque` e `.pet-badge`) e `index.html` (seção `#faq`).
- **Decisão de HTML ou CSS e seu efeito:** No primeiro card (do cachorro Thor), coloquei `position: relative` no card (`.pet-destaque`) e `position: absolute` na etiqueta `.pet-badge`. Isso deixou o selo "Destaque" preso no canto superior direito da foto sem empurrar o texto do card para baixo.
- **Interação que consigo explicar:** Quando clica no botão `#btn-destaque`, o evento `click` ativa a função `destacarPainel()`, que muda o `style.color` do texto para `#E07A5F` e o `style.fontSize` para `19px`, sem mexer na cor de fundo.
- **Teste ou problema investigado:** Nos primeiros testes da vitrine em `contato.html`, o grid dos 10 pets ficou desalinhado, com os cards de tamanhos diferentes e um por cima do outro quando diminuíamos a janela. Além disso, a etiqueta "Destaque" foi parar lá no topo da tela em vez de ficar no card.
- **O que foi observado e o que foi corrigido:** Colocamos `position: relative` no card para prender a etiqueta dentro dele, usamos Flexbox no `.pet-card` para alinhar os botões na mesma altura e ajustamos o grid para virar 1 coluna no celular.

---

## Integrante: Williams
- **Minha contribuição:** Montei a estrutura base das quatro páginas, escrevi o CSS geral em `css/style.css` e fiz o código JavaScript em `js/script.js`.
- **Arquivo e trecho/seletor:** `js/script.js` (funções `alterarFundoPainel`, `destacarPainel` e `restaurarPainel`) e `css/style.css` (`header nav`, `.controles-interativos` e `:focus-visible`).
- **Decisão de HTML ou CSS e seu efeito:** Conectei o `<script src="js/script.js" defer></script>` no `<head>` das páginas e usei `display: flex` com `flex-wrap: wrap` no menu (`header nav`). O `defer` faz o JavaScript esperar o HTML carregar antes de rodar, e o `flex-wrap` faz os links do menu quebrarem linha direitinho no celular sem estourar a tela.
- **Interação que consigo explicar:** Quando clica no botão `#btn-restaurar`, o evento `click` roda a função `restaurarPainel()`, que devolve o fundo (`#FFFDF9`), a cor da letra (`#1B4332`), o tamanho (`16px`) e a opção do `<select>` para os valores originais.
- **Teste ou problema investigado:** Nos primeiros testes, os botões do painel não funcionavam e aparecia erro de `null` no console, e o menu fixo no topo ficava por cima dos títulos quando clicávamos nos links do menu.
- **O que foi observado e o que foi corrigido:** Colocamos `defer` na tag `<script>` para corrigir o erro do console, adicionamos `scroll-margin-top: 140px` nas seções para o menu fixo não tampar os títulos e criamos o `:focus-visible` para facilitar o uso pelo teclado.
