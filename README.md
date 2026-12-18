# Cuidare - Um novo lar com amor

## 1. Sobre o Projeto
- **Nome do Site:** Cuidare - Um novo lar com amor
- **Tema e Objetivo:** Site sobre adoção responsável de cães e gatos resgatados, com dicas de cuidados e formulário para quem quer adotar.
- **Grupo:** Aparecida Soares de Araújo, Kamile Candice Lins Maia Bezerra e Williams Silva Alves.

## 2. Páginas e Arquivos
- `index.html`: Página inicial com apresentação do site, atalhos para as outras páginas, painel que muda de cor e perguntas frequentes (FAQ).
- `sobre.html`: Conta como o projeto funciona, a história dos resgates e nossos objetivos.
- `contato.html`: Mostra 10 pets para adoção e tem o formulário que envia os dados direto para o WhatsApp.
- `cuidados.html`: Dicas básicas de alimentação, vacinas, segurança em casa e o que o pet não pode comer.
- `css/style.css`: Arquivo de estilo único usado nas quatro páginas.
- `js/script.js`: Arquivo JavaScript conectado com `defer` que faz os botões e o formulário funcionarem.
- `img/`: Pasta com as fotos dos animais.

## 3. Como Abrir e Testar
1. Baixe a pasta do projeto com todos os arquivos (`css`, `js` e `img`).
2. Abra o arquivo `index.html` no navegador.
3. Na página inicial, desça até a parte **"Personalize o Aviso de Adoção"** para testar as mudanças de cor e texto.

## 4. Onde Usamos Cada Recurso do CSS (`css/style.css`)
- **Flexbox:** Usado no menu de cima (`header nav`), nos botões (`.cta-buttons`), nos controles do painel (`.controles-interativos`) e no formulário (`.adocao-form`).
- **Float e Clear:** Usado em `sobre.html` na imagem do cachorro (`.img-float` com `float: left`) e na div logo abaixo (`.clear-fix` com `clear: both`) para o texto ficar ao lado da foto sem bagunçar o resto da página.
- **Position Relative e Absolute:** Usado em `contato.html` no primeiro card de pet (`.pet-destaque` com `position: relative`) para colocar a etiqueta "Destaque" (`.pet-badge` com `position: absolute`) no canto da foto.

## 5. Como Funciona a Parte Interativa (`js/script.js`)
O componente que muda é o quadro de aviso `#painel-interativo` na página `index.html`:
- **Seletor de cor (`#seletor-fundo`):** Quando muda a opção (`change`), chama a função `alterarFundoPainel()`, pega o valor escolhido (`value`) e muda o `style.backgroundColor` só desse quadro.
- **Botão Destacar (`#btn-destaque`):** Quando clica (`click`), chama a função `destacarPainel()` e muda `style.color` e `style.fontSize` do texto.
- **Botão Restaurar (`#btn-restaurar`):** Quando clica (`click`), chama a função `restaurarPainel()` e volta as cores, o tamanho da letra e o seletor para o jeito que estavam no começo.

### Cores e Tamanhos Usados no Quadro
- **No começo (Padrão):** Fundo `#FFFDF9`, texto `#1B4332` e fonte `16px`.
- **Opções de fundo:** `#FFFDF9` (Branco Creme), `#D8F3DC` (Verde Menta), `#F4F1DE` (Areia) e `#1B4332` (Verde Escuro).
- **Quando clica em Destacar:** Texto `#E07A5F` (Terracota) e fonte `19px`.

## 6. O Que Cada Um Fez
- **Aparecida:** Escreveu os textos de `sobre.html` e `cuidados.html` e organizou as dicas de saúde dos pets.
- **Kamile:** Montou os 10 cards de pets em `contato.html`, escolheu as fotos, fez o FAQ do `index.html` e testou no celular.
- **Williams:** Criou a estrutura das páginas HTML, montou o `css/style.css` e programou as funções no `js/script.js`.

## 7. Testes que Fizemos e Problemas Resolvidos
### Testando em Dois Tamanhos de Tela
- **Tela grande (`1280px`):** Nas primeiras vezes testando `contato.html`, o grid dos 10 pets ficou desalinhado e com um card por cima do outro porque faltava espaçamento e o tamanho das colunas estava quebrando. Também percebemos que o menu fixo tampava o título quando clicávamos no FAQ. Arrumamos colocando `gap: 22px` no `.pets-grid` e `scroll-margin-top: 140px` nas seções.
- **Tela de celular (`375px`):** Quando diminuímos a tela, os 3 cards lado a lado ficaram muito apertados e a imagem com `float: left` em `sobre.html` deixava o texto espremido. Resolvemos mudando o grid para 1 coluna e tirando o `float` da imagem em telas menores de `768px`.

### Testando os Botões e o Console
- **Abrir a página:** No começo, esquecemos de colocar `defer` na tag `<script>` e deu erro no console dizendo que não achou o `#painel-interativo`. Depois que colocamos `defer`, carregou tudo certinho sem erros.
- **Trocar cores no seletor:** Testamos duas cores diferentes e só o quadro de aviso mudou de cor, sem afetar o resto do site.
- **Clicar em Destacar Texto:** A letra ficou maior (`19px`) e mudou de cor (`#E07A5F`), mantendo a cor de fundo que estava selecionada.
- **Clicar em Restaurar Padrão:** Tudo voltou para o estado inicial e depois testamos escolher outra cor no seletor e continuou funcionando normal.
- **Usar só o teclado:** Apertando `Tab`, deu para chegar em todos os botões e no seletor com a borda laranja aparecendo bem clara.

## 8. Uso de IA e Fontes
Usamos a IA para ajudar a escolher uma paleta de cores com boa leitura e tirar dúvidas sobre como usar `float`/`clear`.
