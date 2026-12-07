---
name: Yan Guilherme, portfólio
description: Parede de azulejos modulares no espírito de Athos Bulcão, em cobalto, amarelo sinal, azul-marinho, céu e branco, com módulos SVG que giram 90°.
colors:
  tile: "#f4f6fa"
  white: "#ffffff"
  grout: "#cfd7e6"
  cobalt: "#1c3faa"
  cobalt-deep: "#142d82"
  sun: "#f6c312"
  ink: "#0b1a3c"
  muted: "#45516f"
  sky: "#d9e3fb"
  on-cobalt: "#dbe4ff"
  on-sun-soft: "#3d3a14"
typography:
  display:
    fontFamily: "Archivo, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "clamp(2.2rem, 4.3vw, 3.9rem)"
    fontWeight: 800
    lineHeight: 1.08
    letterSpacing: "-0.02em"
  numeral:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(2.8rem, 24cqw, 5.5rem)"
    fontWeight: 900
    lineHeight: 0.92
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(1.7rem, 2.6vw, 2.4rem)"
    fontWeight: 800
    lineHeight: 1.08
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(1.2rem, 1.7vw, 1.45rem)"
    fontWeight: 800
    lineHeight: 1.08
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 700
    lineHeight: 1.55
rounded:
  none: "0px"
spacing:
  gap: "6px"
  frieze-gap: "4px"
  edge: "clamp(16px, 3.4vw, 40px)"
  module-pad: "clamp(20px, 2.4vw, 32px)"
components:
  button-primary:
    backgroundColor: "{colors.cobalt}"
    textColor: "{colors.white}"
    rounded: "{rounded.none}"
    padding: "0 22px"
    height: "48px"
    typography: "{typography.label}"
  button-primary-hover:
    backgroundColor: "{colors.cobalt-deep}"
  button-line:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0 22px"
    height: "48px"
  button-line-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
  button-on-cobalt:
    backgroundColor: "{colors.sun}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0 22px"
    height: "48px"
  module-white:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "{spacing.module-pad}"
  module-cobalt:
    backgroundColor: "{colors.cobalt}"
    textColor: "{colors.white}"
    rounded: "{rounded.none}"
    padding: "{spacing.module-pad}"
  module-sun:
    backgroundColor: "{colors.sun}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "{spacing.module-pad}"
  module-sky:
    backgroundColor: "{colors.sky}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "{spacing.module-pad}"
---

# Design System: Yan Guilherme, portfólio

## Overview

**Creative North Star: "A Parede de Azulejos"**

Cada seção da página única é uma parede: uma grade de 4 colunas de quadrados e retângulos unidos por rejunte, onde texto, números, capturas de produto e azulejos de padrão ocupam módulos do mesmo tamanho base. A referência é a modulação de Athos Bulcão: poucas formas simples (quarto de círculo, triângulo, meia-lua, anéis, listras) que mudam de sentido ao girar 90°. A cor vem do azulejo (cobalto, amarelo sinal, azul-marinho, céu) sobre um fundo branco-azulejo frio; o rejunte cinza-azulado é a única linha do sistema.

A voz é de prova antes de promessa: números grandes em Archivo 900, títulos densos em 800 e prosa curta. A densidade é média-alta, com módulos preenchidos e sem respiro decorativo entre eles; o respiro vem do rejunte de 6px e da margem lateral. Tudo é reto, plano e sem sombra de elevação.

**Key Characteristics:**
- Grade modular de 4 colunas (2 no celular) com rejunte de 6px como única divisória.
- Cantos retos em todo lugar; a curva existe só dentro dos motivos SVG.
- Quatro tons de módulo de conteúdo (branco, cobalto, amarelo sinal, céu); o azul-marinho aparece só em azulejos de padrão e como tinta.
- Uma única fonte variável, Archivo, em pesos 400 a 900.
- Um único movimento de entrada (os azulejos da primeira tela giram até a posição) e um gesto de interação (giro de 90°).

## Colors

Paleta de azulejo: um branco-azulejo frio de fundo, cobalto como cor de marca, amarelo sinal como acento quente e azul-marinho como tinta.

### Primary
- **Cobalto Azulejo** (#1c3faa): módulos de destaque (títulos de seção, aviso de semifinal), botão primário, sublinhado do menu, marcadores de lista, cor do cursor e da barra de rolagem.
- **Cobalto Fundo** (#142d82): apenas o estado hover do botão primário.

### Secondary
- **Amarelo Sinal** (#f6c312): módulos de resultado e de ação, botão sobre cobalto, anel de foco, seleção de texto, formas sobre azulejo azul-marinho.

### Tertiary
- **Céu de Azulejo** (#d9e3fb): módulos de apoio (a coluna de IA, o número de telas) e fundo de azulejos de padrão claros.

### Neutral
- **Azul-Marinho Tinta** (#0b1a3c): todo o texto principal, contorno do botão de linha, fundo do botão de pulo e dos azulejos escuros.
- **Branco-Azulejo** (#f4f6fa): fundo da página e do cabeçalho.
- **Branco Puro** (#ffffff): módulo padrão de conteúdo e texto sobre cobalto.
- **Rejunte** (#cfd7e6): o fundo da parede que aparece nos vãos, a borda do cabeçalho e a moldura externa.
- **Cinza-Azulado Suave** (#45516f): texto secundário sobre branco ou céu (classe suave).
- **Branco-Cobalto** (#dbe4ff): texto secundário sobre cobalto.
- **Oliva Escura** (#3d3a14): texto secundário sobre amarelo sinal.

### Named Rules
**The Four Tints Rule.** Um módulo de conteúdo é branco, cobalto, amarelo sinal ou céu, nunca outra cor. O azul-marinho é cor de tinta e de azulejo de padrão, não de módulo de texto.

**The Grout Rule.** O rejunte (#cfd7e6) é a única divisória: aparece como vão de 6px entre módulos, como moldura da parede e como borda do cabeçalho. Não se desenha linha, borda ou cartão adicional.

**The Soft Pair Rule.** O texto secundário muda com o fundo (cinza-azulado no claro, branco-cobalto no cobalto, oliva escura no amarelo); nunca reduz opacidade.

## Typography

**Display Font:** Archivo variável (com system-ui, Segoe UI, Roboto como reserva)
**Body Font:** Archivo variável (mesma família)
**Label/Mono Font:** Archivo (sem fonte mono; algarismos tabulares ativados no corpo)

**Character:** Uma grotesca larga e firme, em eixo de peso de 100 a 900, servida em subconjuntos latin e latin-ext. O contraste vem do peso (400 no corpo, 800 em títulos, 900 em números), não de pares de famílias.

### Hierarchy
- **Display** (800, clamp(2.2rem, 4.3vw, 3.9rem), 1.08): o único H1, na primeira tela, com balanceamento de quebra.
- **Numeral** (900, clamp(2.8rem, 24cqw, 5.5rem), 0.92, -0.04em): os quatro números da primeira tela; escala pela largura do próprio módulo (container query). A unidade abaixo é 800 em clamp(1.05rem, 7cqw, 1.3rem).
- **Headline** (800, clamp(1.7rem, 2.6vw, 2.4rem), 1.08): H2 de cada seção.
- **Title** (800, clamp(1.2rem, 1.7vw, 1.45rem), 1.08): H3 de módulos; a variante "big" sobe para clamp(1.4rem, 2.2vw, 1.8rem).
- **Body** (400, 1.0625rem, 1.55): prosa com máximo de 62ch; o parágrafo de abertura limita em 44ch, o de resultado em 34ch com peso 600.
- **Label** (700, 0.95rem): linha de meta (instituição, período) sob o título de cada módulo, em cor suave.

### Named Rules
**The One Family Rule.** Só Archivo. Hierarquia por peso e por tamanho, nunca por segunda família.

**The Number Is The Headline Rule.** O dado de prova ganha o maior tamanho e o maior peso do módulo; a frase explicativa fica pequena abaixo.

## Layout

Cada seção contém uma parede dentro de um contêiner de 1320px com margem lateral fluida (`--edge`, de 16px a 40px, mais o rejunte). A parede é uma grade de 4 colunas com vão de 6px e linhas mínimas de uma unidade quadrada (`--u`, um quarto da largura menos os vãos), medida por container query. Módulos ocupam 1, 2, 3 ou 4 colunas e 1 ou 2 linhas; azulejos de padrão ocupam uma célula. Seções têm respiro vertical de `--edge` + 14px.

A primeira tela (desktop, 900px ou mais) centraliza a parede na altura da janela menos o cabeçalho; ela abre com o módulo de apresentação (2x2) e quatro módulos de número.

O cabeçalho é fixo, de 60px, com marca à esquerda e cinco âncoras de seção à direita, e uma borda de rejunte de 6px.

Responsivo: até 640px a parede vira 2 colunas e todo módulo largo ocupa as 2; módulos com `h2` voltam a uma linha; capturas ganham proporção própria (1380:782 e 1380:650); o friso de oito azulejos mostra cinco; botões de linha cheia; o menu esconde Trajetória e Formação e a marca perde o nome. Até 420px o padding cai para 18px e títulos quebram palavras longas.

### Named Rules
**The Whole Wall Rule.** Toda linha da parede é preenchida: módulos e azulejos somam 4 colunas (2 no celular). Não deixar célula vazia nem coluna sem preenchimento.

## Elevation & Depth

Sem elevação. A profundidade vem de planos de cor chapados separados pelo rejunte. Não há sombra de elevação, desfoque nem gradiente. O único `box-shadow` de camada é um anel de espalhamento de 6px em cor de rejunte que emoldura a parede, e o anel duplo de foco (contorno amarelo de 3px mais anel azul-marinho de 6px), que é estado de acessibilidade, não profundidade.

### Named Rules
**The Flat Wall Rule.** Superfícies são planas em repouso e em hover; o feedback é troca de cor, sublinhado que cresce ou giro do azulejo, nunca sombra.

## Shapes

Geometria reta: todos os módulos, botões e capturas têm cantos retos (0px). A curva aparece só dentro dos motivos: quarto de círculo, meia-lua, par de quartos em gravata, anéis concêntricos e ponto, ao lado de triângulo diagonal e listras em 45°. Marcadores de lista são quadrados de 8px. A logo é um quadrado cobalto com um quarto de círculo branco.

Imagens de produto (capturas do Persona) preenchem o módulo inteiro sem padding, cortadas pelo módulo; a captura principal em desktop é mostrada inteira (contain).

## Components

### Buttons
- **Shape:** retangular, canto reto (0px), 48px de altura mínima, borda de 2px, padding 0 22px, Archivo 800 1rem.
- **Primary:** cobalto com texto branco; hover para cobalto fundo (#142d82); ativo desloca 2px para baixo.
- **Line:** fundo transparente, texto e borda em azul-marinho; hover preenche de azul-marinho com texto branco.
- **Sobre cobalto:** o primário vira amarelo sinal com texto azul-marinho (hover branco); o de linha vira branco, com hover branco sólido e texto cobalto.
- **Foco:** contorno amarelo de 3px com recuo de 3px mais anel azul-marinho de 6px; sobre amarelo o contorno é azul-marinho e o anel branco; sobre cobalto o anel é branco.

### Módulo (azulejo de conteúdo)
- **Estrutura:** coluna flex com vão de 14px e padding fluido de 20px a 32px; cantos retos, sem borda.
- **Variantes:** branco (padrão), cobalto, amarelo sinal, céu; o texto secundário acompanha o fundo.
- **Links internos:** peso 700, sublinhado de 2px com recuo de 4px; hover para cobalto fora de módulos cobalto.
- **Número:** variante com `b` de 900 e unidade em 800, texto de apoio em 0.98rem.
- **Captura:** módulo sem padding com imagem absoluta que preenche (cover, ancorada no topo à esquerda ou centro; contain em desktop para a tela inicial do Persona).

### Azulejo de padrão (Motif)
- **Caráter:** quadrado de uma célula, com cor de fundo e cor de forma por tom (cobalto com forma branca, branco com forma cobalto, amarelo com forma azul-marinho, céu com forma cobalto, azul-marinho com forma amarela).
- **Interação:** gira 90° a cada passagem do mouse e a cada toque ou clique, com transição de 0.7s; decorativo (`aria-hidden`).
- **Entrada:** só os azulejos da primeira tela animam, girando 180° e crescendo de 0.6 a 1 em 1s, com atraso de 70ms por índice. `prefers-reduced-motion` desliga entrada e transições.
- **Friso:** faixa de 8 azulejos quadrados com vão de 4px dentro do módulo de apresentação (5 no celular).

### Navigation
- Marca (logo 32px mais nome em 800) e links em 600; sublinhado cobalto de 3px que cresce da esquerda no hover, 0.35s. Alvos de 44px. No celular, só três âncoras e a marca sem nome.

### Lista
- Itens em 600 com marcador quadrado de 8px em cobalto (amarelo sobre cobalto).

## Do's and Don'ts

### Do:
- **Do** montar cada seção como uma parede de 4 colunas com vão de 6px e preencher todas as células com módulos ou azulejos.
- **Do** limitar módulos de conteúdo a branco, cobalto, amarelo sinal ou céu, com o par de texto secundário correto para cada fundo.
- **Do** manter cantos retos e superfícies planas; feedback por troca de cor, sublinhado ou giro de 90°.
- **Do** usar números em Archivo 900 como cabeçalho de prova e a frase de apoio pequena abaixo.
- **Do** preservar o anel de foco duplo (amarelo mais azul-marinho) em todos os controles e respeitar `prefers-reduced-motion`.
- **Do** manter alvos de toque de pelo menos 44px (botões em 48px).

### Don't:
- **Don't** usar sombra de elevação, gradiente, cantos arredondados ou cartões com borda; a divisão é o rejunte.
- **Don't** introduzir uma segunda família tipográfica nem peso abaixo de 400 ou acima de 900.
- **Don't** colocar azul-marinho como fundo de módulo de texto; ele é tinta e cor de azulejo de padrão.
- **Don't** animar nada além da entrada dos azulejos da primeira tela e do giro de 90° do azulejo; sem parallax nem rolagem animada.
- **Don't** deixar azulejos de padrão sem função de ritmo ou com semântica para leitor de tela; são decorativos e ocultos.
