document.addEventListener('DOMContentLoaded', () => {
  // 1. Navbar scroll state
  const navbar = document.getElementById('navbar');
  const onScroll = () => {
    if (window.scrollY > 24) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // 2. Mobile menu toggle
  const mobileToggle = document.getElementById('mobileToggle');
  const navLinks = document.getElementById('navLinks');
  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
      navLinks.classList.toggle('mobile-open');
    });
    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => navLinks.classList.remove('mobile-open'));
    });
  }

  // 3. Interactive Screen Tour
  const tourScreens = [
    {
      img: 'assets/images/01_tela_principal.png',
      windowTitle: 'DetailFlow · 01_tela_principal.exe',
      title: 'Tela Principal & Acesso Instantâneo',
      desc: 'Inicie o atendimento em segundos sem depender de navegador ou internet. Tudo organizado para recepção ágil.',
      bullets: [
        'Abertura local instantânea no Windows',
        'Acesso direto a Agenda, Caixa e Vistoria',
        'Visual limpo focado na operação da loja',
        'Auditoria e controle de permissões por usuário',
      ],
    },
    {
      img: 'assets/images/02_dashboard_agendamentos.png',
      windowTitle: 'DetailFlow · Dashboard em Tempo Real',
      title: 'Dashboard & Agendamentos em Tempo Real',
      desc: 'Enxergue todos os veículos do dia por status (Agendado, Em Andamento, Concluído e Cancelado) em um único painel.',
      bullets: [
        'Controle de aplicador / funcionário responsável',
        'Adição rápida de serviços extras e descontos',
        'Visão imediata do fluxo da oficina no dia',
        'Sincronizado com o App Gerencial Mobile na rede local',
      ],
    },
    {
      img: 'assets/images/03_lista_agendamentos.png',
      windowTitle: 'DetailFlow · Ordens de Serviço & Vistoria',
      title: 'Lista de OS, Vistoria Digital & Fotos',
      desc: 'Proteja sua estética contra reclamações de avarias e valorize a entrega com fotos otimizadas de Antes e Depois.',
      bullets: [
        'Checklist de avarias pré-existentes na entrada',
        'Registro de pertences, vidros e rodas',
        'Fotos otimizadas de Antes e Depois salvas na OS',
        'Impressão profissional em A4 ou cupom térmico 80mm',
      ],
    },
    {
      img: 'assets/images/04_caixa.png',
      windowTitle: 'DetailFlow · Frente de Caixa & SmartPOS',
      title: 'Caixa Integrado com Maquininha SmartPOS',
      desc: 'Receba direto na maquininha Mercado Pago ou Pagar.me e dispare o comprovante no WhatsApp do cliente na hora.',
      bullets: [
        'Integração direta com SmartPOS (Mercado Pago / Pagar.me)',
        'Envio automático da OS / Recibo para o WhatsApp',
        'Múltiplas formas de pagamento e fechamento seguro',
        'Histórico completo de mensagens enviadas ao cliente',
      ],
    },
    {
      img: 'assets/images/05_fluxo_caixa.png',
      windowTitle: 'DetailFlow · Fluxo de Caixa & Equipe',
      title: 'Fluxo de Caixa, Entradas, Saídas & Vales',
      desc: 'Controle financeiro completo do negócio e da equipe: entradas, despesas, comissões e vales de funcionários.',
      bullets: [
        'Registro detalhado de entradas e saídas',
        'Controle de pagamentos e vales de funcionários',
        'Fechamento de caixa diário sem furos',
        'Rastreabilidade total com logs de auditoria',
      ],
    },
    {
      img: 'assets/images/06_custos_lucro.png',
      windowTitle: 'DetailFlow · Custos, Consumo & Lucro Real',
      title: 'Consumo por Lavagem & Lucro Líquido Real',
      desc: 'Pare de confundir faturamento com lucro. Descubra exatamente quanto cada serviço deixa livre após insumos e comissões.',
      bullets: [
        'Cadastro de produtos, embalagens e fornecedores',
        'Definição do consumo médio por lavagem ou serviço',
        'Cálculo automático de custo por atendimento',
        'Margem líquida real filtrada por período',
      ],
    },
    {
      img: 'assets/images/07_vistoria_360.jpg',
      windowTitle: 'DetailFlow · Vistoria 360° & Croqui de Avarias',
      title: 'Croqui 360° Interativo & Proteção Jurídica',
      desc: 'Diferencial exclusivo: marque riscos, amassados e avarias nos 5 ângulos do veículo (Hatch/Sedan, SUV ou Picape) com assinatura digital do cliente.',
      bullets: [
        'Croqui interativo em 5 vistas (Frente, Traseira, Superior e Laterais)',
        'Modelos específicos para Hatch/Sedan, SUV, Picape e Moto',
        'Registro de nível de combustível, fotos e assinatura na entrada',
        'Termo de Vistoria A4 impresso ou enviado direto no WhatsApp',
      ],
    },
  ];

  const tourTabs = document.querySelectorAll('.tour-tab');
  const tourImg = document.getElementById('tourImg');
  const tourWindowTitle = document.getElementById('tourWindowTitle');
  const tourTitle = document.getElementById('tourTitle');
  const tourDesc = document.getElementById('tourDesc');
  const tourBullets = document.getElementById('tourBullets');

  tourTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const idx = Number(tab.dataset.index);
      const data = tourScreens[idx];
      if (!data) return;

      tourTabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');

      tourImg.src = data.img;
      tourImg.alt = data.title;
      tourWindowTitle.textContent = data.windowTitle;
      tourTitle.textContent = data.title;
      tourDesc.textContent = data.desc;
      tourBullets.innerHTML = data.bullets.map((b) => `<li>${b}</li>`).join('');
    });
  });

  // 4. Lightbox for screenshots
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxClose = document.getElementById('lightboxClose');

  const openLightbox = (src, alt) => {
    lightboxImg.src = src;
    lightboxImg.alt = alt || 'Tela do DetailFlow';
    lightbox.classList.add('open');
  };

  document.querySelectorAll('.zoomable-img').forEach((img) => {
    img.addEventListener('click', () => openLightbox(img.src, img.alt));
  });

  const tourZoomBtn = document.getElementById('tourZoomBtn');
  if (tourZoomBtn) {
    tourZoomBtn.addEventListener('click', () => openLightbox(tourImg.src, tourImg.alt));
  }

  const closeLightbox = () => lightbox.classList.remove('open');
  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });

  // 5. Interactive Profit & Savings Simulator
  const carsRange = document.getElementById('carsRange');
  const ticketRange = document.getElementById('ticketRange');
  const returnRange = document.getElementById('returnRange');

  const carsVal = document.getElementById('carsVal');
  const ticketVal = document.getElementById('ticketVal');
  const returnVal = document.getElementById('returnVal');

  const resRevenue = document.getElementById('resRevenue');
  const resSaved = document.getElementById('resSaved');
  const resExtra = document.getElementById('resExtra');
  const resTotalGain = document.getElementById('resTotalGain');

  const formatBRL = (val) =>
    val.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });

  const updateSimulator = () => {
    if (!carsRange || !ticketRange || !returnRange) return;
    const cars = Number(carsRange.value);
    const ticket = Number(ticketRange.value);
    const extraReturnPct = Number(returnRange.value);

    carsVal.textContent = `${cars} carros/mês`;
    ticketVal.textContent = formatBRL(ticket);
    returnVal.textContent = `+${extraReturnPct}% retorno`;

    const monthlyRevenue = cars * ticket;
    // Estimativa conservadora: 6% de economia no controle de consumo por lavagem + redução de perdas
    const supplySavings = monthlyRevenue * 0.06;
    // Receita adicional por lembretes de pós-venda / retorno automático no WhatsApp
    const extraRevenue = monthlyRevenue * (extraReturnPct / 100);
    const totalImpact = supplySavings + extraRevenue;

    resRevenue.textContent = formatBRL(monthlyRevenue);
    resSaved.textContent = formatBRL(supplySavings);
    resExtra.textContent = formatBRL(extraRevenue);
    resTotalGain.textContent = `+ ${formatBRL(totalImpact)}/mês`;
  };

  [carsRange, ticketRange, returnRange].forEach((el) => {
    if (el) el.addEventListener('input', updateSimulator);
  });
  updateSimulator();

  // 6. FAQ Accordion
  document.querySelectorAll('.faq-q').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const answer = item.querySelector('.faq-a');
      const isOpen = item.classList.contains('open');

      document.querySelectorAll('.faq-item').forEach((other) => {
        other.classList.remove('open');
        other.querySelector('.faq-a').style.maxHeight = null;
      });

      if (!isOpen) {
        item.classList.add('open');
        answer.style.maxHeight = `${answer.scrollHeight}px`;
      }
    });
  });

  // 7. Hide floating download button when footer / final CTA is visible
  const floatBtn = document.querySelector('.wa-float');
  const footerEl = document.querySelector('.footer');
  if (floatBtn && footerEl && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          floatBtn.classList.toggle('is-hidden', entry.isIntersecting);
        });
      },
      { threshold: 0.05 }
    );
    observer.observe(footerEl);
  }
});
