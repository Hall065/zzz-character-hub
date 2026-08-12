# ZZZ Character Hub — Direção de evolução visual

## Objetivo

Transformar o projeto de uma "wiki de ZZZ com visual bonito" em uma **experiência interativa que, incidentalmente, contém uma wiki**.

A referência de ambição é o site do Lando Norris: não copiar estética, mas adotar a filosofia de transformar navegação, scroll, motion e composição visual em parte do conteúdo ([2025 McLaren Formula 1 Driver — Lando Norris)](https://landonorris.com/).

O projeto também serve como laboratório para ampliar os limites técnicos de frontend.

---

## 1. Princípios gerais

### Informação primeiro, mas apresentada como experiência

Não perguntar apenas:

> "Como mostrar essa informação?"

Perguntar:

> "Qual é a melhor maneira de fazer o usuário experimentar essa informação?"

Cada seção deve ter uma **metáfora visual própria**, derivada do tipo de dado que apresenta.

- Mindscapes → sistema espacial / progressão
- Teams → rede de sinergia
- Relationships → grafo
- Lore → timeline
- Gallery → playground visual
- Skills → skill console / sistema interativo



### Não fazer todas as seções iguais

Manter consistência em:

- tipografia;
- espaçamento;
- linguagem de motion;
- tratamento de imagem;
- cores/acentos derivados do personagem;
- navegação global.

Variar:

- composição;
- interação;
- estrutura;
- comportamento durante scroll.

---



## 2. Stack e responsabilidade

O projeto já possui Next.js, React, TypeScript, Tailwind, GSAP + ScrollTrigger, Lenis, Framer Motion e Three.js / React Three Fiber.

Evitar misturar tecnologias sem necessidade.

- **Framer Motion:** animações locais, hover, entrada/saída, microinterações e estados de UI.
- **GSAP + ScrollTrigger:** timelines complexas, scroll-driven animation, pinning, parallax e storytelling.
- **Lenis:** smooth scroll.
- **Three.js / R3F:** somente quando CSS/SVG/DOM/Canvas não forem suficientes; usar para 3D real, câmeras, ambientes e WebGL.

Não usar WebGL apenas porque "parece mais avançado".

---



## 3. AgentHero

O Hero atual já possui uma boa fundação:

- background em imagem/vídeo;
- personagem separado;
- parallax;
- movimento baseado no mouse;
- springs/motion values;
- HUD/informações;
- animação de entrada.

A evolução deve ser de:

> "elementos que se movimentam"

para:

> **"elementos que respondem ao estado da página"**



### Nível 1 — Bom

- hierarquia tipográfica mais forte;
- microinterações;
- transições de entrada/saída;
- maior profundidade entre background/personagem/UI;
- estados claros de hover/foco;
- tratamento responsivo específico para mobile.



### Nível 2 — Muito bom

Transformar o Hero em uma experiência guiada por scroll:

1. Tela inicialmente dominada pela arte.
2. Pouca informação visível.
3. Usuário começa a fazer scroll.
4. Personagem se desloca.
5. Nome/título muda de escala/posição.
6. Dados básicos entram.
7. Background reage.
8. HUD se reorganiza.
9. Hero começa a se transformar na próxima seção.

O Hero não deve simplesmente terminar ao atingir `100svh`.

Considerar aproximadamente `150–200vh` de espaço efetivo de storytelling se isso melhorar a experiência.

### Nível 3 — Absurdo

Criar uma sequência cinematográfica completa:

- câmera/composição visual muda com scroll;
- personagem atravessa diferentes planos;
- elementos de UI aparecem/desaparecem em sequência;
- artwork usa máscaras/clipping;
- background troca de estado;
- informações entram espacialmente;
- transição Hero → Profile parece contínua.

Usar GSAP + ScrollTrigger para a timeline.

---



## 4. AgentMindscapes

Esta é uma das partes mais promissoras do projeto.

A implementação já possui uma representação espacial dos nodes, incluindo posicionamento orbital, arco para nodes selecionados, nodes individuais, hover, seleção, transições e lógica de estágio/unlock.

**Não substituir essa abordagem por cards tradicionais.**

A ideia deve ser aprofundada.

### Objetivo

Fazer o usuário sentir que está navegando dentro de um sistema de progressão, não simplesmente escolhendo uma aba.

Conceito:

```text
M0
 ↓
M1
 ↓
M2
 ↓
M3
 ↓
M4
 ↓
M5
 ↓
M6
```

mas visualmente espacial.

### Interação desejada

Ao selecionar um Mindscape:

1. Node selecionado ganha importância.
2. Outros nodes se reposicionam.
3. Background pode mudar.
4. Artwork do Mindscape entra.
5. Título aparece.
6. Descrição/efeito entra.
7. Estado anterior sai através de uma transição controlada.
8. Sistema retorna à composição principal.

Referência de duração para transições cinematográficas: aproximadamente `600–1200ms`, ajustando conforme o resultado.

### Mindscape Cinema

Levar o nome a sério:

```text
NODE
 ↓
TRANSITION
 ↓
CINEMA
 ↓
DESCRIPTION
```

Não apenas trocar a imagem instantaneamente.

Pode usar máscaras, blur, scale, clip-path, parallax, expansão do node e timelines GSAP.

---



## 5. AgentProfile

Depois de Hero + Mindscapes, esta deve ser a próxima seção realmente polida.

Objetivo:

> estabelecer definitivamente a linguagem visual da wiki.

Não precisa ser tecnicamente complexa. Deve resolver:

- composição;
- tipografia;
- hierarchy;
- uso de artwork;
- dados básicos;
- transição de/para outras seções.

Idealmente deve parecer uma extensão natural do Hero.

---



## 6. AgentSkills

Não usar simplesmente uma lista de cards.

A seção deve parecer um **skill console** ou sistema de habilidade.

Possibilidades:

- selecionar uma skill muda a composição;
- artwork/ícone entra em destaque;
- dados numéricos aparecem de forma contextual;
- descrição e efeitos entram em sequência;
- vídeos/GIFs/efeitos podem ser usados quando disponíveis;
- navegação entre skills pode ser espacial ou sequencial.

Objetivo:

> "Skill 1 / Skill 2 / Ultimate"

deve parecer uma interface do próprio universo do jogo.

---



## 7. AgentTeams

Representar composição como **rede de sinergia**, não apenas como cards.

Exemplo:

```text
          MIYABI
         /              /            YANAGI ---- SOUKAKU
```

Interações:

- hover em personagem destaca conexões;
- intensidade da conexão pode representar sinergia;
- composição pode reorganizar;
- detalhes do time aparecem sem abandonar a visualização;
- seleção de um personagem pode mudar o foco da rede.

A representação visual deve nascer da natureza relacional dos dados.

---



## 8. AgentRelationships

Usar um **grafo de relacionamentos**.

Personagem atual no centro.

Outros personagens orbitando.

A força/importância da relação pode ser representada por:

- distância;
- tamanho;
- espessura de linha;
- intensidade visual;
- quantidade de conexões.

Interação:

- hover destaca uma relação;
- seleção aproxima/foca;
- dados da relação aparecem;
- grafo pode reorganizar suavemente.

Evitar transformar isso em uma lista de personagem + descrição.

---



## 9. AgentLore

O modelo de dados é adequado para uma **timeline**.

Conceito:

```text
        20XX
          │
          ●──────── Evento 01
          │
        20XX
          │
          ●──────── Evento 02
          │
         NOW
```

Ao navegar:

- evento entra;
- artwork aparece;
- título entra;
- descrição aparece;
- timeline continua.

Possível evolução:

- scroll vertical controlando timeline horizontal;
- eventos grandes ocupando a tela;
- transições cinematográficas;
- imagens e vídeos contextualizando eventos.

Evitar uma parede de texto.

---



## 10. AgentGallery

Tratar como **playground visual**.

Possibilidades:

- masonry;
- imagens sobrepostas;
- cursor interaction;
- hover distortion;
- parallax;
- fullscreen viewer;
- drag;
- zoom;
- máscaras;
- transições de imagem.

É a seção com maior liberdade para experimentação.

---



## 11. Navegação entre seções

A página inteira deve eventualmente parecer uma única experiência.

Evitar:

```text
Hero
↓
seção normal
↓
seção normal
↓
seção normal
```

Buscar:

```text
Hero
  ↓
transformação
  ↓
Profile
  ↓
transformação
  ↓
Skills
  ↓
transformação
  ↓
Mindscape
```

As transições devem dar continuidade à experiência.

Não é necessário fazer toda a página cinematográfica. Escolher pontos de alto impacto.

---



## 12. Direção de arte

A referência do Lando Norris deve ser usada como referência de **ambição e filosofia**, não como estética para copiar.

Extrair:

- storytelling visual;
- scroll como mecanismo de navegação;
- motion como parte da informação;
- imagens como elementos de interface;
- transições cinematográficas;
- composição assimétrica;
- mistura de 2D/3D;
- sensação de experiência, não apenas documento.

---



## 13. Performance

Considerar desde cedo:

- `next/image`;
- lazy loading;
- otimização de assets;
- vídeos comprimidos;
- `poster` para vídeos;
- evitar listeners desnecessários;
- preferir `transform`/`opacity` para animações;
- `will-change` apenas quando realmente necessário;
- reduzir efeitos em mobile;
- respeitar `prefers-reduced-motion`;
- evitar renderização contínua de WebGL quando não estiver visível;
- desmontar experiências pesadas quando apropriado.

Regra:

> efeito visual que destrói FPS não é um bom efeito.

---



## 14. Responsividade

Não fazer "desktop e depois quebrar no mobile".

Algumas experiências precisam de versões diferentes.

Desktop:

- personagem deslocado lateralmente;
- mouse parallax;
- composição larga;
- nodes orbitais.

Mobile:

- composição vertical;
- parallax reduzido;
- nodes reorganizados;
- interações de mouse substituídas por toque;
- menos elementos simultâneos.

Mobile pode ter uma **interpretação diferente** da mesma experiência.

---



## 15. Arquitetura

Não fazer uma grande refatoração agora.

A arquitetura atual já é adequada:

- dados separados da apresentação;
- `Agent` rico;
- componentes por domínio;
- rota dinâmica por slug.

O gargalo atual é principalmente:

> **direção de arte + motion design + interação**

Preservar a estrutura enquanto a camada visual evolui.

---



## 16. Modelo de dados

O modelo atual de Mindscape já é suficiente para a próxima etapa.

Não expandir o schema apenas por antecipação.

Quando surgir uma necessidade visual real, considerar campos adicionais como:

```ts
accent?: string
video?: string
sound?: string
```

ou uma estrutura visual dedicada.

Só adicionar dados quando existir uma funcionalidade concreta que dependa deles.

---



## 17. Ordem de desenvolvimento



### Fase 1 — Hero

- polish;
- scroll-driven storytelling;
- transição Hero → Profile;
- microinterações;
- responsividade.



### Fase 2 — Mindscapes

- seleção cinematográfica;
- estados M0–M6;
- backgrounds;
- transições;
- melhor feedback visual.



### Fase 3 — Profile

Criar a linguagem visual principal.

### Fase 4 — Skills

Criar uma interface interativa própria.

### Fase 5 — Teams / Relationships

Explorar grafos e relações.

### Fase 6 — Lore

Criar timeline cinematográfica.

### Fase 7 — Gallery

Usar como playground experimental.

### Fase 8 — WebGL/3D avançado

Somente depois que os fundamentos de motion e composição estiverem sólidos.

---



## 18. Critério para decidir se um efeito vale a pena

Antes de implementar uma animação/efeito:

1. Isso melhora a compreensão?
2. Reforça a identidade visual?
3. Torna a navegação mais interessante?
4. Representa a natureza dos dados?
5. Ensina alguma técnica nova?
6. O custo de performance é aceitável?

Se a resposta for "não" para praticamente tudo, provavelmente é apenas efeito gratuito.

---



## 19. Meta final

O resultado desejado não é:

> "Uma wiki muito bonita."

É:

> **"Uma experiência interativa de ZZZ na qual a informação da wiki é apresentada através de interfaces que parecem pertencer ao universo do jogo."**

A página deve fazer o usuário pensar menos:

> "Estou lendo uma wiki."

e mais:

> **"Estou explorando um personagem."**

O projeto deve continuar tecnicamente sustentável, componentizado e baseado em dados, mas a apresentação pode ser experimental e ambiciosa.

---



## 20. Próximo objetivo concreto

Antes de construir novas seções, elevar o **AgentHero + AgentMindscapes** ao nível de referência do projeto.

A primeira meta é conseguir uma página de personagem em que:

- o Hero seja memorável;
- o scroll tenha propósito;
- a transição entre Hero e conteúdo seja contínua;
- o Mindscape seja uma experiência;
- a interface tenha uma identidade própria;
- desktop e mobile sejam tratados conscientemente;
- nenhuma tecnologia seja usada apenas por parecer avançada.

Depois disso, usar essa página como **design system experimental** para construir as demais seções.