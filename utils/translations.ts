import { TranslationDictionary } from '../types';

export const translations: TranslationDictionary = {
  // General
  appTitle: { es: 'Zona Segura', en: 'Safe Zone', fr: 'Zone Sûre', ar: 'منطقة آمنة', de: 'Sichere Zone' },
  back: { es: 'Volver', en: 'Back', fr: 'Retour', ar: 'عودة', de: 'Zurück' },
  continue: { es: 'Continuar', en: 'Continue', fr: 'Continuer', ar: 'استمر', de: 'Weiter' },
  cancel: { es: 'Cancelar', en: 'Cancel', fr: 'Annuler', ar: 'إلغاء', de: 'Abbrechen' },
  save: { es: 'Guardar', en: 'Save', fr: 'Sauvegarder', ar: 'حفظ', de: 'Speichern' },
  close: { es: 'Cerrar', en: 'Close', fr: 'Fermer', ar: 'إغلاق', de: 'Schließen' },
  
  // Home
  welcomeTitle: { es: 'No estás solo/a.', en: 'You are not alone.', fr: 'Tu n\'es pas seul.', ar: 'لست وحدك.', de: 'Du bist nicht allein.' },
  welcomeSubtitle: { es: 'Estamos aquí para escucharte y ayudarte.', en: 'We are here to listen and help.', fr: 'Nous sommes là pour vous écouter.', ar: 'نحن هنا للاستماع إليك ومساعدتك.', de: 'Wir sind hier, um zuzuhören.' },
  btnReportTitle: { es: 'Necesito reportar', en: 'Report Issue', fr: 'Signaler', ar: 'إبلاغ', de: 'Melden' },
  btnReportDesc: { es: 'Cuéntanos qué pasó.', en: 'Tell us what happened.', fr: 'Racontez-nous.', ar: 'أخبرنا ماذا حدث.', de: 'Erzähl uns was passiert ist.' },
  btnResourcesTitle: { es: 'Ayuda y Consejos', en: 'Help & Advice', fr: 'Aide & Conseils', ar: 'المساعدة والنصائح', de: 'Hilfe & Rat' },
  btnResourcesDesc: { es: 'Recursos y guía legal.', en: 'Resources and legal guide.', fr: 'Ressources et guide juridique.', ar: 'الموارد والدليل القانوني.', de: 'Ressourcen und Rechtsberatung.' },
  btnTimeCapsule: { es: 'Cápsula del Tiempo', en: 'Time Capsule', fr: 'Capsule Temporelle', ar: 'كبسولة الزمن', de: 'Zeitkapsel' },
  btnTimeCapsuleDesc: { es: 'Guarda pruebas', en: 'Save evidence', fr: 'Garder des preuves', ar: 'حفظ الأدلة', de: 'Beweise speichern' },
  
  // Auth & Account
  loginTitle: { es: 'Iniciar Sesión', en: 'Login', fr: 'Connexion', ar: 'تسجيل الدخول', de: 'Anmelden' },
  signupTitle: { es: 'Crear Cuenta', en: 'Sign Up', fr: 'S\'inscrire', ar: 'إنشاء حساب', de: 'Registrieren' },
  username: { es: 'Usuario', en: 'Username', fr: 'Utilisateur', ar: 'اسم المستخدم', de: 'Benutzername' },
  pin: { es: 'PIN de acceso', en: 'Access PIN', fr: 'Code PIN', ar: 'رمز الدخول', de: 'Zugangs-PIN' },
  logout: { es: 'Cerrar Sesión', en: 'Log Out', fr: 'Déconnexion', ar: 'تسجيل الخروج', de: 'Abmelden' },
  viewHistory: { es: 'Historial de Reportes', en: 'Report History', fr: 'Historique', ar: 'سجل التقارير', de: 'Berichtsverlauf' },
  accountDesc: { es: 'Tus datos se guardan de forma segura en este dispositivo.', en: 'Data saved securely on this device.', fr: 'Données sauvegardées sur cet appareil.', ar: 'يتم حفظ البيانات بشكل آمن على هذا الجهاز.', de: 'Daten sicher auf diesem Gerät gespeichert.' },

  // Panic Button
  panicTitle: { es: '¿Enviar alerta?', en: 'Send alert?', fr: 'Envoyer l\'alerte?', ar: 'إرسال تنبيه؟', de: 'Alarm senden?' },
  panicDesc: { es: 'Esto notificará al equipo de seguridad.', en: 'This notifies security.', fr: 'Cela notifie la sécurité.', ar: 'سيتم إشعار الأمن.', de: 'Dies benachrichtigt die Sicherheit.' },
  panicConfirm: { es: '¡PEDIR AYUDA!', en: 'GET HELP!', fr: 'A L\'AIDE!', ar: 'احصل على المساعدة!', de: 'HILFE HOLEN!' },
  panicSentTitle: { es: 'Alerta Enviada', en: 'Alert Sent', fr: 'Alerte Envoyée', ar: 'تم إرسال التنبيه', de: 'Alarm gesendet' },
  panicSentDesc: { es: 'Ayuda en camino.', en: 'Help is coming.', fr: 'Les secours arrivent.', ar: 'المساعدة في الطريق.', de: 'Hilfe kommt.' },
  quickExit: { es: 'Salida Rápida', en: 'Quick Exit', fr: 'Sortie Rapide', ar: 'خروج سريع', de: 'Schnellsuche' },
  selectSchoolPanic: { es: 'Selecciona tu centro antes de alertar', en: 'Select school before alerting', fr: 'Sélectionnez l\'école', ar: 'اختر المدرسة', de: 'Schule auswählen' },

  // Report Flow & School
  selectSchool: { es: 'Selecciona tu Centro', en: 'Select School', fr: 'Choisir l\'école', ar: 'اختر المدرسة', de: 'Schule wählen' },
  searchSchool: { es: 'Buscar colegio o instituto...', en: 'Search school...', fr: 'Rechercher une école...', ar: 'بحث عن مدرسة...', de: 'Schule suchen...' },
  step1Title: { es: 'Hola.', en: 'Hello.', fr: 'Bonjour.', ar: 'مرحباً.', de: 'Hallo.' },
  step1Subtitle: { es: 'Te escuchamos.', en: 'We listen.', fr: 'Nous écoutons.', ar: 'نحن نستمع.', de: 'Wir hören zu.' },
  step1Desc: { es: 'Cuéntanos tu relación con la situación.', en: 'Tell us your role.', fr: 'Votre rôle.', ar: 'أخبرنا دورك.', de: 'Deine Rolle.' },
  roleVictim: { es: 'Soy la víctima', en: 'I am the victim', fr: 'Je suis la victime', ar: 'أنا الضحية', de: 'Ich bin das Opfer' },
  roleWitness: { es: 'Soy testigo', en: 'I am a witness', fr: 'Je suis témoin', ar: 'أنا شاهد', de: 'Ich bin Zeuge' },
  roleFamily: { es: 'Familiar/Amigo', en: 'Family/Friend', fr: 'Famille/Ami', ar: 'عائلة / صديق', de: 'Familie/Freund' },
  
  step2Title: { es: '¿Qué ocurrió?', en: 'What happened?', fr: 'Que s\'est-il passé?', ar: 'ماذا حدث؟', de: 'Was ist passiert?' },
  typePhysical: { es: 'Acoso Físico', en: 'Physical', fr: 'Physique', ar: 'جسدي', de: 'Körperlich' },
  typeCyber: { es: 'Ciberbullying', en: 'Cyber', fr: 'Cyber', ar: 'إلكتروني', de: 'Cyber' },
  typeVerbal: { es: 'Verbal', en: 'Verbal', fr: 'Verbal', ar: 'لفظي', de: 'Verbal' },
  typeExclusion: { es: 'Exclusión', en: 'Exclusion', fr: 'Exclusion', ar: 'إقصاء', de: 'Ausgrenzung' },

  step3Title: { es: 'Detalles', en: 'Details', fr: 'Détails', ar: 'تفاصيل', de: 'Details' },
  step3Note: { es: 'Puedes adjuntar pruebas más tarde.', en: 'Attach proof later.', fr: 'Preuves plus tard.', ar: 'أرفق الأدلة لاحقاً.', de: 'Beweise später.' },
  placeholderDesc: { es: 'Cuéntanos...', en: 'Tell us...', fr: 'Racontez...', ar: 'أخبرنا...', de: 'Erzähl uns...' },
  anonymousLabel: { es: 'Anónimo', en: 'Anonymous', fr: 'Anonyme', ar: 'مجهول', de: 'Anonym' },
  anonymousHint: { es: 'Tus datos están seguros.', en: 'Data is safe.', fr: 'Données sécurisées.', ar: 'البيانات آمنة.', de: 'Daten sicher.' },
  contactInfoTitle: { es: 'Contacto', en: 'Contact', fr: 'Contact', ar: 'اتصال', de: 'Kontakt' },
  labelName: { es: 'Nombre', en: 'Name', fr: 'Nom', ar: 'الاسم', de: 'Name' },
  labelContact: { es: 'Email/Tel', en: 'Email/Phone', fr: 'Email/Tél', ar: 'البريد/الهاتف', de: 'E-Mail/Tel' },
  
  step4Title: { es: 'Enviar', en: 'Submit', fr: 'Envoyer', ar: 'إرسال', de: 'Senden' },
  step4Desc: { es: 'Todo listo.', en: 'All set.', fr: 'Tout est prêt.', ar: 'كل شيء جاهز.', de: 'Alles bereit.' },
  btnSubmit: { es: 'Enviar Reporte', en: 'Send Report', fr: 'Envoyer', ar: 'إرسال التقرير', de: 'Bericht senden' },
  errorMissingData: { es: 'Faltan datos.', en: 'Missing data.', fr: 'Données manquantes.', ar: 'بيانات مفقودة.', de: 'Fehlende Daten.' },

  // Success
  successTitle: { es: 'Enviado', en: 'Sent', fr: 'Envoyé', ar: 'تم الإرسال', de: 'Gesendet' },
  successDesc: { es: 'Gracias por tu valentía.', en: 'Thanks for your bravery.', fr: 'Merci pour votre courage.', ar: 'شكراً لشجاعتك.', de: 'Danke für deinen Mut.' },
  btnHome: { es: 'Inicio', en: 'Home', fr: 'Accueil', ar: 'الرئيسية', de: 'Startseite' },

  // Resources (Renamed for clarity)
  resourcesTitle: { es: 'Centro de Ayuda', en: 'Help Center', fr: 'Centre d\'Aide', ar: 'مركز المساعدة', de: 'Hilfezentrum' },
  tabAll: { es: 'Todo', en: 'All', fr: 'Tout', ar: 'الكل', de: 'Alle' },
  tabAction: { es: 'Protocolos', en: 'Protocols', fr: 'Protocoles', ar: 'إجراءات', de: 'Protokolle' },
  tabLegal: { es: 'Derechos', en: 'Rights', fr: 'Droits', ar: 'حقوق', de: 'Rechte' },
  tabEmotional: { es: 'Apoyo', en: 'Support', fr: 'Soutien', ar: 'دعم', de: 'Unterstützung' },
  
  // AI Assistant (Renamed)
  aiTitle: { es: 'Asistente AI', en: 'AI Assistant', fr: 'Assistant IA', ar: 'مساعد الذكاء الاصطناعي', de: 'KI-Assistent' },
  aiDesc: { es: 'Soy tu asistente virtual seguro. Pregúntame si tienes dudas sobre qué hacer.', en: 'I am your safe virtual assistant. Ask me if you have doubts.', fr: 'Je suis votre assistant virtuel.', ar: 'أنا مساعدك الافتراضي الآمن.', de: 'Ich bin dein sicherer Assistent.' },
  aiPlaceholder: { es: 'Ej: ¿Cómo bloqueo a alguien?', en: 'Ex: How to block someone?', fr: 'Ex: Comment bloquer?', ar: 'مثال: كيف أحظر شخصاً؟', de: 'Bsp: Wie blockiere ich jemanden?' },
  
  // Time Capsule
  capsuleTitle: { es: 'Cápsula', en: 'Capsule', fr: 'Capsule', ar: 'الكبسولة', de: 'Kapsel' },
  capsuleNote: { es: 'Espacio seguro.', en: 'Safe space.', fr: 'Espace sûr.', ar: 'مساحة آمنة.', de: 'Sicherer Raum.' },
  capsuleExampleTitle: { es: 'Ejemplo', en: 'Example', fr: 'Exemple', ar: 'مثال', de: 'Beispiel' },
  capsuleExampleDesc: { es: 'Así funciona.', en: 'How it works.', fr: 'Comment ça marche.', ar: 'كيف يعمل.', de: 'So funktioniert es.' },
  capsuleEmpty: { es: 'Vacía', en: 'Empty', fr: 'Vide', ar: 'فارغة', de: 'Leer' },
  capsuleEmptyDesc: { es: 'Añade contenido.', en: 'Add content.', fr: 'Ajouter du contenu.', ar: 'أضف محتوى.', de: 'Inhalt hinzufügen.' },
  btnAddNote: { es: 'Añadir', en: 'Add', fr: 'Ajouter', ar: 'إضافة', de: 'Hinzufügen' },
  inputPlaceholder: { es: 'Escribe aquí...', en: 'Write here...', fr: 'Écrivez ici...', ar: 'اكتب هنا...', de: 'Hier schreiben...' },
  addImage: { es: 'Imagen', en: 'Image', fr: 'Image', ar: 'صورة', de: 'Bild' },
  btnUnderstand: { es: 'Entendido', en: 'Got it', fr: 'Compris', ar: 'فهمت', de: 'Verstanden' },
  openExample: { es: 'Ver Ejemplo', en: 'Example', fr: 'Exemple', ar: 'مثال', de: 'Beispiel' }
};
