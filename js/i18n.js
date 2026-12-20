/**
 * Bilingual EN / PT-BR Dictionary & Safe DOM Translator
 * Default language: English (en)
 */
(function () {
  "use strict";

  const TRANSLATIONS = {
    en: {
      // Prototype Ribbon & Nav
      "ribbon.badge": "Visual Prototype Mode",
      "ribbon.note": "Interactive layout preview with sample data & offline-ready visuals.",
      "ribbon.adminLink": "Open Admin Demo →",
      "nav.about": "About",
      "nav.services": "Services",
      "nav.gallery": "Before & After",
      "nav.reviews": "Reviews",
      "nav.contact": "Free Estimate",
      "nav.admin": "Admin Demo",

      // Hero
      "hero.eyebrow": "Georgia's Trusted Painting Craftsmen",
      "hero.titlePrefix": "Precision Finishes That ",
      "hero.titleAccent": "Transform Every Space",
      "hero.lead":
        "Residential and commercial painting across Georgia. From meticulous surface prep to spotless final walkthroughs, HESED Painting of Georgia LLC delivers durable beauty backed by craftsmanship.",
      "hero.ctaEstimate": "Request a Free Estimate",
      "hero.ctaGallery": "View Before & After",
      "hero.trust1Val": "Licensed & Insured",
      "hero.trust1Lbl": "Full Georgia LLC Coverage",
      "hero.trust2Val": "4.9 ★ Rated",
      "hero.trust2Lbl": "Verified Homeowner Reviews",
      "hero.trust3Val": "Before & After",
      "hero.trust3Lbl": "Photo & Video Proof",
      "hero.cardCaption":
        "Inspired by our signature palette: crisp prep, enduring protection, and vibrant color precision.",

      // About
      "about.eyebrow": "About Our Company",
      "about.title": "Craftsmanship Built on Integrity & Clean Execution",
      "about.subtitle":
        "At HESED Painting of Georgia LLC, every wall, cabinet, and exterior facade is treated like our own home. We combine premium coatings, disciplined preparation, and transparent communication.",
      "about.hl1Title": "Zero-Mess Protection",
      "about.hl1Text": "Floors, furniture, and landscaping carefully masked before the first drop of paint.",
      "about.hl2Title": "Premium Materials",
      "about.hl2Text": "Top-tier architectural coatings engineered for Georgia's heat and humidity.",
      "about.hl3Title": "On-Time Schedules",
      "about.hl3Text": "Clear daily updates and reliable completion dates without surprises.",
      "about.hl4Title": "Satisfaction Walkthrough",
      "about.hl4Text": "We inspect every trim line and corner together before calling the job done.",
      "about.processTitle": "Our 4-Step Painting Standard",
      "about.step1Title": "1. Surface Prep & Repair",
      "about.step1Desc": "Patching drywall, sanding rough edges, caulking gaps, and priming stains.",
      "about.step2Title": "2. Full Masking & Shielding",
      "about.step2Desc": "Heavy-duty drop cloths, tape lines, and dust containment across work zones.",
      "about.step3Title": "3. Precision Application",
      "about.step3Desc": "Even spray, brush, and roller coats for uniform sheen and lasting coverage.",
      "about.step4Title": "4. Final Inspection & Cleanup",
      "about.step4Desc": "Detailed touch-ups, spotless cleanup, and client sign-off.",

      // Services
      "services.eyebrow": "Our Services",
      "services.title": "Complete Residential & Commercial Painting",
      "services.subtitle":
        "Tailored solutions built for Georgia homes, offices, and retail spaces (sample service scope ready for client customization).",
      "services.s1Title": "Interior Painting",
      "services.s1Desc": "Walls, ceilings, crown molding, baseboards, and accent walls with crisp cut lines.",
      "services.s2Title": "Exterior Painting",
      "services.s2Desc": "Weather-resistant siding, brick, stucco, shutters, and fascia built for Georgia seasons.",
      "services.s3Title": "Commercial Painting",
      "services.s3Desc": "Offices, retail storefronts, and tenant build-outs completed with minimal downtime.",
      "services.s4Title": "Cabinet Refinishing",
      "services.s4Desc": "Factory-smooth sprayed finishes for kitchen and bathroom cabinetry at a fraction of replacement cost.",
      "services.s5Title": "Drywall & Trim Repair",
      "services.s5Desc": "Seamless crack patching, texture matching, wood rot repair, and trim carpentry prep.",
      "services.s6Title": "Pressure Washing",
      "services.s6Desc": "Deep exterior cleaning for driveways, decks, siding, and patios prior to coating.",

      // Gallery
      "gallery.eyebrow": "Before & After Showcase",
      "gallery.title": "Real Transformations in Photos & Video",
      "gallery.subtitle":
        "Drag the gold slider to compare Before & After photos, or preview project video reels. New items are managed via the Admin page.",
      "gallery.filterAll": "All Projects",
      "gallery.filterInterior": "Interior",
      "gallery.filterExterior": "Exterior",
      "gallery.filterCabinets": "Cabinets",
      "gallery.filterVideos": "Videos",
      "gallery.tagBefore": "Before",
      "gallery.tagAfter": "After",
      "gallery.p1Cat": "Interior • Marietta, GA",
      "gallery.p1Title": "Living Room Full Repaint & Trim Refresh",
      "gallery.p1Desc": "Drywall crack repair, matte alabaster walls, and satin white crown molding.",
      "gallery.p2Cat": "Exterior • Alpharetta, GA",
      "gallery.p2Title": "Two-Story Siding & Porch Restoration",
      "gallery.p2Desc": "Pressure washed, primed weathered trim, and finished in deep charcoal & crisp white.",
      "gallery.p3Cat": "Cabinets • Roswell, GA",
      "gallery.p3Title": "Kitchen Oak-to-Satin Pearl Transformation",
      "gallery.p3Desc": "Degreased, fine-sanded, sprayed with catalyzed enamel and modern brass pulls.",
      "gallery.p4Cat": "Video Reel • Duluth, GA",
      "gallery.p4Title": "Commercial Suite 48-Hour Turnaround",
      "gallery.p4Desc": "Click play to preview how project walkthrough videos appear on the live site.",
      "gallery.p5Cat": "Video Reel • Atlanta, GA",
      "gallery.p5Title": "Exterior Brick & Accent Door Time-Lapse",
      "gallery.p5Desc": "Before-and-after video showcase uploaded directly through the Admin panel.",
      "gallery.sliderAria": "Drag to compare before and after transformation",
      "gallery.playAria": "Play video preview",
      "modal.videoTitle": "Project Video Preview (Prototype Simulation)",
      "modal.videoCaption": "Simulated time-lapse preview. In production, real MP4/WebM project videos uploaded in Admin play here.",

      // Reviews
      "reviews.eyebrow": "Client Feedback",
      "reviews.title": "What Our Clients Say About Us",
      "reviews.subtitle":
        "Homeowners and business owners leave direct ratings and comments about our crew, cleanliness, and finish quality.",
      "reviews.avgLabel": "Based on 48 verified sample reviews",
      "reviews.r1Quote":
        "\"The Hesed crew repaired three drywall seams and repainted our entire main floor in three days. Not a single speck of paint on our hardwood floors.\"",
      "reviews.r1Tag": "Interior Painting • Marietta, GA",
      "reviews.r2Quote":
        "\"Our kitchen cabinets look brand new from the factory. Communication was clear from estimate to final walkthrough.\"",
      "reviews.r2Tag": "Cabinet Refinishing • Roswell, GA",
      "reviews.r3Quote":
        "\"Very respectful team, fair pricing, and the exterior trim lines look razor sharp. Already recommended them to our neighbors.\"",
      "reviews.r3Tag": "Exterior Painting • Kennesaw, GA",
      "reviews.formTitle": "Leave Your Review",
      "reviews.formSub": "Share your experience with HESED Painting of Georgia LLC.",
      "reviews.lblRating": "Your Rating",
      "reviews.lblName": "Full Name",
      "reviews.phName": "e.g. Sarah Jenkins",
      "reviews.lblService": "Service Performed",
      "reviews.lblComment": "Your Comment",
      "reviews.phComment": "Tell us how the crew did...",
      "reviews.btnSubmit": "Submit Review (Preview)",
      "reviews.feedbackOk":
        "Prototype preview: Thank you! Your {stars}-star review was validated visually (no database connected yet in Phase 1).",
      "reviews.feedbackErr": "Please select a star rating and fill in your name and comment.",

      // Contact & Estimate
      "contact.eyebrow": "Free Estimate",
      "contact.title": "Ready to Refresh Your Home or Business?",
      "contact.subtitle":
        "Request a no-obligation on-site estimate anywhere in Metro Atlanta and surrounding Georgia communities.",
      "contact.phoneLbl": "Phone / Text (Placeholder)",
      "contact.emailLbl": "Email (Placeholder)",
      "contact.areaLbl": "Service Areas",
      "contact.areaVal": "Atlanta, Marietta, Alpharetta, Roswell, Duluth & Surrounding GA",
      "contact.hoursLbl": "Hours",
      "contact.hoursVal": "Mon – Sat: 8:00 AM – 6:00 PM",
      "contact.formTitle": "Schedule Your Free Estimate",
      "contact.lblClientName": "Your Name",
      "contact.lblPhone": "Phone Number",
      "contact.lblEmail": "Email Address",
      "contact.lblProjectType": "Project Type",
      "contact.lblNotes": "Project Details",
      "contact.phNotes": "Rooms, exterior stories, preferred timeline...",
      "contact.btnEstimate": "Request Free Estimate",
      "contact.feedbackOk":
        "Prototype preview: Estimate request form validated! In Phase 2 this will send directly to the client's email/WhatsApp.",
      "contact.feedbackErr": "Please fill in your name and phone or email.",

      // Footer
      "footer.rights": "© 2026 HESED Painting of Georgia LLC. Prototype Preview.",
      "footer.adminLink": "Admin Panel Prototype",

      // Admin Page
      "admin.title": "Admin Media & Reviews Studio",
      "admin.subtitle": "Manage Before & After photos, project videos, and customer comments.",
      "admin.navUpload": "Add Before & After",
      "admin.navLibrary": "Gallery Library",
      "admin.navReviews": "Moderate Reviews",
      "admin.backSite": "← Back to Public Site",
      "admin.notice":
        "Static Visual Prototype: You can test selecting local photos and videos to preview how the upload works. Items are previewed in-memory only and are not saved to a server yet.",
      "admin.stat1Lbl": "Published Projects",
      "admin.stat2Lbl": "Video Walkthroughs",
      "admin.stat3Lbl": "Client Reviews",
      "admin.stat4Lbl": "Pending Moderation",
      "admin.uploadTitle": "Publish New Before & After Showcase",
      "admin.uploadSub": "Choose whether this showcase is a Before/After photo pair or a project video.",
      "admin.lblProjTitle": "Project Title",
      "admin.phProjTitle": "e.g. Buckhead Living Room Repaint",
      "admin.lblCategory": "Category",
      "admin.lblCity": "City (GA)",
      "admin.phCity": "e.g. Marietta, GA",
      "admin.lblMediaType": "Media Type",
      "admin.typePhotos": "Before & After Photo Pair",
      "admin.typeVideo": "Project Video (MP4 / WebM)",
      "admin.dropBefore": "Drop or select BEFORE photo",
      "admin.dropAfter": "Drop or select AFTER photo",
      "admin.dropVideo": "Drop or select PROJECT VIDEO",
      "admin.dropHintImg": "JPG, PNG, or WEBP (visual preview only)",
      "admin.dropHintVid": "MP4 or WEBM (visual preview only)",
      "admin.btnChoose": "Select File",
      "admin.btnSavePreview": "Simulate Publish to Gallery",
      "admin.btnClear": "Clear Preview",
      "admin.uploadErrType": "Invalid file type. Please choose a valid image (JPG/PNG/WEBP) or video (MP4/WEBM).",
      "admin.uploadErrTitle": "Please enter a project title and select at least one preview file.",
      "admin.uploadOk":
        "Prototype preview: \"{title}\" validated with local preview! In Phase 2 this will upload to cloud storage and appear on the live site.",
      "admin.libTitle": "Existing Gallery Items (Mock Data)",
      "admin.thProject": "Project",
      "admin.thCategory": "Category",
      "admin.thType": "Format",
      "admin.thStatus": "Status",
      "admin.thActions": "Actions",
      "admin.statusPub": "Published",
      "admin.statusPend": "Pending",
      "admin.statusHid": "Hidden",
      "admin.revTitle": "Customer Reviews Moderation",
      "admin.revSub": "Approve or hide customer reviews before they display publicly.",
      "admin.btnApprove": "Approve",
      "admin.btnHide": "Hide",
      "admin.btnRemove": "Delete (Demo)"
    },

    pt: {
      // Prototype Ribbon & Nav
      "ribbon.badge": "Modo Protótipo Visual",
      "ribbon.note": "Prévia interativa de layout com dados fictícios e visuais offline.",
      "ribbon.adminLink": "Abrir Demo Admin →",
      "nav.about": "Sobre",
      "nav.services": "Serviços",
      "nav.gallery": "Antes e Depois",
      "nav.reviews": "Avaliações",
      "nav.contact": "Orçamento",
      "nav.admin": "Admin Demo",

      // Hero
      "hero.eyebrow": "Pintura Profissional de Confiança na Geórgia",
      "hero.titlePrefix": "Acabamentos de Precisão que ",
      "hero.titleAccent": "Transformam Cada Espaço",
      "hero.lead":
        "Pintura residencial e comercial em toda a Geórgia. Da preparação cuidadosa à entrega impecável, a HESED Painting of Georgia LLC entrega durabilidade e acabamento superior.",
      "hero.ctaEstimate": "Solicitar Orçamento Grátis",
      "hero.ctaGallery": "Ver Antes e Depois",
      "hero.trust1Val": "Licenciada e Segurada",
      "hero.trust1Lbl": "Cobertura Completa LLC na Geórgia",
      "hero.trust2Val": "Nota 4.9 ★",
      "hero.trust2Lbl": "Avaliações Reais de Clientes",
      "hero.trust3Val": "Antes e Depois",
      "hero.trust3Lbl": "Provas em Fotos e Vídeos",
      "hero.cardCaption":
        "Inspirado na nossa identidade: preparação rigorosa, proteção duradoura e precisão nas cores.",

      // About
      "about.eyebrow": "Sobre a Empresa",
      "about.title": "Qualidade Construída com Integridade e Execução Limpa",
      "about.subtitle":
        "Na HESED Painting of Georgia LLC, cada parede, armário e fachada é tratada com o cuidado que teríamos em nossa própria casa. Unimos tintas premium, preparo minucioso e comunicação transparente.",
      "about.hl1Title": "Proteção Sem Bagunça",
      "about.hl1Text": "Pisos, móveis e jardins protegidos cuidadosamente antes da primeira pincelada.",
      "about.hl2Title": "Materiais Premium",
      "about.hl2Text": "Tintas arquitetônicas de alta linha preparadas para o clima e umidade da Geórgia.",
      "about.hl3Title": "Prazos Cumpridos",
      "about.hl3Text": "Atualizações diárias claras e entrega pontual sem surpresas.",
      "about.hl4Title": "Vistoria de Satisfação",
      "about.hl4Text": "Inspecionamos cada recorte e acabamento junto com o cliente antes da entrega final.",
      "about.processTitle": "Nosso Padrão de Pintura em 4 Etapas",
      "about.step1Title": "1. Preparo e Reparos",
      "about.step1Desc": "Correção de drywall, lixamento, calafetação de frestas e aplicação de selador.",
      "about.step2Title": "2. Isolamento Completo",
      "about.step2Desc": "Lonas resistentes, fitas de precisão e contenção de poeira nas áreas de trabalho.",
      "about.step3Title": "3. Aplicação de Precisão",
      "about.step3Desc": "Demãos uniformes com airless, pincel e rolo para cobertura e brilho perfeitos.",
      "about.step4Title": "4. Limpeza e Entrega Final",
      "about.step4Desc": "Retoques detalhados, limpeza impecável do ambiente e aprovação do cliente.",

      // Services
      "services.eyebrow": "Nossos Serviços",
      "services.title": "Pintura Residencial e Comercial Completa",
      "services.subtitle":
        "Soluções sob medida para residências, escritórios e comércios na Geórgia (escopo de exemplo editável para o cliente).",
      "services.s1Title": "Pintura Interna",
      "services.s1Desc": "Paredes, tetos, sancas, rodapés e paredes de destaque com recortes perfeitos.",
      "services.s2Title": "Pintura Externa",
      "services.s2Desc": "Fachadas em siding, tijolo, estuque, venezianas e beirais resistentes ao clima.",
      "services.s3Title": "Pintura Comercial",
      "services.s3Desc": "Escritórios, lojas e salas comerciais executados com mínima interrupção.",
      "services.s4Title": "Renovação de Armários",
      "services.s4Desc": "Acabamento laqueado/pulverizado de fábrica para armários de cozinha e banheiro.",
      "services.s5Title": "Reparo de Drywall e Rodapés",
      "services.s5Desc": "Correção invisível de trincas, textura, troca de madeira danificada e acabamentos.",
      "services.s6Title": "Lavagem de Alta Pressão",
      "services.s6Desc": "Limpeza profunda de calçadas, decks, fachadas e pátios antes da pintura.",

      // Gallery
      "gallery.eyebrow": "Galeria Antes e Depois",
      "gallery.title": "Transformações Reais em Fotos e Vídeos",
      "gallery.subtitle":
        "Arraste o controle dourado para comparar fotos de Antes e Depois ou assista aos vídeos. Novas mídias serão enviadas pelo Painel Admin.",
      "gallery.filterAll": "Todos os Projetos",
      "gallery.filterInterior": "Interna",
      "gallery.filterExterior": "Externa",
      "gallery.filterCabinets": "Armários",
      "gallery.filterVideos": "Vídeos",
      "gallery.tagBefore": "Antes",
      "gallery.tagAfter": "Depois",
      "gallery.p1Cat": "Interna • Marietta, GA",
      "gallery.p1Title": "Sala de Estar Completa e Sancas",
      "gallery.p1Desc": "Reparo de drywall, paredes em alabastro fosco e molduras em branco acetinado.",
      "gallery.p2Cat": "Externa • Alpharetta, GA",
      "gallery.p2Title": "Restauração de Fachada e Varanda",
      "gallery.p2Desc": "Lavagem sob pressão, fundo preparador e acabamento em carvão e branco nítido.",
      "gallery.p3Cat": "Armários • Roswell, GA",
      "gallery.p3Title": "Cozinha de Madeira para Branco Pérola",
      "gallery.p3Desc": "Desengorduramento, lixamento fino, pintura pulverizada e novos puxadores dourados.",
      "gallery.p4Cat": "Vídeo • Duluth, GA",
      "gallery.p4Title": "Sala Comercial Entregue em 48 Horas",
      "gallery.p4Desc": "Clique no play para visualizar como os vídeos dos serviços aparecem no site.",
      "gallery.p5Cat": "Vídeo • Atlanta, GA",
      "gallery.p5Title": "Time-Lapse de Fachada e Porta Principal",
      "gallery.p5Desc": "Demonstração em vídeo de antes e depois adicionada pelo painel administrativo.",
      "gallery.sliderAria": "Arraste para comparar a transformação de antes e depois",
      "gallery.playAria": "Reproduzir prévia de vídeo",
      "modal.videoTitle": "Prévia de Vídeo do Projeto (Simulação do Protótipo)",
      "modal.videoCaption": "Prévia simulada em time-lapse. Na versão final, os vídeos MP4/WebM enviados no Admin serão reproduzidos aqui.",

      // Reviews
      "reviews.eyebrow": "Avaliações de Clientes",
      "reviews.title": "O Que Nossos Clientes Dizem",
      "reviews.subtitle":
        "Proprietários e empresas avaliam com estrelas e deixam comentários diretos sobre equipe, limpeza e acabamento.",
      "reviews.avgLabel": "Baseado em 48 avaliações de exemplo",
      "reviews.r1Quote":
        "\"A equipe da Hesed reparou três emendas no drywall e pintou todo o andar principal em três dias. Nenhuma gota no piso de madeira.\"",
      "reviews.r1Tag": "Pintura Interna • Marietta, GA",
      "reviews.r2Quote":
        "\"Nossos armários da cozinha parecem novos de fábrica. Comunicação excelente do orçamento até a vistoria final.\"",
      "reviews.r2Tag": "Renovação de Armários • Roswell, GA",
      "reviews.r3Quote":
        "\"Equipe super respeitosa, preço justo e recortes externos impecáveis. Já recomendamos para os vizinhos.\"",
      "reviews.r3Tag": "Pintura Externa • Kennesaw, GA",
      "reviews.formTitle": "Deixe Sua Avaliação",
      "reviews.formSub": "Conte como foi sua experiência com a HESED Painting of Georgia LLC.",
      "reviews.lblRating": "Sua Nota",
      "reviews.lblName": "Nome Completo",
      "reviews.phName": "Ex.: Sarah Jenkins",
      "reviews.lblService": "Serviço Realizado",
      "reviews.lblComment": "Seu Comentário",
      "reviews.phComment": "Conte como foi o atendimento e o resultado...",
      "reviews.btnSubmit": "Enviar Avaliação (Prévia)",
      "reviews.feedbackOk":
        "Prévia do protótipo: Obrigado! Sua avaliação de {stars} estrelas foi validada visualmente (sem banco de dados nesta Fase 1).",
      "reviews.feedbackErr": "Selecione a quantidade de estrelas e preencha seu nome e comentário.",

      // Contact & Estimate
      "contact.eyebrow": "Orçamento Grátis",
      "contact.title": "Pronto Para Renovar Sua Casa ou Empresa?",
      "contact.subtitle":
        "Solicite uma visita gratuita e sem compromisso na região metropolitana de Atlanta e cidades vizinhas na Geórgia.",
      "contact.phoneLbl": "Telefone / WhatsApp / SMS (Exemplo)",
      "contact.emailLbl": "E-mail (Exemplo)",
      "contact.areaLbl": "Regiões Atendidas",
      "contact.areaVal": "Atlanta, Marietta, Alpharetta, Roswell, Duluth e Região (GA)",
      "contact.hoursLbl": "Horário de Atendimento",
      "contact.hoursVal": "Seg – Sáb: 08:00 – 18:00",
      "contact.formTitle": "Agende Seu Orçamento Gratuito",
      "contact.lblClientName": "Seu Nome",
      "contact.lblPhone": "Telefone",
      "contact.lblEmail": "E-mail",
      "contact.lblProjectType": "Tipo de Serviço",
      "contact.lblNotes": "Detalhes do Projeto",
      "contact.phNotes": "Cômodos, andares da fachada, prazo desejado...",
      "contact.btnEstimate": "Solicitar Orçamento Grátis",
      "contact.feedbackOk":
        "Prévia do protótipo: Pedido validado! Na Fase 2 esta solicitação será enviada diretamente para o e-mail/WhatsApp do cliente.",
      "contact.feedbackErr": "Preencha seu nome e um telefone ou e-mail para contato.",

      // Footer
      "footer.rights": "© 2026 HESED Painting of Georgia LLC. Protótipo Visual.",
      "footer.adminLink": "Protótipo Painel Admin",

      // Admin Page
      "admin.title": "Painel Admin — Fotos, Vídeos e Avaliações",
      "admin.subtitle": "Gerencie fotos de Antes e Depois, vídeos dos serviços e comentários de clientes.",
      "admin.navUpload": "Adicionar Antes e Depois",
      "admin.navLibrary": "Biblioteca da Galeria",
      "admin.navReviews": "Moderar Comentários",
      "admin.backSite": "← Voltar ao Site Público",
      "admin.notice":
        "Protótipo Visual Estático: Você pode selecionar fotos e vídeos do computador para testar a pré-visualização ao vivo. Os arquivos ficam apenas na memória desta sessão e não são salvos em servidor.",
      "admin.stat1Lbl": "Projetos Publicados",
      "admin.stat2Lbl": "Vídeos de Serviços",
      "admin.stat3Lbl": "Avaliações de Clientes",
      "admin.stat4Lbl": "Aguardando Moderação",
      "admin.uploadTitle": "Publicar Novo Antes e Depois",
      "admin.uploadSub": "Escolha se este registro será um par de fotos (Antes/Depois) ou um vídeo do serviço.",
      "admin.lblProjTitle": "Título do Projeto",
      "admin.phProjTitle": "Ex.: Pintura Sala de Estar em Buckhead",
      "admin.lblCategory": "Categoria",
      "admin.lblCity": "Cidade (GA)",
      "admin.phCity": "Ex.: Marietta, GA",
      "admin.lblMediaType": "Tipo de Mídia",
      "admin.typePhotos": "Par de Fotos (Antes e Depois)",
      "admin.typeVideo": "Vídeo do Serviço (MP4 / WebM)",
      "admin.dropBefore": "Arraste ou selecione a foto ANTES",
      "admin.dropAfter": "Arraste ou selecione a foto DEPOIS",
      "admin.dropVideo": "Arraste ou selecione o VÍDEO do serviço",
      "admin.dropHintImg": "JPG, PNG ou WEBP (apenas pré-visualização)",
      "admin.dropHintVid": "MP4 ou WEBM (apenas pré-visualização)",
      "admin.btnChoose": "Selecionar Arquivo",
      "admin.btnSavePreview": "Simular Publicação na Galeria",
      "admin.btnClear": "Limpar Prévia",
      "admin.uploadErrType": "Tipo de arquivo inválido. Selecione uma imagem (JPG/PNG/WEBP) ou vídeo (MP4/WEBM).",
      "admin.uploadErrTitle": "Informe o título do projeto e selecione ao menos um arquivo para prévia.",
      "admin.uploadOk":
        "Prévia do protótipo: \"{title}\" validado com pré-visualização local! Na Fase 2 o envio irá para o armazenamento em nuvem e aparecerá no site público.",
      "admin.libTitle": "Mídias Cadastradas na Galeria (Exemplo)",
      "admin.thProject": "Projeto",
      "admin.thCategory": "Categoria",
      "admin.thType": "Formato",
      "admin.thStatus": "Status",
      "admin.thActions": "Ações",
      "admin.statusPub": "Publicado",
      "admin.statusPend": "Pendente",
      "admin.statusHid": "Oculto",
      "admin.revTitle": "Moderação de Avaliações de Clientes",
      "admin.revSub": "Aprove ou oculte comentários antes de exibi-los na página pública.",
      "admin.btnApprove": "Aprovar",
      "admin.btnHide": "Ocultar",
      "admin.btnRemove": "Excluir (Demo)"
    }
  };

  let currentLang = "en";

  function t(key, vars) {
    const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
    let text = dict[key] !== undefined ? dict[key] : TRANSLATIONS.en[key] || key;
    if (vars) {
      Object.keys(vars).forEach(function (varKey) {
        text = text.replace("{" + varKey + "}", String(vars[varKey]));
      });
    }
    return text;
  }

  function applyTranslations(lang) {
    currentLang = TRANSLATIONS[lang] ? lang : "en";
    document.documentElement.lang = currentLang === "pt" ? "pt-BR" : "en";

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      const key = el.getAttribute("data-i18n");
      el.textContent = t(key);
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-placeholder");
      el.setAttribute("placeholder", t(key));
    });

    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-aria");
      el.setAttribute("aria-label", t(key));
    });

    document.querySelectorAll("[data-lang-btn]").forEach(function (btn) {
      const btnLang = btn.getAttribute("data-lang-btn");
      btn.setAttribute("aria-pressed", btnLang === currentLang ? "true" : "false");
    });
  }

  function initI18n() {
    document.querySelectorAll("[data-lang-btn]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const lang = btn.getAttribute("data-lang-btn");
        applyTranslations(lang);
        document.dispatchEvent(new CustomEvent("hesed:langchange", { detail: { lang: currentLang } }));
      });
    });

    applyTranslations(currentLang);
  }

  window.HesedI18n = {
    t: t,
    getLang: function () {
      return currentLang;
    },
    applyTranslations: applyTranslations
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initI18n);
  } else {
    initI18n();
  }
})();
