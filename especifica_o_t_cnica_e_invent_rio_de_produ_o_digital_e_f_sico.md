# Especificação Técnica & Inventário de Produção
## **Antes do Amanhecer** — Roadmap Digital → Físico

---

## Parte 1: Arquitetura para Implementação Digital

Para evoluir o protótipo HTML/JS atual para uma versão digital completa (Web, Desktop via Electron/Tauri, ou port para **Godot 4 / Unity**), utilize a arquitetura orientada a estados abaixo.

### 1.1. Modelo de Dados (JSON Schema Canônico)
Manter o estado da partida serializável em JSON permite salvar partidas, implementar multiplayer assíncrono/online e rodar simulações automáticas de balanceamento:

```json
{
  "meta": {
    "round": 1,
    "turnIndex": 0,
    "difficulty": "fair",
    "drawMode": "every_turn",
    "firstRaysSeen": false,
    "fogActive": false,
    "freeSonarNext": false
  },
  "map": {
    "hexes": [
      {
        "id": "hex-0",
        "q": -2,
        "r": 1,
        "type": "start_cave",
        "revealed": true,
        "foodTokens": 0,
        "stormCleared": false
      }
    ]
  },
  "entities": {
    "bats": [
      {
        "id": "bat-1",
        "speciesId": "orelhudo",
        "hexId": "hex-0",
        "energy": 4,
        "maxEnergy": 5,
        "carryCapacity": 2,
        "carriedBabies": [],
        "carriedFood": 0
      }
    ],
    "babies": [
      {
        "id": "baby-1",
        "needType": "faminto",
        "needFulfilled": false,
        "startled": false,
        "hexId": "hex-0",
        "carriedByBatId": null,
        "inShelter": false
      }
    ],
    "predators": {
      "owl": { "hexId": "hex-12", "alert": false, "nextTargetHexId": "hex-9" },
      "serpent": { "hexId": "hex-4", "alert": false }
    }
  },
  "deck": {
    "drawPile": ["owl_1", "moths_1", "dawn"],
    "discardPile": []
  }
}
```

### 1.2. Máquina de Estados da Partida (FSM)
1. `SETUP`: Seleção de jogadores ($2\text{–}4$), quantidade de filhotes ($2\text{–}3$) e dificuldade.
2. `PLAYER_TURN_IDLE`: Aguardando escolha de ação do morcego ativo; calcula e destaca hexágonos válidos para `FLY` e `SONAR`, além da linha de intenção da Coruja.
3. `RESOLVE_ACTION`: Executa movimento/sonar/cuidado, aplica gatilhos de terreno e atualiza o estado de `ALERTA` dos predadores.
4. `CHECK_VICTORY`: Verifica acolhimento automático no `safe_shelter` e condição global de vitória.
5. `NIGHT_EVENT_PHASE`: Compra carta do topo do `drawPile`, executa efeito climático ou movimento da Coruja/Serpente e verifica `O Amanhecer`.
6. `GAME_OVER`: Exibe tela de resultado com estatísticas da partida (rodadas jogadas, energia gasta, filhotes salvos).

### 1.3. Checklist de Implementação Digital (Próximos Passos)
* **Áudio Procedural / SFX:** Adicionar efeitos sonoros sutis para *Pulso de Sonar* (onda acústica), *bater de asas*, *pio da coruja* ao entrar em Alerta e *canto de pássaros* no Amanhecer.
* **Animações de Feedback:** Onda radial animada no hexágono ao usar Sonar; animação de deslocamento suave dos peões e indicador pulsante nos Santuários.
* **Telemetria de Playtest:** Registrar taxa de vitória por combinação de espécies e rodada média de chegada ao Abrigo Seguro para calibrar o tamanho do baralho ($12$ vs. $14$ cartas).

---

## Parte 2: Inventário de Componentes para Protótipo Físico (PnP e Fábrica)

Todo o sistema foi projetado para caber em uma **caixa compacta/média (aprox. $22 \times 22 \times 5\text{ cm}$)** com baixo custo de ferramental:

### 2.1. Peças de Tabuleiro (Cartonado 1,8mm a 2,0mm)
* **16 Tiles Hexagonais Modulares** ($75\text{ mm}$ ponta a ponta):
  * $1\times$ Caverna Inicial (verso exclusivo com ícone de início e selo *Santuário*).
  * $1\times$ Abrigo Seguro (verso padrão de *Floresta Escura*, frente com selo *Santuário*).
  * $4\times$ Árvore Frutífera, $2\times$ Rio Noturno, $4\times$ Clareira Tranquila, $2\times$ Ninho de Coruja, $2\times$ Tempestade / Espinhos (todos com verso idêntico de *Floresta Escura*).

### 2.2. Cartas (Papel Couché 300g, tamanho Poker $63 \times 88\text{ mm}$)
* **4 Tabuleiros/Cartas Individuais de Espécie** ($100 \times 140\text{ mm}$ ou Poker): com trilha de Energia ($0$ a $5$), espaços de Carga ($2$ ou $3$) e resumo da habilidade.
* **12 Cartas de Eventos da Noite** (podendo expandir para $18$ na edição final):
  * Verso: *Céu Estrelado / Relógio Lunar*.
  * Frente: Título, faixa de cor por categoria (Perigo, Clima, Alívio, Relógio) e texto direto.
* **4 Cartas de Referência Rápida (Auxílio ao Jogador):** Resumo de custos de ação, necessidades dos filhotes e regras de Santuário.

### 2.3. Peões, Miniaturas e Marcadores (Madeira ou Acrílico)
* **4 Peões de Morcego Adulto** (cores distintas: Ciano, Âmbar, Azul, Carmim).
* **3 Fichas / Meeples de Filhote** com encaixe ou marcador dupla-face de necessidade (*Faminto*, *Medroso*, *Sonolento*) e lado *Atendido / Calmo*.
* **2 Peões de Predador com Base Dupla-Face:**
  * **Coruja-do-Mato** (base/anel giratório ou ficha dupla-face: lado *Espreita* amarelo / lado *Alerta* vermelho com seta direcional).
  * **Serpente das Árvores** (ficha dupla-face: lado *Espreita* / lado *Alerta*).
* **Marcadores / Cubos de Recurso:**
  * $10\times$ Cubos/Fichas de **Alimento** (Frutas/Insetos).
  * $20\times$ Cubos/Cristais de **Energia** (azul-ciano).
  * $2\times$ Marcadores de **Caminho Aberto** (para sinalizar Tempestades já atravessadas).
  * $1\times$ Marcador de **Primeiros Raios** (aviso de fim de jogo).

---

## Parte 3: Roteiro Recomendado de Execução

| Fase | Entregável | Objetivo |
| :--- | :--- | :--- |
| **Fase 1 (Atual)** | Protótipo Web Interativo | Validar diversão, tensão do baralho e clareza dos predadores. |
| **Fase 2** | 10 Partidas de Playtest Cego | Observar jogadores testando sem explicação do autor; ajustar custos de Energia. |
| **Fase 3** | Versão Print-and-Play (PDF A4) | Imprimir os 16 hexágonos e 16 cartas para testar ergonomia na mesa física. |
| **Fase 4** | Arte Final & Produção | Encomendar ilustrações noturnas de alto contraste e cotar tiragem piloto / financiamento coletivo. |