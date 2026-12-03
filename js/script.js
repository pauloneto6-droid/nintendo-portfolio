/* Nintendo — interações progressivas e sem dependências além do Bootstrap. */
"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const yearElement = document.getElementById("currentYear");
  if (yearElement) yearElement.textContent = new Date().getFullYear();

  setupMobileNavigation();
  setupPortfolio();
  setupGallery();
  setupContactForm();
});

/** Fecha o menu responsivo após a seleção de uma âncora. */
function setupMobileNavigation() {
  const menu = document.getElementById("menuPrincipal");
  if (!menu || typeof bootstrap === "undefined") return;

  menu.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", () => {
      if (window.matchMedia("(max-width: 991.98px)").matches && menu.classList.contains("show")) {
        bootstrap.Collapse.getOrCreateInstance(menu).hide();
      }
    });
  });
}

/** Portfólio filtrável; dados resumidos e imagens relacionados ao item exibido. */
function setupPortfolio() {
  const grid = document.getElementById("portfolioGrid");
  const filterButtons = Array.from(document.querySelectorAll(".filter-btn"));
  const modalElement = document.getElementById("portfolioModal");
  if (!grid || !modalElement || typeof bootstrap === "undefined") return;

  const projects = [
    {
      title: "Nintendo Switch 2", category: "consoles", label: "Console", year: "2025",
      platform: "Nintendo Switch 2", image: "https://assets.nintendo.com/image/upload/v1768344546/Careers%20Site/History/2025_Switch_2.jpg",
      alt: "Console Nintendo Switch 2", short: "A nova geração da família de consoles híbridos Nintendo.",
      description: "Lançado em 5 de junho de 2025, o Nintendo Switch 2 dá continuidade ao formato híbrido da geração anterior, com tela maior, recursos de hardware aprimorados e novas possibilidades de jogo e comunicação."
    },
    {
      title: "Mario Kart World", category: "jogos", label: "Jogo", year: "2025",
      platform: "Nintendo Switch 2", image: "https://assets.nintendo.com/image/upload/ar_16%3A9%2Cb_auto%3Aborder%2Cc_lpad/b_white/f_auto/q_auto/dpr_2.0/store/software/switch2/70010000095431/0485f410193ca12f92a2f615ea608bb437540f321bd05e464593c33fefa09bf2",
      alt: "Arte oficial de Mario Kart World", short: "Corridas em um mundo conectado, com até 24 competidores online.",
      description: "Mario Kart World acompanha o lançamento do Nintendo Switch 2, em 5 de junho de 2025. O jogo amplia a proposta da série com pistas conectadas, diferentes ambientes e corridas online que comportam até 24 participantes."
    },
    {
      title: "Donkey Kong Bananza", category: "jogos", label: "Jogo", year: "2025",
      platform: "Nintendo Switch 2", image: "https://assets.nintendo.com/image/upload/ar_16%3A9%2Cb_auto%3Aborder%2Cc_lpad/b_white/f_auto/q_auto/dpr_2.0/store/software/switch2/70010000096809/c103f1be80b02409d0ebd7b1411bad3f7a5d7cadea6974af2158fbf04e0a3410",
      alt: "Arte oficial de Donkey Kong Bananza", short: "Aventura de ação ambientada em um vasto mundo subterrâneo.",
      description: "Lançado em 17 de julho de 2025, Donkey Kong Bananza coloca Donkey Kong e Pauline em uma jornada subterrânea. A exploração usa a capacidade do personagem de destruir partes do ambiente e abrir novos caminhos."
    },
    {
      title: "Pokémon Pokopia", category: "jogos", label: "Jogo", year: "2026",
      platform: "Nintendo Switch 2", image: "https://assets.nintendo.com/image/upload/ar_16%3A9%2Cb_auto%3Aborder%2Cc_lpad/b_white/f_auto/q_auto/dpr_2.0/store/software/switch2/70010000107421/328d00401ffd866aee8dc30800a491818338ef0fd24be468c170028c772fc565",
      alt: "Arte oficial de Pokémon Pokopia", short: "Simulação e construção em um mundo compartilhado com Pokémon.",
      description: "Pokémon Pokopia foi lançado em 5 de março de 2026 para Nintendo Switch 2. O jogador assume a forma de Ditto e trabalha com outros Pokémon para reconstruir um ambiente, explorar áreas e criar espaços para viver."
    },
    {
      title: "The Legend of Zelda: Tears of the Kingdom", category: "jogos", label: "Jogo", year: "2023",
      platform: "Nintendo Switch; compatível com Nintendo Switch 2", image: "https://assets.nintendo.com/image/upload/ar_16%3A9%2Cb_auto%3Aborder%2Cc_lpad/b_white/f_auto/q_auto/dpr_2.0/store/software/switch/70010000063714/fb30eab428df3fc993b41c76e20f72e4d76d49734d17d31996b5ab61c414b117",
      alt: "Arte oficial de The Legend of Zelda: Tears of the Kingdom", short: "Aventura em Hyrule que combina exploração, criação e descoberta.",
      description: "Lançado em 12 de maio de 2023, Tears of the Kingdom expande o mundo de Breath of the Wild para incluir ilhas no céu e novas habilidades que permitem construir, combinar objetos e explorar o ambiente de outras maneiras."
    },
    {
      title: "Super Mario Bros. Wonder", category: "jogos", label: "Jogo", year: "2023",
      platform: "Nintendo Switch", image: "https://assets.nintendo.com/image/upload/ar_16%3A9%2Cb_auto%3Aborder%2Cc_lpad/b_white/f_auto/q_auto/dpr_2.0/store/software/switch/70010000068688/87e8aa5f1fdc950b88eae7d7c62ed185c8a6373c845090bbdb2e2cf039b38da1",
      alt: "Arte oficial de Super Mario Bros. Wonder", short: "Uma nova aventura de plataforma em duas dimensões no Reino Flor.",
      description: "Lançado em 20 de outubro de 2023, Super Mario Bros. Wonder apresenta as Flores Fenomenais, que transformam fases e regras de jogo de maneiras inesperadas. A edição expandida para Nintendo Switch 2 inclui conteúdo adicional."
    },
    {
      title: "SUPER NINTENDO WORLD", category: "experiencias", label: "Experiência", year: "2021",
      platform: "Universal Studios Japan e outras localidades", image: "https://imgcp.aacdn.jp/img-a/800/auto/aa/gm/article/4/8/7/5/1/0/202104031119/800__USJ_SUPER_NINTENDO_WORLD_Area_view.jpg",
      alt: "Área temática Super Nintendo World", short: "Área temática que traduz elementos dos jogos em atrações presenciais.",
      description: "SUPER NINTENDO WORLD abriu no Universal Studios Japan em 2021, em parceria com a Universal. A área transforma elementos dos jogos em cenários, atrações e atividades interativas. A expansão para outros parques ocorreu em etapas e conforme a região."
    }
  ];

  const modal = bootstrap.Modal.getOrCreateInstance(modalElement);
  const category = document.getElementById("portfolioModalCategory");
  const title = document.getElementById("portfolioModalTitle");
  const description = document.getElementById("portfolioModalDescription");
  const platform = document.getElementById("portfolioModalPlatform");
  const year = document.getElementById("portfolioModalYear");
  const modalImage = document.getElementById("portfolioModalImage");

  function openDetails(project) {
    category.textContent = project.label;
    title.textContent = project.title;
    description.textContent = project.description;
    platform.textContent = project.platform;
    year.textContent = project.year;
    modalImage.src = project.image;
    modalImage.alt = project.alt;
    modal.show();
  }

  function render(filter = "todos") {
    const visible = filter === "todos" ? projects : projects.filter((item) => item.category === filter);
    grid.replaceChildren();

    visible.forEach((project) => {
      const article = document.createElement("article");
      article.className = "portfolio-card";

      const imageWrap = document.createElement("div");
      imageWrap.className = "portfolio-card-image";
      const image = document.createElement("img");
      image.src = project.image;
      image.alt = project.alt;
      image.loading = "lazy";
      image.decoding = "async";
      imageWrap.appendChild(image);

      const body = document.createElement("div");
      body.className = "portfolio-card-body";
      const meta = document.createElement("div");
      meta.className = "portfolio-card-meta";
      const categoryLabel = document.createElement("span");
      categoryLabel.textContent = project.label;
      const yearLabel = document.createElement("span");
      yearLabel.textContent = project.year;
      meta.append(categoryLabel, yearLabel);

      const heading = document.createElement("h3");
      heading.textContent = project.title;
      const summary = document.createElement("p");
      summary.textContent = project.short;
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = "Ver contexto e detalhes ↗";
      button.addEventListener("click", () => openDetails(project));

      body.append(meta, heading, summary, button);
      article.append(imageWrap, body);
      grid.appendChild(article);
    });
  }

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      filterButtons.forEach((item) => {
        const active = item === button;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-pressed", String(active));
      });
      render(button.dataset.filter || "todos");
    });
  });

  render();
}

/** Carrossel manual que respeita os limites da galeria. */
function setupGallery() {
  const track = document.getElementById("galleryTrack");
  const progress = document.getElementById("galleryProgress");
  const previous = document.getElementById("galleryPrev");
  const next = document.getElementById("galleryNext");
  if (!track || !progress || !previous || !next) return;

  const slides = Array.from(track.querySelectorAll(".gallery-slide"));
  if (slides.length === 0) return;
  let currentIndex = 0;

  function renderSlide() {
    track.style.transform = `translateX(-${currentIndex * 100}%)`;
    progress.style.width = `${((currentIndex + 1) / slides.length) * 100}%`;
    progress.style.transform = "none";
    previous.disabled = currentIndex === 0;
    next.disabled = currentIndex === slides.length - 1;
    previous.setAttribute("aria-disabled", String(previous.disabled));
    next.setAttribute("aria-disabled", String(next.disabled));
  }

  previous.addEventListener("click", () => {
    if (currentIndex > 0) {
      currentIndex -= 1;
      renderSlide();
    }
  });
  next.addEventListener("click", () => {
    if (currentIndex < slides.length - 1) {
      currentIndex += 1;
      renderSlide();
    }
  });

  renderSlide();
}

/* ========================================
   FORMULÁRIO DE CONTATO
======================================== */

function setupContactForm() {
  const form = document.getElementById("contactForm");
  const status = document.getElementById("contactStatus");

  if (!form || !status) return;

  // SUBSTITUA PELO SEU E-MAIL DE DESTINO
  const CONTACT_EMAIL = "contato@seudominio.com";

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    // Verificação do campo antispam
    const honeypot = form.querySelector('[name="website"]');

    if (honeypot && honeypot.value.trim() !== "") {
      status.textContent = "Não foi possível processar a mensagem.";
      return;
    }

    if (!form.reportValidity()) return;

    if (
      !CONTACT_EMAIL ||
      CONTACT_EMAIL === "SEU_EMAIL_AQUI" ||
      !CONTACT_EMAIL.includes("@")
    ) {
      status.textContent =
        "Configure o e-mail de destino no arquivo js/script.js.";

      return;
    }

    const formData = new FormData(form);

    const name = formData.get("name").trim();
    const email = formData.get("email").trim();
    const subject = formData.get("subject").trim();
    const message = formData.get("message").trim();

    const emailSubject = `[Portfólio Nintendo] ${subject}`;

    const emailBody = `
Olá!

Recebi uma mensagem pelo formulário do portfólio.

Nome: ${name}
E-mail: ${email}

Assunto:
${subject}

Mensagem:
${message}

--------------------------------
Mensagem enviada pelo site demonstrativo.
    `.trim();

    const mailtoLink =
      `mailto:${CONTACT_EMAIL}` +
      `?subject=${encodeURIComponent(emailSubject)}` +
      `&body=${encodeURIComponent(emailBody)}`;

    status.textContent =
      "Abrindo seu aplicativo de e-mail. Revise os dados e clique em enviar.";

    window.location.href = mailtoLink;
  });
}

