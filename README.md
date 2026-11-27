# AntesdoAmanhecer
Jogo

## 📱 PWA (Android)
O jogo é uma **Progressive Web App**: pode ser instalado no navegador do celular e jogado **offline**.

- **Jogar no computador:** abra `antes_do_amanhecer_prot_tipo_digital.html` direto no navegador.
- **Instalar no Android:** sirva o repositório por **HTTPS** (ex.: [GitHub Pages](https://pages.github.com/)) → abra no Chrome → menu ⋮ → **"Instalar app"**.
  - ⚠️ A instalação não funciona abrindo o arquivo direto (`file://`); é preciso HTTPS.
- **Offline:** após a primeira visita (via HTTPS/localhost), o Service Worker (`sw.js`) guarda o jogo em cache e ele abre sem internet.
