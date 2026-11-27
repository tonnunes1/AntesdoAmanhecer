# Game Design Document (GDD) & Livro de Regras
## **Antes do Amanhecer**
*Jogo Cooperativo de Exploração, Ecolocalização e Sobrevivência Noturna*

---

## 1. Visão Geral do Projeto
* **Gênero:** Cooperativo, Exploração Modular, Gestão de Recursos, Dedução/Ecolocalização.
* **Jogadores:** 2 a 4 jogadores (1 a 4 no modo digital solo controlando múltiplos morcegos).
* **Duração Estimada:** 30 a 45 minutos.
* **Público-Alvo:** Jogadores familiares e entusiastas de board games modernos (8+ anos).
* **Pilar Central (Design Dual Digital → Físico):** Todas as mecânicas operam com estados discretos, contagem baixa de fichas e zero cálculos ocultos, permitindo transição direta entre motor digital e caixa física sem alteração de regras.

### Sinopse Temática
Uma colônia de morcegos precisa abandonar sua caverna original e atravessar uma floresta noturna desconhecida para alcançar um **Abrigo Seguro** antes que o sol nasça. Durante a travessia, os adultos devem usar sua **ecolocalização** para evitar emboscadas, coletar alimento, atender às **necessidades individuais dos filhotes** e escapar de predadores noturnos.

---

## 2. Objetivo e Condições de Vitória / Derrota

### Condição de Vitória
A colônia vence imediatamente quando **todas** as condições abaixo forem cumpridas antes do fim da noite:
1. **Todos os morcegos jogadores** estão no hexágono **Abrigo Seguro**.
2. **Todos os filhotes** (2 ou 3, conforme configuração) foram acolhidos no **Abrigo Seguro**.
3. **Todas as necessidades próprias dos filhotes** foram atendidas (alimentados ou acalmados/confortados).

### Condições de Derrota
A colônia perde imediatamente se ocorrer qualquer uma das situações:
1. **O Amanhecer:** A carta **O Amanhecer** é revelada do Baralho da Noite antes que todos estejam acolhidos no Abrigo Seguro.
2. **Colapso da Colônia:** Todos os morcegos ficam **Exaustos** ($0$ de Energia) simultaneamente nos momentos finais da noite sem possibilidade de recuperação.

---

## 3. Espécies Jogáveis (Assimetria Cooperativa)

Cada jogador controla uma espécie com parâmetros próprios ($4$ Energia inicial, $5$ Energia máxima padrão):

| Espécie | Papel Tático | Carga Máx. | Alcance Sonar | Habilidade Especial |
| :--- | :--- | :---: | :---: | :--- |
| **Morcego-orelhudo** | Explorador / Batedor | $2$ | $2$ hexágonos | Ao usar **Pulso de Sonar**, revela o hexágono alvo **e** 1 hexágono escuro adjacente ao alvo pelo custo de 1 pulso. |
| **Raposa-voadora** | Carregador / Suporte | $3$ | $1$ hexágono | Possui $+1$ espaço de carga e transfere **$+2$ de Energia** (em vez de $1$) ao usar a ação de apoio em aliado no mesmo hexágono. |
| **Morcego-pescador** | Navegador Fluvial | $2$ | $1$ hexágono | Atravessa **Rios** sem pagar o custo extra de $+1$ Energia e coleta até **$2$ Alimentos** por ação em hexágonos de Rio. |
| **Morcego-vampiro** | Furtivo / Distrator | $2$ | $1$ hexágono | Não ativa alertas de **Ninho de Coruja** nem emboscadas da **Serpente** ao entrar; pode gastar $1$ Energia para atrair a Coruja para longe da colônia. |

---

## 4. Filhotes e Necessidades Próprias

Os filhotes começam na **Caverna Inicial**, não voam sozinhos e ocupam **$1$ espaço de carga** quando carregados por um adulto. Cada filhote possui uma necessidade específica que deve ser resolvida via ação **Cuidar Filhote**:

1. **Filhote Faminto:**
   * **Exigência:** Precisa receber **$1$ ficha de Alimento** antes ou no momento de chegar ao Abrigo Seguro.
   * **Efeito Passivo:** Faz barulho; a **Coruja-do-Mato** prioriza perseguir o morcego que carrega um Filhote Faminto ainda não alimentado.
2. **Filhote Medroso:**
   * **Exigência:** Precisa ser **acalmado** ($1$ Energia) para ter sua necessidade atendida.
   * **Efeito Passivo:** Se o carregador sofrer impacto de um predador ou perigo, o filhote fica **Assustado**, impedindo o voo do carregador até ser acalmado ($1$ Energia).
3. **Filhote Sonolento:**
   * **Exigência:** Precisa ser **confortado** ($1$ Energia) em momento de calma.
   * **Efeito Passivo:** Silencioso (não dispara emboscada da **Serpente das Árvores** ao passar com ele), mas **não pode ser carregado** por um morcego **Exausto** ($0$ Energia).

---

## 5. Terrenos da Floresta (16 Hexágonos Modulares)

| Hexágono | Qtd | Santuário? | Efeito de Jogo |
| :--- | :---: | :---: | :--- |
| **Caverna Inicial** | $1$ | **Sim** | Ponto de partida (inicia revelado). Recupera $+1$ Energia no início do turno. Predadores não entram. |
| **Abrigo Seguro** | $1$ | **Sim** | Destino final (inicia oculto a $\ge 3$ hexágonos da origem). Predadores não entram. |
| **Árvore Frutífera** | $4$ | Não | Inicia com $2$ Alimentos. Coletar concede $1$ Alimento e $+1$ Energia. |
| **Rio Noturno** | $2$ | Não | Inicia com $1$ Alimento. Exige $+1$ Energia extra para entrar (exceto *Morcego-pescador*). |
| **Clareira Tranquila** | $4$ | Não | Terreno aberto seguro para descanso e revezamento de filhotes. |
| **Ninho de Coruja** | $2$ | Não | Se entrar sem revelar via Sonar, coloca a **Coruja** em **Alerta** e causa $-1$ Energia. |
| **Tempestade / Espinhos** | $2$ | Não | Causa $-1$ Energia na primeira travessia e exige $+1$ Energia para sair até ser atravessado. |

---

## 6. Predadores e Regras de Território

Para garantir previsibilidade tática e evitar bloqueios injustos no objetivo final, os predadores seguem regras rígidas de território e estado:

* **Regra de Santuário:** Predadores **nunca** entram na **Caverna Inicial** nem no **Abrigo Seguro**, e nunca atacam morcegos que estejam dentro desses dois hexágonos.
* **Estados de Predador:**
  * **Espreita (Amarelo):** Estado inicial passivo.
  * **Alerta (Vermelho):** Ativado por barulho, entrada descuidada ou cartas da Noite; aumenta a letalidade do ataque.

### 6.1. Coruja-do-Mato (Caçadora Aérea)
* **Movimento:** Patrulha apenas por hexágonos **revelados** que não sejam Santuários nem Tempestades.
* **Sinalização de Intenção:** Sempre exibe no tabuleiro sua linha de mira/próximo passo em direção ao alvo prioritário (Filhote Faminto não alimentado > morcego mais próximo fora de Santuário).
* **Ataque:** Causa $-1$ Energia em *Espreita* ou $-2$ Energia em *Alerta*, podendo assustar Filhotes Medrosos ou forçar o pouso seguro do filhote carregado.

### 6.2. Serpente das Árvores (Emboscada Fixa)
* **Movimento:** **Fixa** na Árvore Frutífera onde inicia (nunca anda pelo mapa; só muda de árvore se uma carta específica *Emboscada na Copa* ativar sem alvo no local).
* **Emboscada:** Se um morcego entrar ou colher frutas na sua árvore sem ter usado **Pulso de Sonar** previamente, a Serpente entra em **Alerta**, causa $-1$ Energia e derruba $1$ Alimento no chão.

---

## 7. Fluxo de Turno e Ações

No seu turno, o jogador ativo pode realizar qualquer combinação de ações enquanto tiver Energia e Carga disponíveis:

1. **Voar ($1+$ Energia):** Move-se para $1$ hexágono adjacente.
2. **Pulso de Sonar ($1$ Energia, ou $0$ com *Eco Favorável*):** Revela um hexágono escuro dentro do alcance sem disparar armadilhas ou emboscadas.
3. **Pegar / Coletar ($0$ Energia):** Pega um filhote livre no hexágono atual ou coleta Alimento disponível.
4. **Pousar Filhote ($0$ Energia):** Deixa um filhote carregado no hexágono atual (útil para entrar em áreas perigosas leve ou preparar revezamento).
5. **Passar / Apoiar ($0$ ou $1$ Energia):** No mesmo hexágono de um aliado, passa um filhote no ar, transfere Energia ($+1$ ou $+2$ com *Raposa-voadora*) ou entrega Alimento. (*Morcego-vampiro* também pode gastar $1$ Energia para afastar a Coruja).
6. **Cuidar Filhote ($1$ Energia ou $1$ Alimento):** Alimenta um Filhote Faminto, acalma um Filhote Assustado/Medroso ou conforta um Filhote Sonolento.
7. **Descansar ($0$ Energia):** Recupera $+2$ Energia (até o máximo da espécie).
8. **Encerrar Turno:** Compra $1$ carta do **Baralho da Noite** (no modo padrão) e passa a vez para o próximo morcego.

---

## 8. Baralho de Eventos da Noite (12 Cartas)

| Carta | Tipo | Quantidade | Efeito |
| :--- | :--- | :---: | :--- |
| **Voo da Coruja / Rasante** | Perigo | $2$ | Coruja entra em **Alerta** e avança $1$ hexágono pela rota sinalizada. |
| **Emboscada na Copa / Sibilo** | Perigo | $2$ | Serpente entra em **Alerta** e ataca morcego na sua árvore (ou troca de árvore). |
| **Rajada de Vento Noturno** | Clima | $1$ | Morcegos fora de Santuários perdem $1$ Energia. |
| **Névoa Densa** | Clima | $1$ | Alcance máximo do **Pulso de Sonar** cai para $1$ nesta rodada. |
| **Lua Cheia Reveladora** | Floresta | $1$ | Revela $1$ hexágono escuro aleatório no tabuleiro. |
| **Nuvem de Mariposas** | Alívio | $1$ | Todos os morcegos da colônia recuperam $+1$ Energia. |
| **Brisa Morna da Floresta** | Cooperação | $1$ | O morcego com menor Energia recupera $+2$ Energia. |
| **Eco Favorável** | Ecolocalização | $1$ | O próximo **Pulso de Sonar** do grupo custa $0$ Energia. |
| **Primeiros Raios** | Relógio | $1$ | Ativa o alerta visual de amanhecer iminente. |
| **O Amanhecer** | Fim da Noite | $1$ | Encerra a noite imediatamente (derrota se a vitória ainda não foi atingida). |