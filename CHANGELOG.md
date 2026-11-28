# Changelog — Antes do Amanhecer

Protótipo digital cooperativo de tabuleiro (arquivo único `antes_do_amanhecer_prot_tipo_digital.html`).
Todas as mudanças abaixo foram aplicadas e validadas (sintaxe JS + smoke test no navegador).

---

## [Não versionado] — 2026-11-27

### 🕳️ Caverna vira o destino final (Colônia = partida segura)
Redesign da jornada: a colônia agora **desperta na Colônia** (santuário de partida) e precisa **chegar à Caverna antes do amanhecer** — a caverna fica no **final**, não no começo.

- **Colônia (🏠):** novo tipo de hexágono de partida (antes "Caverna Inicial" 🕳️). Santuário seguro: predadores não entram e dá **+1 Energia no início do turno**. Sempre revelado, no hexágono inicial.
- **Caverna (🕳️):** novo destino final (antes "Abrigo Seguro" 🏔️). Santuário seguro que **inicia oculto** — só aparece quando revelado por Sonar ou por cartas. Posicionada no hexágono mais distante da partida (distância axial ≥ 3).
- **Vitória:** todos os morcegos + todos os filhotes (com necessidades atendidas) na Caverna; filhotes são acolhidos automaticamente quando o carregador/filhote está na Caverna com a necessidade atendida.
- **Lógica atualizada:** energia de início de turno, exclusões de cartas (Tempestade não nasce em santuário), verificação de santuário (`colony` ou `cave`), busca da caverna para vitória e textos de log.
- **Textos:** ~28 pontos atualizados (tela inicial, meta da partida, banner de início, legenda do mapa, modal "Como Jogar", modais de vitória/derrota, HUD e status dos filhotes).
- **Migração de saves:** saves antigos com os tipos `start_cave`/`safe_shelter` são renomeados automaticamente para `colony`/`cave` ao carregar.

### 📖 Instruções atualizadas para a nova jornada
- **🎯 Objetivo (Como Jogar):** agora explica a jornada completa — a colônia desperta na Colônia (santuário de partida) e precisa atravessar a floresta escura até a Caverna, que começa oculta e só aparece quando revelada por Sonar ou por cartas.
- **📖 Regras Rápidas:** novos itens no topo da lista explicando **Colônia (🏠)** (santuário de partida, +1 Energia, predadores não entram) e **Caverna (🕳️)** (santuário-destino, inicia oculto, revele com Sonar).

### 🔍 Zoom e pan no mapa (celular)
O tabuleiro agora pode ser **ampliado e movido** na tela, para jogar confortavelmente no celular.

- **Pinch-to-zoom:** dois dedos para dar zoom (com centro no ponto do gesto); **arrastar** com um dedo para mover o mapa.
- **Botões de zoom:** ➕ / ➖ / ↺ (reset) + indicador de porcentagem, sobre o tabuleiro.
- **Tela cheia do mapa:** botão de expandir abre o tabuleiro em overlay de tela cheia com os mesmos controles de zoom (fecha pelo botão ou `Esc`).
- **Limites:** zoom de 50% a 400%.
- **Correção de bug (tap vs. arrasto):** o `setPointerCapture` roubava o clique do hexágono — agora o capture só é ativado após movimento > 8px (ou imediatamente no pinch), e cliques após um arrasto real são suprimidos. Tap revela, arrasto só move.

### 📱 HUD em menu lateral deslizante
A barra superior (Rodada, Noite, Filhotes, Alimento, Salvar, Carregar, Como Jogar, Nova Partida) saiu da tela principal e ficou em um **menu lateral que desliza da esquerda**.

- **Botão ☰** no canto **esquerdo** do cabeçalho abre o menu; fecha pelo ✕, clicando fora (backdrop), `Esc` ou "Nova Partida".
- **Layout:** pills empilhadas verticalmente + botões em largura total; largura `min(330px, 88vw)`.
- **Todos os ids originais preservados** — o JS de HUD, salvar/carregar e ajuda continua funcionando sem alterações.
- O botão ☰ só aparece durante a partida (oculto na tela inicial).

### 🐞 Correção: PWA instalada nunca recebia atualizações
O service worker usava cache-first com **nome de cache fixo**, então o app instalado no celular continuava servindo a versão antiga para sempre.

- **Regra nova:** incrementar o sufixo `-vN` do `CACHE_NAME` no `sw.js` a **cada publicação** (v2 → v3 → v4 → v5). O handler `activate` já remove os caches antigos automaticamente.
- Com o próximo acesso, o app instalado baixa o novo service worker, limpa o cache antigo e mostra a versão atual.

---

## [Não versionado] — 2026-11-28

### 📱 Versão PWA (instalável no Android)
O jogo agora é uma **Progressive Web App (PWA)**: pode ser **instalado no navegador do celular** (Chrome/Android) e **jogado offline**, sem precisar de app store.

- **`manifest.webmanifest`:** metadados do app (nome "Antes do Amanhecer", ícones 192/512, `display: standalone`, cores do tema `#090d16`).
- **`sw.js` (Service Worker):** cache-first — baixa e armazena o HTML, manifest e ícones; após a primeira visita o jogo abre **sem internet**.
- **Ícones:** `icon-192.png` e `icon-512.png` (morcego sobre o fundo escuro do jogo, com brilho âmbar).
- **`<head>` do HTML:** `<link rel="manifest">`, `<meta name="theme-color">`, ícones e metadados iOS (`apple-touch-icon`, `apple-mobile-web-app-*`).
- **Registro do SW:** script no fim do `<body>` registra `sw.js` apenas em contexto seguro (`https:` ou `localhost`).
- **GitHub Pages (HTTPS):** o site é publicado via **Settings → Pages → Deploy from a branch** (branch `versao-para-android`, pasta raiz `/`); `index.html` redireciona a URL raiz para o jogo.
- **Como instalar no Android:** abra o jogo via **HTTPS** (ex.: GitHub Pages) → menu ⋮ → **"Instalar app"** / **"Adicionar à tela inicial"**. ⚠️ Não é possível instalar via `file://` (abrir o arquivo direto) — é preciso servir o site por HTTPS.

### 📜 Crônicas da Noite em destaque (card único, ordem cronológica)
Todas as **Crônicas da Noite** (entradas do diário) agora aparecem **em um único card em tela cheia**, no mesmo estilo do aviso de cartas, na **ordem em que aconteceram** (o que aconteceu primeiro fica mais acima).

- **Gatilho:** após **cada ação** (jogada individual) e ao **encerrar o turno** (incluindo Descansar).
- **Card único:** a **carta comprada** (quando o turno termina) aparece como **cabeçalho** do card (badge, ícone, título e descrição), e as **novas crônicas** ficam em lista logo abaixo — tudo em um só card, sem slides.
- **Ordem cronológica:** a lista mostra as crônicas da mais antiga (topo) para a mais recente (base), exatamente na ordem em que aconteceram.
- **Somente novas:** apenas as entradas ainda não vistas entram no card; as já exibidas não se repetem.
- **Sem carta no meio do turno:** nas ações 1 e 2 (que não encerram o turno e não compram carta), o card usa o cabeçalho genérico "Crônicas da Noite" e mostra apenas as crônicas novas.
- **Navegação:** um clique no card fecha e retorna ao jogo ("Clique para retornar ao jogo").
- **Estilo:** cada crônica usa a cor de destaque do seu tipo (info/boa/aviso/perigo); a lista rola internamente se ficar alta.
- **Partida carregada:** ao carregar um save, as crônicas antigas são marcadas como vistas e não reaparecem.

### 🍼 Aviso de necessidade atendida + mudança de status do filhote
Quando a necessidade de um filhote é atendida (alimentar, acalmar ou confortar), agora aparece um **toast em destaque** na tela e o **status do filhote muda** no painel.

- **Toast animado:** um aviso flutuante aparece no canto da tela com o emoji do estado atendido, o título "Necessidade de Filhote X atendida!" e uma descrição de quem atendeu e o que foi feito (ex.: "Raposa-voadora alimentou o filhote — agora está alimentado."). O toast some automaticamente após ~3 segundos com animação de saída.
- **Mudança de status no painel:** o filhote passa a exibir o emoji e o rótulo do estado atendido em vez do estado pendente:
  - 🍒 Faminto → **😋 Alimentado**
  - 😨 Medroso → **😌 Acalmado**
  - 😴 Sonolento → **😊 Confortado**
- **Tag "Atendido":** o selo de status do filhote muda de "Pendente" para "Atendido" quando a necessidade é resolvida.
- **Carta do morcego:** o filhote carregado também exibe o emoji do estado atendido na carta do morcego.
- **Abrigo:** quando um filhote faminto chega ao Abrigo com um morcego carregando alimento, ele é alimentado automaticamente e o mesmo toast/status é aplicado.
- **Correção de bug:** o botão "Cuidar Filhote" agora **prioriza um filhote com necessidade pendente** entre os candidatos no mesmo hexágono. Antes, ele sempre mirava o primeiro filhote da lista — então, após atender o Filhote 1, era impossível atender o Filhote 2 no mesmo hexágono. Agora, se o primeiro já foi atendido, o cuidado avança automaticamente para o próximo filhote pendente.

### 🔋 Morcego Exausto: só pode Descansar
Quando um morcego fica com **0 de Energia**, a única ação permitida é **Descansar** (ou Encerrar Turno).

- **Botões desabilitados:** Voar, Pulso de Sonar, Pegar/Coletar, Pousar Filhote, Passar/Apoiar e Cuidar Filhote ficam bloqueados com 0 energia — mesmo com cartas de voo/sonar gratuito (Voo Livre, Eco Favorável).
- **Tag "EXAUSTO":** aparece em destaque no painel do morcego ativo enquanto a energia estiver zerada.
- **Proteção dupla:** além dos botões desabilitados, os handlers de cada ação verificam a energia e exibem a dica "Exausto! A única ação disponível é Descansar."
- **Exceção:** se o morcego estiver no meio de um Pulso de Sonar (1º hexágono já escolhido), o botão de Sonar permanece ativo apenas para concluir o 2º hexágono.
- **Ajuda:** aviso da regra adicionado no modal de instruções (Estrutura do Turno).

### 🧭 Novo layout: ações acima do tabuleiro
A barra de ações foi movida de **abaixo** para **acima** do tabuleiro, encurtando o fluxo "escolher ação → clicar no hexágono".

- **Acima do mapa:** identidade do morcego ativo (nome, habilidade, Energia, Carga, Ações X/3) + os 6 botões de ação em uma linha horizontal (Voar, Sonar, Pegar/Coletar, Pousar, Passar/Apoiar, Cuidar).
- **Abaixo do mapa:** apenas 💤 Descansar e 🌙 Encerrar Turno + a dica de ação contextual.
- **Responsivo:** 6 colunas em telas largas, 3 em tablets e 2 em telas estreitas.
- Botões levemente compactados para caberem na linha sem quebrar o layout.

### 🎯 Limite de 3 ações por turno individual
Cada morcego agora pode realizar **no máximo 3 ações** por turno (qualquer combinação de Voar, Sonar, Pegar/Coletar, Pousar, Passar/Apoiar e Cuidar). Ao usar a 3ª ação, o **turno encerra automaticamente** e a vez passa ao próximo morcego.

- **Contador na tela:** o painel do morcego ativo exibe "Ações: X/3" ao lado de Energia e Carga, atualizado a cada ação.
- **Descansar não consome ação:** 💤 Descansar continua encerrando o turno, mas **não** conta como uma das 3 ações.
- **Sonar do Morcego-orelhudo = 1 ação:** o pulso em 2 passos (escolher os 2 hexágonos) conta como **uma única ação** — o contador só avança quando o pulso é concluído (2º hex ou encerramento com 1).
- **Encerramento automático:** ao atingir 3 ações, o log registra "X usou todas as 3 ações — turno encerrado." e o turno avança normalmente (com a compra de carta do deck ativo).
- **Botão "Encerrar Turno"** continua disponível para encerrar antes de usar as 3 ações.
- **Modal "Como Jogar"** e **save/load** atualizados (o contador é persistido e restaurado).

### 🃏 Compra de carta após cada jogada individual
A carta do deck ativo agora é comprada **após CADA turno individual** (a jogada de cada morcego), em vez de no fim da rodada com intervalo.

- **Ritmo novo:** 1 carta a cada turno, para os **dois decks** (Noite e Amanhecer), sem intervalo entre compras.
- **Antes:** Deck da Noite comprava 1 carta a cada 2 rodadas; Deck do Amanhecer, 1 a cada rodada.
- **Névoa/Lua Nova:** o efeito de névoa agora dura **1 turno** (é limpo antes da compra, então uma carta de névoa comprada vale no turno do próximo morcego). Textos das cartas e do modal atualizados ("no próximo turno").
- **Removido** o contador `turnsSinceDraw`/limiar de compra (estado, save/load e textos de HUD/modal "Como Jogar" atualizados para "1 por turno").
- **Botão** "🌙 Encerrar Turno & Comprar Carta da Noite" agora descreve exatamente o que acontece a cada turno.

### 📡 Sonar do Morcego-orelhudo: escolha dos 2 hexágonos
O **Morcego-orelhudo** agora **escolhe quais os dois hexágonos** seu Pulso de Sonar revela, em vez de revelar automaticamente o alvo + o primeiro vizinho não revelado.

- **Fluxo em 2 passos:** ative o sonar → clique no **1º hexágono** (revelado na hora, marcado com selo "1º" e contorno âmbar) → clique no **2º hexágono** dentro do alcance para completar o pulso.
- **Encerrar com 1:** clicar no **mesmo 1º hex** de novo encerra o pulso revelando apenas 1 hexágono (útil quando só há 1 alvo interessante no alcance).
- **Energia:** o pulso custa 1 Energia no total (não por hex), como antes.
- **Outros morcegos** (ex.: Raposa-voadora) mantêm o pulso único original — 1 hex por pulso.
- **Texto da habilidade, modal "Como Jogar" e subrótulo do botão** atualizados para deixar a escolha explícita ("2 hexes (você escolhe)").
- Estado transitório `sonarFirstHexId` limpo ao encerrar o turno e ao carregar jogo salvo.

---

## [Não versionado] — 2026-11-27

### 😴 Regra do Descanso
- **Descansar agora encerra o turno obrigatoriamente.** Ao usar a ação 💤 Descansar (+2 Energia), o turno do morcego termina na hora e a vez passa ao próximo morcego (com a compra de carta do deck ativo após o turno, como de costume).
- **Rótulo do botão** atualizado para deixar a regra explícita: "💤 Descansar (+2 Energia, encerra o turno)".
- **Modal "Como Jogar":** a descrição da ação de Descansar agora menciona que encerra o turno obrigatoriamente.

---

## v0.1.0 — 2026-11-28

### 🃏 Sistema de Dois Baralhos (16 → 24 cartas)
Reestrutura o baralho da noite em **dois decks** para garantir que **O Amanhecer** nunca apareça cedo e que o aviso (**Primeiros Raios**) sempre venha antes dele — pensado para a futura versão física (cartas embaralhadas).

- **Deck da Noite (16 cartas):** comprado **1 carta a cada 2 rodadas**. Contém os eventos da noite + **Lua Nova** (nova) + **Primeiros Raios** (aviso).
- **Deck do Amanhecer (8 cartas):** ativado quando **Primeiros Raios** é comprada; comprado **1 carta por rodada**. Contém os eventos finais + **O Amanhecer**.
- **8 cartas novas:**
  - **Lua Nova** (Clima/aviso): sonar cai para alcance 1 nesta rodada.
  - **Vento Cortante** (Clima/aviso): todos os morcegos perdem 1 Energia.
  - **Tempestade Súbita** (Clima/perigo): 1 hexágono aleatório vira Tempestade (nunca santuário, ninho, serpente ou hex ocupado).
  - **Canto da Coruja** (Predador/perigo): Coruja entra em Alerta e avança 2 hexágonos.
  - **Serpente em Movimento** (Predador/info): Serpente muda para outra árvore frutífera.
  - **Abrigo Provisório** (Alívio): todos os morcegos ganham +1 Energia.
  - **Colheita Abundante** (Floresta): +1 alimento em uma árvore frutífera aleatória.
  - **Eco Duplo** (Ecolocalização): o próximo Pulso de Sonar revela 3 hexágonos (alvo + 2 vizinhos).
- **Correção de bug:** no modo antigo, em "Tenso" o **Primeiros Raios** podia sair **depois** do Amanhecer. Agora o aviso é estruturalmente anterior.
- **HUD:** o pill do baralho mostra os dois contadores (`Noite: N · Amanhecer: M`); o contador do Amanhecer só aparece após a troca de deck.
- **Save/Load:** persiste `deckNoite`, `deckAmanhecer`, `activeDeck`, `turnsSinceDraw` e `doubleEchoNext`; saves antigos (deck único) são reconstruídos automaticamente.
- **Remoções:** seletor de dificuldade "Equilibrado/Tenso" (a posição do Amanhecer agora é estrutural) e o ajuste de "Comprar Carta" no playtest (a cadência agora é fixa por deck).
- **Modal "Como Jogar":** seção de baralho reescrita para os dois decks, listando as 8 cartas novas.

> **Nota de cadência:** "1 carta por rodada" é interpretado como **por rodada completa** (fim de rodada, quando o turno volta ao primeiro morcego), não por turno individual de cada morcego — mais simples para a versão física e com melhor ritmo.

---

## [Não versionado] — 2026-11-27

### 🐛 Correções de Regras (alinhamento com o GDD)
- **Tempestade (§5):** separou o custo de entrada do custo de saída.
  - `stormHit` → -1 Energia na **primeira** travessia (uma única vez).
  - `stormCleared` → +1 Energia para **sair** até que um morcego realmente atravesse.
  - Validado com teste de unidade do estado (11/11 casos).
- **Coruja (§6.1):** reescrita da lógica de patrulha e ataque.
  - Patrulha apenas hexágonos **revelados**, excluindo santuários e tempestades.
  - Dano escalonado: **-1 em Espreita**, **-2 em Alerta**.
  - Alvo: prioriza morcego carregando filhote Faminto (fora de santuário); senão, o mais próximo fora de santuário.
  - **Nunca** entra em `start_cave` ou `safe_shelter` nem ataca morcegos dentro deles.
- **Ninho da Coruja (§5):** alerta só é disparado ao entrar **sem** revelação prévia por sonar.
- **Serpente (§6.2):** emboscada também ao **coletar** fruta na árvore dela sem sonar prévio (-1 Energia + solta 1 alimento).
- **Flag `revealedBySonar`:** adicionada no sonar (alvo + revelação extra do orelhudo) para suportar as regras acima.
- **Filhote Sonolento (§4):** restrição dinâmica — se o morcego carregador ficar com 0 Energia, o filhote é pousado automaticamente (antes só checava no momento de pegar).

### ✨ Novos Recursos
- **Linha de intenção da Coruja:** traço tracejado + seta no tabuleiro SVG apontando o próximo passo, colorido pelo estado de alerta.
- **Estatísticas da partida:** 8 indicadores no modal de resultado (Rodadas, Minutos, Energia Gasta, Voos, Pulsos de Sonar, Alimentos Colhidos, Ataques Sofridos, Filhotes Acolhidos).
- **Efeitos sonoros (WebAudio procedural):** sonar, batida de asas, coleta, coruja, perigo, sucesso e amanhecer — sem arquivos externos.
- **Animação de sonar:** ondulação (ripple) no hexágono alvo.
- **Tint de amanhecer:** overlay `#dawn-tint` ativado pela carta "Primeiros Raios".
- **Salvar / Carregar (localStorage):** botões no HUD + "Continuar Partida Salva" na tela inicial; compatível com saves antigos (defaults defensivos).

### 🃏 Baralho da Noite (12 → 16 cartas)
- **Voo Livre** (Cooperação): próximo voo custa 0 Energia (mesmo com 0 Energia).
- **Céu que Limpa** (Clima): limpa todas as tempestades (remove custo de saída).
- **Coruja em Repouso** (Predador): a Coruja volta a Espreita (alerta desligado).
- **Serpente em Retirada** (Predador): a Serpente desliga o alerta.
- Estado `freeFlightNext` integrado a save/load e ao botão de voo ("0 Energia (Voo Livre!)").

### 📖 Instruções Detalhadas
- **Modal "Como Jogar"** com 8 seções: Objetivo, Estrutura do Turno, Espécies, Filhotes e Necessidades, Terrenos, Predadores, Baralho da Noite (16 cartas) e Dicas.
- Botões "❓ Como Jogar" no HUD e na tela inicial.

### 🎨 Identidade Visual
- **Ícones de morcego:** as 4 espécies agora usam 🦇 (diferenciação por cor: orelhudo `#0891b2`, raposa `#d97706`, pescador `#2563eb`, vampiro `#be123c`).
- **Revelação de carta em destaque:** overlay `#card-reveal` (z-index 80) mostra cada carta da noite com ícone, selo, título, descrição e cor de destaque por tipo (perigo/aviso/bom/info); fecha ao clicar.
- **Meta da Partida (tela inicial):** caixa destacada que mostra quantos **morcegos**, **filhotes** e **alimentos** precisam chegar ao Abrigo Seguro; atualiza dinamicamente ao mudar o número de jogadores/filhotes.
- **HUD de alimento:** agora exibe `possuído/meta` (ex.: `0/1`).
- **Ícone de filhote corrigido:** substituído 🐣 (pintinho) por 🦇 — morcegos são mamíferos, não nascem de ovos.
- **Fralda nos filhotes:** novo ícone SVG de filhote de morcego com fralda, aplicado em 5 pontos (HUD, caixa de meta, modal de ajuda, tokens do mapa e painel de status). Morcegos adultos permanecem 🦇 simples.
- **Coruja respeita a névoa de guerra:** o token 🦉 (e a linha de intenção) só aparece quando o hex da coruja é **revelado** (sonar/ao entrar) ou quando ela entra em **Alerta** — antes disso o painel de status mostra "Desconhecida". Alinha a coruja ao comportamento da serpente.

---

## [Base] — Protótipo original
- Tabuleiro hexagonal (16 peças) em SVG com névoa de guerra.
- 4 espécies de morcego com habilidades distintas.
- Mecânicas de voo, sonar/ecolocalização, coleta, cuidado de filhotes e revezamento.
- 3 arquétipos de filhote (Faminto, Medroso, Sonolento).
- Predadores (Coruja e Serpente) e baralho de eventos da noite.
- Condições de vitória/derrota, tela de configuração e aba de playtest.
