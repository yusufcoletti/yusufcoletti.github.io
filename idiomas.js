// Traducciones de la página. El español está en index.html; aquí, por cada texto:
// italiano, inglés, francés, alemán y árabe. Lo que no aparece (nombres propios,
// marcas y tecnologías) se queda igual en todos los idiomas.
const LANGS = ['it', 'en', 'fr', 'de', 'ar'];
const TEXTS = {
  // Cabecera y portada
  'Yusuf Coletti, consultor informático': ['Yusuf Coletti, consulente informatico', 'Yusuf Coletti, IT consultant', 'Yusuf Coletti, consultant informatique', 'Yusuf Coletti, IT-Berater', 'يوسف كوليتي، مستشار في تقنية المعلومات'],
  'Saltar al contenido': ['Vai al contenuto', 'Skip to content', 'Aller au contenu', 'Zum Inhalt springen', 'انتقل إلى المحتوى'],
  'Principal': ['Principale', 'Main', 'Principale', 'Hauptmenü', 'الرئيسية'],
  'Proyectos': ['Progetti', 'Projects', 'Projets', 'Projekte', 'المشاريع'],
  'Experiencia': ['Esperienza', 'Experience', 'Expérience', 'Erfahrung', 'الخبرة'],
  'Formación': ['Formazione', 'Education', 'Formation', 'Ausbildung', 'التعليم'],
  'Contacto': ['Contatti', 'Contact', 'Contact', 'Kontakt', 'التواصل'],
  'Consultor informático. Implanto sistemas de gestión y automatizo procesos para empresas.': [
    'Consulente informatico. Implemento sistemi gestionali e automatizzo processi per le aziende.',
    'IT consultant. I set up management systems and automate processes for companies.',
    'Consultant informatique. Je mets en place des systèmes de gestion et j’automatise des processus pour les entreprises.',
    'IT-Berater. Ich führe Managementsysteme ein und automatisiere Prozesse für Unternehmen.',
    'مستشار في تقنية المعلومات. أُنشئ أنظمة إدارة وأؤتمت العمليات للشركات.'],
  'Contactar': ['Contattami', 'Get in touch', 'Me contacter', 'Kontakt', 'تواصل معي'],
  'Ver proyectos': ['Vedi i progetti', 'See projects', 'Voir les projets', 'Projekte ansehen', 'عرض المشاريع'],
  'Idiomas': ['Lingue', 'Languages', 'Langues', 'Sprachen', 'اللغات'],
  'Escribe un comando:': ['Scrivi un comando:', 'Type a command:', 'Tapez une commande :', 'Gib einen Befehl ein:', 'اكتب أمرًا:'],
  'Ese comando no existe.': ['Questo comando non esiste.', 'That command does not exist.', 'Cette commande n’existe pas.', 'Diesen Befehl gibt es nicht.', 'هذا الأمر غير موجود.'],
  'Abriendo mi currículum en otra pestaña.': ['Apro il mio curriculum in un’altra scheda.', 'Opening my CV in a new tab.', 'J’ouvre mon CV dans un nouvel onglet.', 'Mein Lebenslauf öffnet sich in einem neuen Tab.', 'أفتح سيرتي الذاتية في علامة تبويب جديدة.'],
  'Elegir idioma de la página': ['Scegli la lingua della pagina', 'Choose the page language', 'Choisir la langue de la page', 'Sprache der Seite wählen', 'اختر لغة الصفحة'],
  'Nativo': ['Madrelingua', 'Native', 'Langue maternelle', 'Muttersprache', 'لغة أم'],
  'Básico': ['Base', 'Basic', 'Notions', 'Grundkenntnisse', 'أساسي'],

  // Sobre mí
  'Sobre mí': ['Chi sono', 'About me', 'À propos', 'Über mich', 'نبذة عني'],
  'Estudio informática y empresa a la vez, y trabajo en las dos cosas.': [
    'Studio informatica ed economia aziendale insieme, e lavoro in entrambi i campi.',
    'I study computer science and business at the same time, and I work in both.',
    'J’étudie l’informatique et la gestion en même temps, et je travaille dans les deux.',
    'Ich studiere Informatik und BWL gleichzeitig und arbeite in beiden Bereichen.',
    'أدرس المعلوماتية وإدارة الأعمال معًا، وأعمل في المجالين.'],
  'Informática': ['Informatica', 'Computing', 'Informatique', 'Informatik', 'المعلوماتية'],
  'Empresa': ['Azienda', 'Business', 'Entreprise', 'Unternehmen', 'إدارة الأعمال'],
  'Estudio': ['Studio', 'Studies', 'Études', 'Studium', 'الدراسة'],
  'Trabajo': ['Lavoro', 'Work', 'Travail', 'Arbeit', 'العمل'],
  'Mi día a día': ['Ogni giorno', 'Day to day', 'Au quotidien', 'Alltag', 'يوميًا'],
  'Ingeniería Informática, con menciones en Inteligencia Artificial y Sistemas de Información': [
    'Ingegneria informatica, con indirizzi in intelligenza artificiale e sistemi informativi',
    'Computer Engineering, specialising in Artificial Intelligence and Information Systems',
    'Ingénierie informatique, avec mentions en intelligence artificielle et systèmes d’information',
    'Informatik mit den Schwerpunkten Künstliche Intelligenz und Informationssysteme',
    'هندسة المعلوماتية، بتخصصي الذكاء الاصطناعي ونظم المعلومات'],
  'Consultor en Coletti Consulting': ['Consulente in Coletti Consulting', 'Consultant at Coletti Consulting', 'Consultant chez Coletti Consulting', 'Berater bei Coletti Consulting', 'مستشار في Coletti Consulting'],
  'Desarrollo e implanto soluciones digitales para empresas': ['Sviluppo e implemento soluzioni digitali per le aziende', 'I build and roll out digital solutions for companies', 'Je développe et mets en place des solutions numériques pour les entreprises', 'Ich entwickle und implementiere digitale Lösungen für Unternehmen', 'أطوّر الحلول الرقمية للشركات وأطبّقها'],
  'Administración y Dirección de Empresas, en el mismo doble grado de la Universidad de Granada': [
    'Economia aziendale, nella stessa doppia laurea dell’Università di Granada',
    'Business Administration, in the same double degree at the University of Granada',
    'Gestion des entreprises, dans la même double licence de l’Université de Grenade',
    'BWL, im selben Doppelstudium an der Universität Granada',
    'إدارة الأعمال، ضمن الإجازة المزدوجة نفسها في جامعة غرناطة'],
  'Administrador en Natuhal S.L.': ['Amministratore di Natuhal S.L.', 'Manager at Natuhal S.L.', 'Gérant de Natuhal S.L.', 'Geschäftsführer der Natuhal S.L.', 'مدير في Natuhal S.L.'],
  'Llevo equipo, clientes, proveedores, cuentas e inventario': ['Gestisco squadra, clienti, fornitori, conti e inventario', 'I run the team, customers, suppliers, accounts and stock', 'Je gère l’équipe, les clients, les fournisseurs, les comptes et les stocks', 'Ich leite Team, Kunden, Lieferanten, Finanzen und Lager', 'أدير الفريق والزبائن والموردين والحسابات والمخزون'],
  'Donde se cruzan': ['Dove si incontrano', 'Where they meet', 'Là où ils se croisent', 'Wo sie sich treffen', 'حيث يلتقيان'],
  'Inteligencia artificial aplicada a la empresa, para optimizar y automatizar procesos.': [
    'Intelligenza artificiale applicata all’azienda, per ottimizzare e automatizzare i processi.',
    'Artificial intelligence applied to business, to improve and automate processes.',
    'L’intelligence artificielle appliquée à l’entreprise, pour optimiser et automatiser les processus.',
    'Künstliche Intelligenz im Unternehmen, um Prozesse zu optimieren und zu automatisieren.',
    'الذكاء الاصطناعي المطبَّق في الشركات، لتحسين العمليات وأتمتتها.'],

  // Proyectos
  'Red social para profesionales que trabajan con cita, como barberos, tatuadores o entrenadores. Enseñan su trabajo, llevan su agenda y sus clientes reservan desde cualquier foto.': [
    'Social network per professionisti che lavorano su appuntamento, come barbieri, tatuatori o allenatori. Mostrano il loro lavoro, gestiscono l’agenda e i clienti prenotano da qualsiasi foto.',
    'A social network for professionals who work by appointment, such as barbers, tattoo artists or trainers. They show their work and manage their calendar, and clients book from any photo.',
    'Réseau social pour les professionnels qui travaillent sur rendez-vous, comme les barbiers, les tatoueurs ou les coachs. Ils montrent leur travail, gèrent leur agenda et leurs clients réservent depuis n’importe quelle photo.',
    'Soziales Netzwerk für alle, die mit Terminen arbeiten, etwa Barbiere, Tätowierer oder Trainer. Sie zeigen ihre Arbeit, führen ihren Kalender, und ihre Kunden buchen direkt über jedes Foto.',
    'شبكة اجتماعية للمهنيين الذين يعملون بالمواعيد، مثل الحلاقين وفناني الوشم والمدربين. يعرضون أعمالهم وينظمون مواعيدهم، ويحجز زبائنهم من أي صورة.'],
  'Abrir mauaid.com': ['Apri mauaid.com', 'Open mauaid.com', 'Ouvrir mauaid.com', 'mauaid.com öffnen', 'افتح mauaid.com'],
  'Proyecto propio, en desarrollo.': ['Progetto personale, in sviluppo.', 'My own project, in development.', 'Projet personnel, en développement.', 'Eigenes Projekt, in Entwicklung.', 'مشروع خاص، قيد التطوير.'],
  'Para el profesional': ['Per il professionista', 'For the professional', 'Pour le professionnel', 'Für die Profis', 'للمهني'],
  'Perfil con fotos, vídeos, servicios y precios': ['Profilo con foto, video, servizi e prezzi', 'Profile with photos, videos, services and prices', 'Profil avec photos, vidéos, services et tarifs', 'Profil mit Fotos, Videos, Leistungen und Preisen', 'ملف شخصي بالصور والفيديو والخدمات والأسعار'],
  'Agenda semanal con el importe previsto': ['Agenda settimanale con l’incasso previsto', 'Weekly calendar with expected takings', 'Agenda hebdomadaire avec le montant prévu', 'Wochenkalender mit erwartetem Umsatz', 'جدول أسبوعي مع الدخل المتوقع'],
  'Horario con turno partido y días libres': ['Orario con turni spezzati e giorni liberi', 'Opening hours with split shifts and days off', 'Horaires avec coupure et jours de repos', 'Arbeitszeiten mit geteilten Schichten und freien Tagen', 'أوقات عمل بفترتين وأيام عطلة'],
  'Negocios con varios profesionales': ['Attività con più professionisti', 'Businesses with several professionals', 'Établissements avec plusieurs professionnels', 'Betriebe mit mehreren Fachleuten', 'محلات تضم عدة مهنيين'],
  'Para el cliente': ['Per il cliente', 'For the client', 'Pour le client', 'Für die Kunden', 'للزبون'],
  'Buscador y mapa por especialidad': ['Ricerca e mappa per specialità', 'Search and map by speciality', 'Recherche et carte par spécialité', 'Suche und Karte nach Fachgebiet', 'بحث وخريطة حسب التخصص'],
  'Cita en tres pasos: servicio, hora y confirmar': ['Prenotazione in tre passi: servizio, ora e conferma', 'Booking in three steps: service, time and confirm', 'Rendez-vous en trois étapes : service, heure et confirmation', 'Termin in drei Schritten: Leistung, Uhrzeit, bestätigen', 'حجز في ثلاث خطوات: الخدمة والوقت والتأكيد'],
  'Cambios y cancelaciones sin llamar': ['Modifiche e cancellazioni senza telefonare', 'Changes and cancellations without calling', 'Modifications et annulations sans appeler', 'Ändern und absagen ohne Anruf', 'تعديل وإلغاء دون اتصال'],
  'Comentarios y mensajes privados': ['Commenti e messaggi privati', 'Comments and private messages', 'Commentaires et messages privés', 'Kommentare und private Nachrichten', 'تعليقات ورسائل خاصة'],
  'Cómo está hecha': ['Com’è fatta', 'How it’s built', 'Comment c’est fait', 'Wie es gebaut ist', 'كيف بُنيت'],
  'Web con React y Vite': ['Web con React e Vite', 'Web with React and Vite', 'Web avec React et Vite', 'Web mit React und Vite', 'موقع ويب باستخدام React و Vite'],
  'App para iPhone y Android con Expo': ['App per iPhone e Android con Expo', 'iPhone and Android app with Expo', 'Application iPhone et Android avec Expo', 'App für iPhone und Android mit Expo', 'تطبيق لآيفون وأندرويد باستخدام Expo'],
  'Base de datos, cuentas y archivos en Supabase': ['Database, account e file su Supabase', 'Database, accounts and files on Supabase', 'Base de données, comptes et fichiers sur Supabase', 'Datenbank, Konten und Dateien in Supabase', 'قاعدة البيانات والحسابات والملفات على Supabase'],
  'Pruebas automáticas de la base de datos': ['Test automatici del database', 'Automated database tests', 'Tests automatiques de la base de données', 'Automatische Datenbanktests', 'اختبارات آلية لقاعدة البيانات'],
  'Agenda digital accesible para el alumnado del CEE Fundación Purísima Concepción, en Granada. Cada estudiante sigue su día paso a paso con pictogramas, y sus profesionales ven el progreso en tiempo real.': [
    'Agenda digitale accessibile per gli studenti della scuola di educazione speciale CEE Fundación Purísima Concepción, a Granada. Ognuno segue la giornata passo dopo passo con pittogrammi, e gli educatori vedono i progressi in tempo reale.',
    'An accessible digital planner for students at CEE Fundación Purísima Concepción, a special education school in Granada. Each student follows their day step by step with pictograms, and staff see their progress in real time.',
    'Agenda numérique accessible pour les élèves du CEE Fundación Purísima Concepción, une école d’éducation spécialisée à Grenade. Chaque élève suit sa journée pas à pas avec des pictogrammes, et l’équipe voit ses progrès en temps réel.',
    'Barrierearmer digitaler Tagesplaner für die Förderschule CEE Fundación Purísima Concepción in Granada. Die Lernenden folgen ihrem Tag Schritt für Schritt mit Piktogrammen, und die Fachkräfte sehen den Fortschritt in Echtzeit.',
    'مفكرة رقمية ميسّرة لطلاب مدرسة التربية الخاصة CEE Fundación Purísima Concepción في غرناطة. يتابع كل طالب يومه خطوة بخطوة بالرموز المصورة، ويرى المختصون تقدمه في الوقت الفعلي.'],
  'Mi parte': ['Il mio contributo', 'My part', 'Ma contribution', 'Mein Beitrag', 'مساهمتي'],
  'Panel de profesionales, agenda del estudiante, filtros y asistente para crear actividades': [
    'Pannello degli educatori, agenda dello studente, filtri e procedura guidata per creare attività',
    'Staff dashboard, student planner, filters and a wizard for creating activities',
    'Tableau de bord de l’équipe, agenda de l’élève, filtres et assistant de création d’activités',
    'Bereich für Fachkräfte, Tagesplaner, Filter und Assistent zum Erstellen von Aktivitäten',
    'لوحة المختصين ومفكرة الطالب والمرشحات ومساعد لإنشاء الأنشطة'],
  'Tecnología': ['Tecnologia', 'Technology', 'Technologie', 'Technik', 'التقنيات'],
  'Next.js, React, TypeScript, Convex y Tailwind CSS': ['Next.js, React, TypeScript, Convex e Tailwind CSS', 'Next.js, React, TypeScript, Convex and Tailwind CSS', 'Next.js, React, TypeScript, Convex et Tailwind CSS', 'Next.js, React, TypeScript, Convex und Tailwind CSS', 'Next.js و React و TypeScript و Convex و Tailwind CSS'],
  'Contexto': ['Contesto', 'Context', 'Contexte', 'Rahmen', 'السياق'],
  'Proyecto en equipo, Universidad de Granada, 2026': ['Progetto di gruppo, Università di Granada, 2026', 'Team project, University of Granada, 2026', 'Projet en équipe, Université de Grenade, 2026', 'Teamprojekt, Universität Granada, 2026', 'مشروع جماعي، جامعة غرناطة، 2026'],
  'Aplicación Android para un museo de aviación. Tiene catálogo, visita guiada, asistente, lectura de etiquetas NFC y realidad aumentada con puntos que explican cada parte del avión.': [
    'App Android per un museo dell’aviazione. Ha catalogo, visita guidata, assistente, lettura di tag NFC e realtà aumentata con punti che spiegano ogni parte dell’aereo.',
    'An Android app for an aviation museum. It has a catalogue, a guided tour, an assistant, NFC tag reading and augmented reality with points that explain each part of the aircraft.',
    'Application Android pour un musée de l’aviation. Elle propose un catalogue, une visite guidée, un assistant, la lecture d’étiquettes NFC et la réalité augmentée avec des points qui expliquent chaque partie de l’avion.',
    'Android-App für ein Luftfahrtmuseum. Mit Katalog, Führung, Assistent, NFC-Tags und Augmented Reality, in der Punkte jeden Teil des Flugzeugs erklären.',
    'تطبيق أندرويد لمتحف طيران. يضم دليلًا وجولة إرشادية ومساعدًا وقراءة بطاقات NFC وواقعًا معززًا بنقاط تشرح كل جزء من الطائرة.'],
  'Visor de aviones en 3D que se mueve con el giroscopio': ['Visualizzatore di aerei in 3D che si muove con il giroscopio', '3D aircraft viewer that moves with the gyroscope', 'Visionneuse d’avions en 3D qui bouge avec le gyroscope', '3D-Flugzeugansicht, die sich mit dem Gyroskop bewegt', 'عارض طائرات ثلاثي الأبعاد يتحرك مع الجيروسكوب'],
  'Kotlin, Android y SceneView': ['Kotlin, Android e SceneView', 'Kotlin, Android and SceneView', 'Kotlin, Android et SceneView', 'Kotlin, Android und SceneView', 'Kotlin و Android و SceneView'],
  'Proyecto en equipo, 2025 y 2026': ['Progetto di gruppo, 2025 e 2026', 'Team project, 2025 and 2026', 'Projet en équipe, 2025 et 2026', 'Teamprojekt, 2025 und 2026', 'مشروع جماعي، 2025 و2026'],

  // Sistemas
  'Todo en un mismo sistema': ['Tutto in un unico sistema', 'Everything in one system', 'Tout dans un même système', 'Alles in einem System', 'كل شيء في نظام واحد'],
  'Trabajo con Odoo: módulos de gestión y aplicaciones a medida.': ['Lavoro con Odoo: moduli gestionali e applicazioni su misura.', 'I work with Odoo: management modules and custom apps.', 'Je travaille avec Odoo : modules de gestion et applications sur mesure.', 'Ich arbeite mit Odoo: Verwaltungsmodule und maßgeschneiderte Apps.', 'أعمل بنظام Odoo: وحدات إدارية وتطبيقات مخصصة.'],
  'Clientes y oportunidades': ['Clienti e opportunità', 'Customers and leads', 'Clients et opportunités', 'Kunden und Verkaufschancen', 'الزبائن والفرص'],
  'Punto de venta': ['Punto vendita', 'Point of sale', 'Point de vente', 'Kasse', 'نقطة البيع'],
  'Cobro en tienda': ['Incasso in negozio', 'In-store payments', 'Encaissement en magasin', 'Bezahlen im Laden', 'الدفع في المتجر'],
  'Tienda online': ['Negozio online', 'Online shop', 'Boutique en ligne', 'Onlineshop', 'المتجر الإلكتروني'],
  'Catálogo y pedidos': ['Catalogo e ordini', 'Catalogue and orders', 'Catalogue et commandes', 'Katalog und Bestellungen', 'المنتجات والطلبات'],
  'Inventario': ['Inventario', 'Inventory', 'Stocks', 'Lager', 'المخزون'],
  'Existencias y almacén': ['Scorte e magazzino', 'Stock and warehouse', 'Quantités et entrepôt', 'Bestände und Lagerorte', 'الكميات والمستودع'],
  'Compras': ['Acquisti', 'Purchasing', 'Achats', 'Einkauf', 'المشتريات'],
  'Proveedores y reposición': ['Fornitori e riordino', 'Suppliers and restocking', 'Fournisseurs et réassort', 'Lieferanten und Nachschub', 'الموردون وإعادة التموين'],
  'Facturación': ['Fatturazione', 'Invoicing', 'Facturation', 'Rechnungen', 'الفوترة'],
  'Facturas y cobros': ['Fatture e incassi', 'Invoices and payments', 'Factures et paiements', 'Belege und Zahlungen', 'الفواتير والتحصيل'],
  'Contabilidad': ['Contabilità', 'Accounting', 'Comptabilité', 'Buchhaltung', 'المحاسبة'],
  'Cuentas e impuestos': ['Conti e imposte', 'Accounts and taxes', 'Comptes et impôts', 'Konten und Steuern', 'الحسابات والضرائب'],
  'Apps a medida': ['App su misura', 'Custom apps', 'Applis sur mesure', 'Eigene Apps', 'تطبيقات مخصصة'],
  'Lo que no viene de serie': ['Ciò che non c’è di serie', 'What doesn’t come as standard', 'Ce qui n’existe pas de série', 'Was es nicht fertig gibt', 'ما لا يتوفر جاهزًا'],

  // Experiencia
  'Consultor informático': ['Consulente informatico', 'IT consultant', 'Consultant informatique', 'IT-Berater', 'مستشار في تقنية المعلومات'],
  'Coletti Consulting, desde enero de 2025': ['Coletti Consulting, da gennaio 2025', 'Coletti Consulting, since January 2025', 'Coletti Consulting, depuis janvier 2025', 'Coletti Consulting, seit Januar 2025', 'Coletti Consulting، منذ يناير 2025'],
  'Desarrollo proyectos de consultoría informática, tecnológica y de transformación digital.': ['Sviluppo progetti di consulenza informatica, tecnologica e di trasformazione digitale.', 'I deliver IT, technology and digital transformation consulting projects.', 'Je mène des projets de conseil en informatique, en technologie et en transformation numérique.', 'Ich betreue Beratungsprojekte zu IT, Technologie und digitaler Transformation.', 'أنفّذ مشاريع استشارية في المعلوماتية والتقنية والتحول الرقمي.'],
  'Energía.': ['Energia.', 'Energy.', 'Énergie.', 'Energie.', 'الطاقة.'],
  'He colaborado con Ecolectiva y Eclimatica en autoconsumo colectivo.': ['Ho collaborato con Ecolectiva ed Eclimatica nell’autoconsumo collettivo.', 'I have worked with Ecolectiva and Eclimatica on shared solar self-consumption.', 'J’ai collaboré avec Ecolectiva et Eclimatica sur l’autoconsommation collective.', 'Ich habe mit Ecolectiva und Eclimatica an gemeinschaftlichem Eigenverbrauch gearbeitet.', 'تعاونت مع Ecolectiva و Eclimatica في الاستهلاك الذاتي الجماعي للطاقة.'],
  'Análisis.': ['Analisi.', 'Analysis.', 'Analyse.', 'Analyse.', 'التحليل.'],
  'Estudio la viabilidad de los proyectos y modelo y optimizo los procesos operativos y la gestión de usuarios.': ['Studio la fattibilità dei progetti e modello e ottimizzo i processi operativi e la gestione degli utenti.', 'I study whether projects are viable, and model and improve operations and user management.', 'J’étudie la viabilité des projets, et je modélise et optimise les processus opérationnels et la gestion des utilisateurs.', 'Ich prüfe die Machbarkeit von Projekten und modelliere und optimiere Betriebsabläufe und Nutzerverwaltung.', 'أدرس جدوى المشاريع وأنمذج العمليات التشغيلية وإدارة المستخدمين وأحسّنها.'],
  'Automatización.': ['Automazione.', 'Automation.', 'Automatisation.', 'Automatisierung.', 'الأتمتة.'],
  'Implanto soluciones ERP y CRM para que los proyectos energéticos sean más eficientes y sostenibles.': ['Implemento soluzioni ERP e CRM per rendere i progetti energetici più efficienti e sostenibili.', 'I set up ERP and CRM solutions that make energy projects more efficient and sustainable.', 'Je mets en place des solutions ERP et CRM pour rendre les projets énergétiques plus efficaces et durables.', 'Ich führe ERP- und CRM-Lösungen ein, damit Energieprojekte effizienter und nachhaltiger werden.', 'أطبّق حلول ERP و CRM لتصبح مشاريع الطاقة أكثر كفاءة واستدامة.'],
  'Administrador': ['Amministratore', 'Manager', 'Gérant', 'Geschäftsführer', 'مدير'],
  'Natuhal S.L., desde diciembre de 2024': ['Natuhal S.L., da dicembre 2024', 'Natuhal S.L., since December 2024', 'Natuhal S.L., depuis décembre 2024', 'Natuhal S.L., seit Dezember 2024', 'Natuhal S.L.، منذ ديسمبر 2024'],
  'Llevo la gestión completa de un establecimiento especializado en productos alimentarios.': ['Mi occupo della gestione completa di un negozio specializzato in prodotti alimentari.', 'I run every aspect of a shop specialising in food products.', 'J’assure la gestion complète d’un établissement spécialisé dans les produits alimentaires.', 'Ich leite ein Fachgeschäft für Lebensmittel in allen Bereichen.', 'أتولى الإدارة الكاملة لمتجر متخصص في المنتجات الغذائية.'],
  'Operativa.': ['Operatività.', 'Operations.', 'Opérations.', 'Betrieb.', 'التشغيل.'],
  'Dirijo el día a día, coordino al equipo y trato directamente con los clientes.': ['Dirigo l’attività quotidiana, coordino la squadra e tratto direttamente con i clienti.', 'I run the day to day, coordinate the team and deal directly with customers.', 'Je dirige le quotidien, je coordonne l’équipe et je suis en contact direct avec les clients.', 'Ich leite das Tagesgeschäft, koordiniere das Team und habe direkten Kundenkontakt.', 'أدير العمل اليومي وأنسّق الفريق وأتعامل مباشرة مع الزبائن.'],
  'Compras.': ['Acquisti.', 'Purchasing.', 'Achats.', 'Einkauf.', 'المشتريات.'],
  'Negocio con los proveedores y optimizo los procesos comerciales.': ['Negozio con i fornitori e ottimizzo i processi commerciali.', 'I negotiate with suppliers and improve commercial processes.', 'Je négocie avec les fournisseurs et j’optimise les processus commerciaux.', 'Ich verhandle mit Lieferanten und optimiere die Geschäftsprozesse.', 'أتفاوض مع الموردين وأحسّن العمليات التجارية.'],
  'Control.': ['Controllo.', 'Control.', 'Contrôle.', 'Kontrolle.', 'الرقابة.'],
  'Superviso las finanzas y el inventario.': ['Controllo le finanze e l’inventario.', 'I oversee finances and stock.', 'Je supervise les finances et les stocks.', 'Ich überwache Finanzen und Lager.', 'أشرف على المالية والمخزون.'],

  // Formación
  '16 asignaturas superadas en un solo curso, mientras trabajaba.': ['16 esami superati in un solo anno accademico, mentre lavoravo.', '16 courses passed in a single academic year, while working.', '16 matières validées en une seule année, tout en travaillant.', '16 Fächer in einem einzigen Studienjahr bestanden, neben der Arbeit.', '16 مادة اجتزتها في سنة دراسية واحدة وأنا أعمل.'],
  'Doble Grado en Ingeniería Informática y ADE': ['Doppia laurea in Ingegneria informatica ed Economia aziendale', 'Double degree in Computer Engineering and Business Administration', 'Double licence en ingénierie informatique et gestion des entreprises', 'Doppelstudium Informatik und BWL', 'إجازة مزدوجة في هندسة المعلوماتية وإدارة الأعمال'],
  'Universidad de Granada, 2022–2027': ['Università di Granada, 2022–2027', 'University of Granada, 2022–2027', 'Université de Grenade, 2022–2027', 'Universität Granada, 2022–2027', 'جامعة غرناطة، 2022–2027'],
  'Con dos menciones: Inteligencia Artificial y Sistemas de Información.': ['Con due indirizzi: Intelligenza artificiale e Sistemi informativi.', 'With two specialisations: Artificial Intelligence and Information Systems.', 'Avec deux spécialisations : intelligence artificielle et systèmes d’information.', 'Mit zwei Schwerpunkten: Künstliche Intelligenz und Informationssysteme.', 'بتخصصين: الذكاء الاصطناعي ونظم المعلومات.'],
  'Ganador': ['Vincitore', 'Winner', 'Lauréat', 'Gewinner', 'فائز'],
  'Python para principiantes': ['Python per principianti', 'Python for beginners', 'Python pour débutants', 'Python für Einsteiger', 'بايثون للمبتدئين'],
  'Introducción al Desarrollo Web': ['Introduzione allo sviluppo web', 'Introduction to web development', 'Introduction au développement web', 'Einführung in die Webentwicklung', 'مقدمة في تطوير الويب'],
  'C++ para principiantes': ['C++ per principianti', 'C++ for beginners', 'C++ pour débutants', 'C++ für Einsteiger', '‏C++ للمبتدئين'],
  'Aprende C++': ['Impara il C++', 'Learn C++', 'Apprendre le C++', 'C++ lernen', 'تعلّم C++'],
  'Introducción a Linux y Bash Scripting': ['Introduzione a Linux e Bash scripting', 'Introduction to Linux and Bash scripting', 'Introduction à Linux et aux scripts Bash', 'Einführung in Linux und Bash-Skripte', 'مقدمة في لينكس وبرمجة Bash'],

  // Herramientas
  'Herramientas': ['Strumenti', 'Tools', 'Outils', 'Werkzeuge', 'الأدوات'],
  'Programación': ['Programmazione', 'Programming', 'Programmation', 'Programmierung', 'البرمجة'],
  'Python, Java, C, C++ y CLIPS. Programación orientada a objetos, estructuras de datos y algoritmos': ['Python, Java, C, C++ e CLIPS. Programmazione a oggetti, strutture dati e algoritmi', 'Python, Java, C, C++ and CLIPS. Object-oriented programming, data structures and algorithms', 'Python, Java, C, C++ et CLIPS. Programmation orientée objet, structures de données et algorithmes', 'Python, Java, C, C++ und CLIPS. Objektorientierung, Datenstrukturen und Algorithmen', 'Python و Java و C و C++ و CLIPS. البرمجة كائنية التوجه وهياكل البيانات والخوارزميات'],
  'Web': ['Web', 'Web', 'Web', 'Web', 'الويب'],
  'JavaScript, PHP, Ruby, HTML y CSS': ['JavaScript, PHP, Ruby, HTML e CSS', 'JavaScript, PHP, Ruby, HTML and CSS', 'JavaScript, PHP, Ruby, HTML et CSS', 'JavaScript, PHP, Ruby, HTML und CSS', 'JavaScript و PHP و Ruby و HTML و CSS'],
  'Gestión': ['Gestione', 'Management', 'Gestion', 'Verwaltung', 'الإدارة'],
  'Odoo: CRM, punto de venta, tienda online, contabilidad, inventario, compras, facturación y aplicaciones a medida': ['Odoo: CRM, punto vendita, negozio online, contabilità, inventario, acquisti, fatturazione e applicazioni su misura', 'Odoo: CRM, point of sale, online shop, accounting, inventory, purchasing, invoicing and custom apps', 'Odoo : CRM, point de vente, boutique en ligne, comptabilité, stocks, achats, facturation et applications sur mesure', 'Odoo: CRM, Kasse, Onlineshop, Buchhaltung, Lager, Einkauf, Rechnungen und eigene Apps', 'Odoo: إدارة علاقات الزبائن ونقطة البيع والمتجر الإلكتروني والمحاسبة والمخزون والمشتريات والفوترة وتطبيقات مخصصة'],
  'Inteligencia artificial': ['Intelligenza artificiale', 'Artificial intelligence', 'Intelligence artificielle', 'Künstliche Intelligenz', 'الذكاء الاصطناعي'],
  'Modelos y herramientas para desarrollar más rápido, automatizar y analizar negocio': ['Modelli e strumenti per sviluppare più in fretta, automatizzare e analizzare il business', 'Models and tools to develop faster, automate and analyse business', 'Modèles et outils pour développer plus vite, automatiser et analyser l’activité', 'Modelle und Werkzeuge, um schneller zu entwickeln, zu automatisieren und Geschäftsdaten zu analysieren', 'نماذج وأدوات لتسريع التطوير والأتمتة وتحليل الأعمال'],
  'Sistemas': ['Sistemi', 'Systems', 'Systèmes', 'Systeme', 'الأنظمة'],
  'Linux, línea de comandos, Bash y redes': ['Linux, riga di comando, Bash e reti', 'Linux, command line, Bash and networks', 'Linux, ligne de commande, Bash et réseaux', 'Linux, Kommandozeile, Bash und Netzwerke', 'لينكس وسطر الأوامر و Bash والشبكات'],

  // Forma de trabajar
  'Forma de trabajar': ['Il mio modo di lavorare', 'How I work', 'Ma façon de travailler', 'So arbeite ich', 'أسلوبي في العمل'],
  'Evaluación de Kodo People, sobre 100. Destaca mi eficiencia social, diligencia, pensamiento analítico y cooperatividad.': ['Valutazione di Kodo People, su 100. Spiccano efficienza sociale, diligenza, pensiero analitico e cooperazione.', 'Kodo People assessment, out of 100. My social efficiency, diligence, analytical thinking and cooperation stand out.', 'Évaluation de Kodo People, sur 100. Mes points forts : aisance sociale, assiduité, esprit d’analyse et coopération.', 'Bewertung von Kodo People, von 100. Besonders stark: soziale Effizienz, Sorgfalt, analytisches Denken und Kooperation.', 'تقييم Kodo People من 100. أبرز نقاطي: الكفاءة الاجتماعية والاجتهاد والتفكير التحليلي والتعاون.'],
  'Compromiso': ['Impegno', 'Commitment', 'Engagement', 'Engagement', 'الالتزام'],
  'Autonomía y proactividad': ['Autonomia e proattività', 'Autonomy and initiative', 'Autonomie et proactivité', 'Selbstständigkeit und Initiative', 'الاستقلالية والمبادرة'],
  'Organización': ['Organizzazione', 'Organisation', 'Organisation', 'Organisation', 'التنظيم'],
  'Creatividad': ['Creatività', 'Creativity', 'Créativité', 'Kreativität', 'الإبداع'],
  'Pensamiento crítico': ['Pensiero critico', 'Critical thinking', 'Esprit critique', 'Kritisches Denken', 'التفكير النقدي'],
  'Motivación intrínseca': ['Motivazione intrinseca', 'Intrinsic motivation', 'Motivation intrinsèque', 'Intrinsische Motivation', 'الدافع الذاتي'],

  // Contacto
  'Mauaid: elegir servicio al pedir cita': ['Mauaid: scelta del servizio alla prenotazione', 'Mauaid: choosing a service when booking', 'Mauaid : choix du service à la réservation', 'Mauaid: Auswahl der Leistung bei der Buchung', 'Mauaid: اختيار الخدمة عند الحجز'],
  'Mauaid: publicaciones de un barbero en la página de inicio': ['Mauaid: post di un barbiere nella pagina iniziale', 'Mauaid: a barber’s posts on the home feed', 'Mauaid : publications d’un barbier sur la page d’accueil', 'Mauaid: Beiträge eines Barbiers auf der Startseite', 'Mauaid: منشورات حلاق في الصفحة الرئيسية'],
  'Mauaid: perfil de un barbero con sus trabajos': ['Mauaid: profilo di un barbiere con i suoi lavori', 'Mauaid: a barber’s profile with their work', 'Mauaid : profil d’un barbier avec ses réalisations', 'Mauaid: Profil eines Barbiers mit Arbeiten', 'Mauaid: ملف حلاق مع أعماله'],
  'Mauaid: elegir día y hora': ['Mauaid: scelta di giorno e ora', 'Mauaid: choosing a day and time', 'Mauaid : choix du jour et de l’heure', 'Mauaid: Auswahl von Tag und Uhrzeit', 'Mauaid: اختيار اليوم والساعة'],
  'Mauaid: confirmar la cita': ['Mauaid: conferma dell’appuntamento', 'Mauaid: confirming the appointment', 'Mauaid : confirmation du rendez-vous', 'Mauaid: Termin bestätigen', 'Mauaid: تأكيد الموعد'],
  'Mauaid: agenda del día de un barbero': ['Mauaid: agenda del giorno di un barbiere', 'Mauaid: a barber’s daily schedule', 'Mauaid : agenda du jour d’un barbier', 'Mauaid: Tagesplan eines Barbiers', 'Mauaid: جدول يوم حلاق'],
  'GuiaMe: panel del profesional con el progreso de cada estudiante': ['GuiaMe: pannello del professionista con i progressi di ogni studente', 'GuiaMe: staff dashboard with each student’s progress', 'GuiaMe : tableau de bord du professionnel avec les progrès de chaque élève', 'GuiaMe: Übersicht für Fachkräfte mit dem Fortschritt der Lernenden', 'GuiaMe: لوحة المختص مع تقدم كل طالب'],
  'MuseoMóvil: avión Demoiselle en 3D': ['MuseoMóvil: aereo Demoiselle in 3D', 'MuseoMóvil: Demoiselle aircraft in 3D', 'MuseoMóvil : avion Demoiselle en 3D', 'MuseoMóvil: Flugzeug Demoiselle in 3D', 'MuseoMóvil: طائرة Demoiselle ثلاثية الأبعاد'],
  'Inicio': ['Home', 'Home', 'Accueil', 'Startseite', 'الرئيسية'],
  'Perfil': ['Profilo', 'Profile', 'Profil', 'Profil', 'الملف الشخصي'],
  'Pedir cita': ['Prenotare', 'Booking', 'Prendre rendez-vous', 'Termin buchen', 'حجز موعد'],
  'Agenda': ['Agenda', 'Schedule', 'Agenda', 'Kalender', 'جدول المواعيد'],
  'Formulario de contacto': ['Modulo di contatto', 'Contact form', 'Formulaire de contact', 'Kontaktformular', 'نموذج التواصل'],
  'Nombre': ['Nome', 'Name', 'Nom', 'Name', 'الاسم'],
  'Tu correo': ['La tua e-mail', 'Your email', 'Votre e-mail', 'Deine E-Mail', 'بريدك الإلكتروني'],
  'Mensaje': ['Messaggio', 'Message', 'Message', 'Nachricht', 'الرسالة'],
  'Enviar mensaje': ['Invia messaggio', 'Send message', 'Envoyer', 'Nachricht senden', 'إرسال الرسالة'],
  'Me llega por correo a través de FormSubmit.': ['Mi arriva per e-mail tramite FormSubmit.', 'It reaches me by email through FormSubmit.', 'Il m’arrive par e-mail via FormSubmit.', 'Kommt per E-Mail über FormSubmit bei mir an.', 'تصلني بالبريد عبر FormSubmit.'],
  'Enviando…': ['Invio in corso…', 'Sending…', 'Envoi…', 'Wird gesendet…', 'جارٍ الإرسال…'],
  'Mensaje enviado. Te respondo pronto.': ['Messaggio inviato. Ti rispondo presto.', 'Message sent. I’ll reply soon.', 'Message envoyé. Je vous réponds bientôt.', 'Nachricht gesendet. Ich melde mich bald.', 'تم إرسال الرسالة. سأرد قريبًا.'],
  'No se ha podido enviar. Prueba más tarde o escríbeme por LinkedIn.': ['Invio non riuscito. Riprova più tardi o scrivimi su LinkedIn.', 'It couldn’t be sent. Try again later or message me on LinkedIn.', 'L’envoi a échoué. Réessayez plus tard ou écrivez-moi sur LinkedIn.', 'Senden fehlgeschlagen. Versuch es später oder schreib mir auf LinkedIn.', 'تعذر الإرسال. حاول لاحقًا أو راسلني عبر LinkedIn.'],
  '¿Hablamos?': ['Ne parliamo?', 'Shall we talk?', 'On en parle ?', 'Sprechen wir?', 'هل نتحدث؟'],
  'Estoy abierto a nuevas oportunidades y a colaborar en proyectos de tecnología, datos e inteligencia artificial.': ['Sono aperto a nuove opportunità e a collaborare a progetti di tecnologia, dati e intelligenza artificiale.', 'I’m open to new opportunities and to working together on technology, data and artificial intelligence projects.', 'Je suis ouvert à de nouvelles opportunités et à des collaborations sur des projets de technologie, de données et d’intelligence artificielle.', 'Ich bin offen für neue Möglichkeiten und für die Zusammenarbeit an Projekten rund um Technologie, Daten und künstliche Intelligenz.', 'أرحب بفرص جديدة وبالتعاون في مشاريع التقنية والبيانات والذكاء الاصطناعي.'],
  // Guías de estudio
  'Guías de estudio': ['Guide di studio', 'Study guides', 'Guides de révision', 'Lernguides', 'أدلة الدراسة'],
  'Cinco guías interactivas de la carrera, con teoría, test y ejercicios.': ['Cinque guide interattive dell’università, con teoria, test ed esercizi.', 'Five interactive guides from my degree, with theory, quizzes and exercises.', 'Cinq guides interactifs de mes études, avec théorie, tests et exercices.', 'Fünf interaktive Guides aus dem Studium, mit Theorie, Tests und Übungen.', 'خمسة أدلة تفاعلية من دراستي الجامعية، تضم النظرية والاختبارات والتمارين.'],
  'Ver las guías': ['Vedi le guide', 'See the guides', 'Voir les guides', 'Guides ansehen', 'عرض الأدلة'],
  'Guías de estudio, Yusuf Coletti': ['Guide di studio, Yusuf Coletti', 'Study guides, Yusuf Coletti', 'Guides de révision, Yusuf Coletti', 'Lernguides, Yusuf Coletti', 'أدلة الدراسة، يوسف كوليتي'],
  'Guías interactivas de la carrera. Se abren en el navegador y guardan tu progreso. Están en español.': ['Guide interattive dell’università. Si aprono nel browser e salvano i tuoi progressi. Sono in spagnolo.', 'Interactive guides from my degree. They open in the browser and save your progress. They are in Spanish.', 'Guides interactifs de mes études. Ils s’ouvrent dans le navigateur et enregistrent ta progression. Ils sont en espagnol.', 'Interaktive Guides aus dem Studium. Sie öffnen sich im Browser und speichern deinen Fortschritt. Sie sind auf Spanisch.', 'أدلة تفاعلية من دراستي الجامعية. تُفتح في المتصفح وتحفظ تقدمك. وهي بالإسبانية.'],
  'Dirección Financiera': ['Finanza aziendale', 'Corporate Finance', 'Finance d’entreprise', 'Unternehmens\u00adfinanzierung', 'الإدارة المالية'],
  'Derecho Fiscal': ['Diritto tributario', 'Tax Law', 'Droit fiscal', 'Steuerrecht', 'القانون الضريبي'],
  'El IRPF de 2026 en Andalucía, de principio a fin': ['L’imposta spagnola sul reddito 2026 in Andalusia, dall’inizio alla fine', 'Spanish income tax 2026 in Andalusia, from start to finish', 'L’impôt espagnol sur le revenu 2026 en Andalousie, du début à la fin', 'Die spanische Einkommensteuer 2026 in Andalusien, von Anfang bis Ende', 'ضريبة الدخل الإسبانية لعام 2026 في الأندلس، من البداية إلى النهاية'],
  'Tres simulacros y 28 prácticas que se corrigen solos': ['Tre simulazioni e 28 esercitazioni che si correggono da sole', 'Three mock exams and 28 exercises that mark themselves', 'Trois examens blancs et 28 exercices avec correction automatique', 'Drei Probeprüfungen und 28 Übungen mit automatischer Korrektur', 'ثلاثة اختبارات تجريبية و28 تمرينًا بتصحيح تلقائي'],
  'Visión por Computador': ['Visione artificiale', 'Computer Vision', 'Vision par ordinateur', 'Computer Vision', 'الرؤية الحاسوبية'],
  'Examen final': ['Esame finale', 'Final exam', 'Examen final', 'Abschlussprüfung', 'الامتحان النهائي'],
  'Test de teoría': ['Test di teoria', 'Theory test', 'Test de théorie', 'Theorietest', 'اختبار النظرية'],
  'Práctica 3 paso a paso': ['Esercitazione 3 passo dopo passo', 'Assignment 3, step by step', 'TP 3 pas à pas', 'Praktikum 3 Schritt für Schritt', 'التطبيق العملي 3 خطوة بخطوة'],
  'Los ocho temas, de bonos y VAN a CMPC y VAA': ['Gli otto temi, da obbligazioni e VAN a WACC e APV', 'All eight topics, from bonds and NPV to WACC and APV', 'Les huit thèmes, des obligations et de la VAN au CMPC et à la VANA', 'Alle acht Themen, von Anleihen und Kapitalwert bis WACC und APV', 'المواضيع الثمانية، من السندات وصافي القيمة الحالية إلى WACC وAPV'],
  'Asignaturas': ['Materie', 'Subjects', 'Matières', 'Fächer', 'المواد'],
  'Ejercicios completos que se corrigen solos': ['Esercizi completi che si correggono da soli', 'Full exercises that mark themselves', 'Exercices complets avec correction automatique', 'Vollständige Übungen mit automatischer Korrektur', 'تمارين كاملة بتصحيح تلقائي'],
  'Calculadoras, test y flashcards': ['Calcolatrici, test e flashcard', 'Calculators, quizzes and flashcards', 'Calculatrices, tests et flashcards', 'Rechner, Tests und Karteikarten', 'آلات حاسبة واختبارات وبطاقات تعليمية'],
  'La teoría que cae, ordenada por frecuencia': ['La teoria d’esame, ordinata per frequenza', 'The theory that comes up, sorted by frequency', 'La théorie qui tombe, triée par fréquence', 'Prüfungstheorie, nach Häufigkeit sortiert', 'النظرية التي ترد في الامتحان، مرتبة حسب التكرار'],
  'Simulacros y tres exámenes reales corregidos': ['Simulazioni e tre esami reali corretti', 'Mock tests and three real exams with answers', 'Examens blancs et trois examens réels corrigés', 'Probetests und drei echte Prüfungen mit Lösungen', 'اختبارات تجريبية وثلاثة امتحانات حقيقية مع الحلول'],
  'Algoritmos que avanzan paso a paso': ['Algoritmi che avanzano passo dopo passo', 'Algorithms you can step through', 'Algorithmes à dérouler pas à pas', 'Algorithmen Schritt für Schritt', 'خوارزميات تتقدم خطوة بخطوة'],
  '69 pasos en un mapa de metro': ['69 passi in una mappa della metro', '69 steps on a metro map', '69 étapes sur un plan de métro', '69 Schritte auf einem U-Bahn-Plan', '69 خطوة على خريطة مترو'],
  'Código comentado de fastai y PyTorch para Colab': ['Codice commentato di fastai e PyTorch per Colab', 'Commented fastai and PyTorch code for Colab', 'Code fastai et PyTorch commenté pour Colab', 'Kommentierter fastai- und PyTorch-Code für Colab', 'شيفرة fastai وPyTorch مشروحة لـ Colab'],
  'Notas por paso y uso sin conexión': ['Note per ogni passo e uso offline', 'Notes for each step and offline use', 'Notes par étape et usage hors ligne', 'Notizen je Schritt und Offline-Nutzung', 'ملاحظات لكل خطوة واستخدام دون اتصال'],
  'Procesadores de Lenguajes': ['Compilatori', 'Compilers', 'Compilateurs', 'Compilerbau', 'المترجمات'],
  'Teoría y prácticas': ['Teoria ed esercitazioni', 'Theory and assignments', 'Théorie et TP', 'Theorie und Praktika', 'النظرية والتطبيقات العملية'],
  'Taller de código sobre un traductor en flex y bison': ['Laboratorio di codice su un traduttore in flex e bison', 'Coding workshop on a flex and bison translator', 'Atelier de code sur un traducteur en flex et bison', 'Code-Werkstatt zu einem Übersetzer mit flex und bison', 'ورشة برمجة على مترجم مكتوب بـ flex وbison'],
  'El traductor en el navegador, paso a paso': ['Il traduttore nel browser, passo dopo passo', 'The translator in the browser, step by step', 'Le traducteur dans le navigateur, pas à pas', 'Der Übersetzer im Browser, Schritt für Schritt', 'المترجم في المتصفح خطوة بخطوة'],
  'Problemas y simulacros que se corrigen solos': ['Problemi e simulazioni che si correggono da soli', 'Problems and mock exams that mark themselves', 'Problèmes et examens blancs avec correction automatique', 'Aufgaben und Probeprüfungen mit automatischer Korrektur', 'مسائل واختبارات تجريبية بتصحيح تلقائي'],
  'Abrir guía': ['Apri la guida', 'Open guide', 'Ouvrir le guide', 'Guide öffnen', 'فتح الدليل'],
  'Volver a la web': ['Torna al sito', 'Back to the site', 'Retour au site', 'Zurück zur Website', 'العودة إلى الموقع'],
  'Guía de Dirección Financiera': ['Guida di Finanza aziendale', 'Corporate Finance guide', 'Guide de finance d’entreprise', 'Guide zu Unternehmensfinanzierung', 'دليل الإدارة المالية'],
  'Guía de Derecho Fiscal': ['Guida di Diritto tributario', 'Tax Law guide', 'Guide de droit fiscal', 'Guide zu Steuerrecht', 'دليل القانون الضريبي'],
  'Guía de Procesadores de Lenguajes': ['Guida di Compilatori', 'Compilers guide', 'Guide de compilateurs', 'Guide zu Compilerbau', 'دليل المترجمات'],
  'Guía de teoría de Visión por Computador': ['Guida di teoria di Visione artificiale', 'Computer Vision theory guide', 'Guide de théorie de vision par ordinateur', 'Theorieguide zu Computer Vision', 'دليل نظرية الرؤية الحاسوبية'],
  'Guía de la práctica 3 de Visión por Computador': ['Guida all’esercitazione 3 di Visione artificiale', 'Computer Vision assignment 3 guide', 'Guide du TP 3 de vision par ordinateur', 'Guide zum Praktikum 3 in Computer Vision', 'دليل التطبيق العملي 3 للرؤية الحاسوبية'],
};

let language = 'es';
const translate = text => {
  if (language === 'es') return text;
  if (language === 'en' && /^\d+,\d$/.test(text)) return text.replace(',', '.');
  return TEXTS[text]?.[LANGS.indexOf(language)] ?? text;
};

// Se recuerda el texto en español de cada trozo de la página
const pieces = [];
{
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode, text = node.data.trim();
    if (!text || node.parentElement.closest('script, [data-hello], [data-same]')) continue;
    const [before, after] = node.data.split(text);
    pieces.push([text, value => { node.data = before + value + after; }]);
  }
  document.querySelectorAll('[aria-label]').forEach(el =>
    pieces.push([el.getAttribute('aria-label'), value => el.setAttribute('aria-label', value)]));
  document.querySelectorAll('img[alt]').forEach(img => pieces.push([img.alt, value => { img.alt = value; }]));
  pieces.push([document.title, value => { document.title = value; }]);
}

function setLanguage(code) {
  language = code;
  document.documentElement.lang = code;
  document.documentElement.dir = code === 'ar' ? 'rtl' : 'ltr';
  pieces.forEach(([text, write]) => write(translate(text)));
  try { localStorage.setItem('idioma', code); } catch {}
}
