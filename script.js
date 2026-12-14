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
      windowTitle: 'DetailFlowCRM · 01_tela_principal.exe',
      title: '1. Recepção & Acesso Instantâneo',
      desc: 'Inicie o atendimento em segundos sem depender de navegador ou internet. Tudo organizado para recepção ágil assim que o cliente chega.',
      bullets: [
        'Abertura local instantânea no Windows',
        'Acesso direto a Agenda, Caixa e Vistoria',
        'Visual limpo focado na operação da loja',
        'Auditoria e controle de permissões por usuário',
      ],
    },
    {
      img: 'assets/images/02_dashboard_agendamentos.png',
      windowTitle: 'DetailFlowCRM · Dashboard & Agendamentos',
      title: '2. Chegada do Cliente, Agenda & Aplicador',
      desc: 'Localize o agendamento ou crie a lavagem/orçamento na hora, definindo porte do veículo, nível de sujeira, clube e aplicador responsável.',
      bullets: [
        'Status em tempo real (Orçamento, Agendado, Em Andamento e Concluído)',
        'Cálculo automático por Porte do Veículo e Nível de Sujeira',
        'Uso de créditos do Clube de Vantagens com 1 clique',
        'Sincronizado com o App Gerencial Mobile na rede local',
      ],
    },
    {
      img: 'assets/images/07_vistoria_360.jpg',
      windowTitle: 'DetailFlowCRM · Vistoria 360° & Croqui de Avarias',
      title: '3. Check-in do Veículo: Croqui 360° & Assinatura',
      desc: 'Antes de iniciar o serviço, marque riscos, amassados e avarias nos 5 ângulos do veículo (Hatch/Sedan, SUV, Picape ou Moto) e colha a assinatura do cliente.',
      bullets: [
        'Croqui interativo em 5 vistas (Frente, Traseira, Superior e Laterais)',
        'Modelos específicos para Hatch/Sedan, SUV, Picape e Moto',
        'Registro de nível de combustível, pertences e assinatura digital',
        'Termo de Vistoria A4 impresso ou enviado direto no WhatsApp',
      ],
    },
    {
      img: 'assets/images/03_lista_agendamentos.png',
      windowTitle: 'DetailFlowCRM · Execução, OS & Fotos Antes/Depois',
      title: '4. Execução do Serviço, Fotos & Ordem de Serviço',
      desc: 'Acompanhe o andamento no box, registre fotos otimizadas de Antes e Depois, dê baixa proporcional no estoque ao concluir e imprima a OS.',
      bullets: [
        'Fotos otimizadas de Antes e Depois salvas na OS',
        'Baixa automática de insumos ao finalizar a lavagem',
        'Impressão profissional em A4 ou cupom térmico 80mm',
        'Notificação automática de conclusão no WhatsApp',
      ],
    },
    {
      img: 'assets/images/04_caixa.png',
      windowTitle: 'DetailFlowCRM · Frente de Caixa, Pix & SmartPOS',
      title: '5. Recebimento: QR Code Pix, SmartPOS & Recibo',
      desc: 'Ao finalizar o atendimento, gere o QR Code Pix oficial na tela ou cobre direto na maquininha Mercado Pago / Pagar.me e envie o comprovante no WhatsApp.',
      bullets: [
        'QR Code Pix oficial (BR Code) com Copia e Cola e envio no WhatsApp',
        'Integração direta com SmartPOS (Mercado Pago / Pagar.me)',
        'Envio automático da OS / Recibo para o WhatsApp',
        'Múltiplas formas de pagamento e fechamento seguro',
      ],
    },
    {
      img: 'assets/images/05_fluxo_caixa.png',
      windowTitle: 'DetailFlowCRM · Fluxo de Caixa & Equipe',
      title: '6. Fechamento do Dia: Fluxo de Caixa & Vales',
      desc: 'Confira todas as entradas do dia, despesas, comissões dos aplicadores e vales de funcionários com rastreabilidade total.',
      bullets: [
        'Registro detalhado de entradas e saídas',
        'Controle de pagamentos, comissões e vales da equipe',
        'Fechamento de caixa diário sem furos',
        'Rastreabilidade total com logs de auditoria',
      ],
    },
    {
      img: 'assets/images/06_custos_lucro.png',
      windowTitle: 'DetailFlowCRM · Custos, Consumo & Lucro Real',
      title: '7. Pós-Atendimento: Consumo & Lucro Líquido Real',
      desc: 'Analise quanto cada atendimento deixou de lucro líquido real após insumos e comissões, além do lucro por hora de box e retorno de clientes.',
      bullets: [
        'Consumo exato por lavagem ajustado por porte e sujeira',
        'Lucro líquido real e lucro por hora de box ocupado',
        'Ranking Top 20 clientes e resgate de clientes sumidos',
        'Lembretes automáticos de pós-venda e véspera no WhatsApp',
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
    lightboxImg.alt = alt || 'Tela do DetailFlowCRM';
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

    carsVal.textContent = `${cars} veículos/mês`;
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
