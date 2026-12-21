window.__mvLoaded = true;   // index.html bu bayrağa bakarak kodun yüklendiğini anlar
  /* ================= Telefonu ekrana sığdır ================= */
  const phoneEl = document.querySelector(".phone");
  function fitPhone() {
    const scale = Math.min(1, (innerHeight - 20) / 780, (innerWidth - 20) / 390);
    phoneEl.style.setProperty("--fit", String(Math.max(0.35, scale)));
  }
  addEventListener("resize", fitPhone);
  const FORCE_LANGUAGE = location.hash === "#dil";                 // "Dil Değiştir" ile açıldı: oturum hatırlanmasın, dil ekranı açılsın
  const DEMO = /[?&]demo(=|&|$)/.test(location.search);        // ?demo=1: telefon çerçevesi ve sahte ana ekran
  if (DEMO) { document.body.classList.add("demo"); fitPhone(); }

  /* ================= MV logosu (siyah-kırmızı) ================= */
  const LOGO_TPL = `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="MV"><defs><linearGradient id="__ID__g1" x1="12" y1="14" x2="106" y2="108" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ff5a5a"/><stop offset=".5" stop-color="#e3162a"/><stop offset="1" stop-color="#8a0012"/></linearGradient><linearGradient id="__ID__g2" x1="20" y1="100" x2="100" y2="20" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ffffff" stop-opacity=".15"/><stop offset="1" stop-color="#ffffff" stop-opacity=".85"/></linearGradient><radialGradient id="__ID__bg" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="#2a2a2c"/><stop offset=".55" stop-color="#101011"/><stop offset="1" stop-color="#000000"/></radialGradient><linearGradient id="__ID__g3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#ffd0d0"/></linearGradient><linearGradient id="__ID__gl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".16"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><filter id="__ID__glow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="4.5"/></filter></defs><rect x="1" y="1" width="118" height="118" rx="29" fill="url(#__ID__bg)" stroke="rgba(255,60,70,.35)" stroke-width="1.4"/><rect x="1" y="1" width="118" height="64" rx="29" fill="url(#__ID__gl)"/><g class="logo-swirl" style="transform-origin:60px 60px"><path d="M21.8 83.8L20.3 82.3L19.0 80.6L17.8 78.8L16.7 77.0L15.7 75.0L14.8 73.0L14.0 71.0L13.3 68.9L12.7 66.7L12.3 64.6L11.9 62.4L11.6 60.1L11.5 57.9L11.5 55.6L11.5 53.3L11.7 51.1L12.0 48.8L12.5 46.6L13.0 44.3L13.6 42.1L14.4 39.9L15.2 37.8L16.2 35.7L17.3 33.6L18.4 31.6L19.7 29.6L21.1 27.7L22.5 25.9L24.1 24.1L25.7 22.4L27.4 20.8L29.2 19.2L31.1 17.8L33.0 16.4L35.0 15.2L37.1 14.0L39.2 12.9L41.4 11.9L43.7 11.1L45.9 10.3L48.2 9.7L50.6 9.1L52.9 8.7L55.3 8.4L57.7 8.2L60.1 8.1L62.5 8.2L64.9 8.3L67.3 8.6L69.7 8.9L72.0 9.4L74.4 10.0L76.7 10.7L78.9 11.6L81.2 12.5L83.3 13.5L85.5 14.7L87.5 15.9L89.5 17.2L91.5 18.6L93.4 20.1L95.2 21.7L96.9 23.4L98.5 25.2L100.1 27.0L101.6 28.9L102.9 30.9L104.2 32.9L105.4 35.0L106.5 37.1L107.5 39.3L108.4 41.5L109.2 43.8L109.9 46.1L110.4 48.4L110.9 50.8L111.3 53.2L111.5 55.5L111.7 57.9L111.7 60.3L111.6 62.7L111.5 65.1L111.2 67.5L110.8 69.9L110.3 72.2L109.7 74.5L109.0 76.8L108.2 79.1L107.3 81.3L106.3 83.5L105.2 85.6L104.0 87.7L102.7 89.8L101.4 91.8L99.9 93.7L98.4 95.6L96.8 97.4L95.0 99.1L93.3 100.8L91.4 102.4L89.5 103.9L87.5 105.3L85.4 106.7L83.3 108.0L81.1 109.1L78.9 110.2L76.6 111.2L74.2 112.0L71.8 112.7L69.4 113.2L69.4 113.2L71.6 111.6L73.7 110.1L75.8 108.6L77.7 107.0L79.6 105.5L81.3 103.8L83.0 102.2L84.6 100.5L86.1 98.8L87.5 97.0L88.8 95.3L90.0 93.5L91.1 91.7L92.2 89.8L93.1 88.0L94.0 86.1L94.8 84.2L95.5 82.4L96.1 80.5L96.6 78.6L97.1 76.7L97.5 74.8L97.8 73.0L98.0 71.1L98.1 69.2L98.2 67.4L98.2 65.6L98.1 63.8L98.0 62.0L97.8 60.2L97.5 58.5L97.1 56.8L96.7 55.1L96.2 53.4L95.7 51.8L95.1 50.2L94.4 48.7L93.7 47.1L93.0 45.7L92.1 44.2L91.2 42.8L90.3 41.4L89.3 40.1L88.3 38.8L87.2 37.6L86.1 36.4L84.9 35.3L83.7 34.2L82.4 33.2L81.1 32.2L79.8 31.3L78.4 30.4L77.0 29.6L75.6 28.9L74.2 28.2L72.7 27.6L71.2 27.0L69.6 26.5L68.1 26.1L66.5 25.7L64.9 25.4L63.3 25.2L61.7 25.0L60.1 24.9L58.4 24.9L56.8 24.9L55.2 25.0L53.5 25.2L51.9 25.4L50.3 25.7L48.7 26.1L47.1 26.6L45.5 27.1L43.9 27.7L42.4 28.4L40.9 29.1L39.4 29.9L37.9 30.8L36.5 31.7L35.1 32.7L33.7 33.8L32.4 34.9L31.2 36.1L29.9 37.3L28.8 38.6L27.6 40.0L26.6 41.4L25.6 42.9L24.6 44.4L23.7 46.0L22.9 47.6L22.2 49.3L21.5 51.0L20.9 52.8L20.4 54.6L19.9 56.4L19.5 58.2L19.2 60.1L19.0 62.0L18.9 63.9L18.8 65.9L18.9 67.8L19.0 69.8L19.2 71.8L19.4 73.7L19.8 75.7L20.2 77.7L20.8 79.7L21.3 81.7L21.8 83.8Z" fill="#ff2a3a" opacity=".5" filter="url(#__ID__glow)"/><path d="M21.8 83.8L20.3 82.3L19.0 80.6L17.8 78.8L16.7 77.0L15.7 75.0L14.8 73.0L14.0 71.0L13.3 68.9L12.7 66.7L12.3 64.6L11.9 62.4L11.6 60.1L11.5 57.9L11.5 55.6L11.5 53.3L11.7 51.1L12.0 48.8L12.5 46.6L13.0 44.3L13.6 42.1L14.4 39.9L15.2 37.8L16.2 35.7L17.3 33.6L18.4 31.6L19.7 29.6L21.1 27.7L22.5 25.9L24.1 24.1L25.7 22.4L27.4 20.8L29.2 19.2L31.1 17.8L33.0 16.4L35.0 15.2L37.1 14.0L39.2 12.9L41.4 11.9L43.7 11.1L45.9 10.3L48.2 9.7L50.6 9.1L52.9 8.7L55.3 8.4L57.7 8.2L60.1 8.1L62.5 8.2L64.9 8.3L67.3 8.6L69.7 8.9L72.0 9.4L74.4 10.0L76.7 10.7L78.9 11.6L81.2 12.5L83.3 13.5L85.5 14.7L87.5 15.9L89.5 17.2L91.5 18.6L93.4 20.1L95.2 21.7L96.9 23.4L98.5 25.2L100.1 27.0L101.6 28.9L102.9 30.9L104.2 32.9L105.4 35.0L106.5 37.1L107.5 39.3L108.4 41.5L109.2 43.8L109.9 46.1L110.4 48.4L110.9 50.8L111.3 53.2L111.5 55.5L111.7 57.9L111.7 60.3L111.6 62.7L111.5 65.1L111.2 67.5L110.8 69.9L110.3 72.2L109.7 74.5L109.0 76.8L108.2 79.1L107.3 81.3L106.3 83.5L105.2 85.6L104.0 87.7L102.7 89.8L101.4 91.8L99.9 93.7L98.4 95.6L96.8 97.4L95.0 99.1L93.3 100.8L91.4 102.4L89.5 103.9L87.5 105.3L85.4 106.7L83.3 108.0L81.1 109.1L78.9 110.2L76.6 111.2L74.2 112.0L71.8 112.7L69.4 113.2L69.4 113.2L71.6 111.6L73.7 110.1L75.8 108.6L77.7 107.0L79.6 105.5L81.3 103.8L83.0 102.2L84.6 100.5L86.1 98.8L87.5 97.0L88.8 95.3L90.0 93.5L91.1 91.7L92.2 89.8L93.1 88.0L94.0 86.1L94.8 84.2L95.5 82.4L96.1 80.5L96.6 78.6L97.1 76.7L97.5 74.8L97.8 73.0L98.0 71.1L98.1 69.2L98.2 67.4L98.2 65.6L98.1 63.8L98.0 62.0L97.8 60.2L97.5 58.5L97.1 56.8L96.7 55.1L96.2 53.4L95.7 51.8L95.1 50.2L94.4 48.7L93.7 47.1L93.0 45.7L92.1 44.2L91.2 42.8L90.3 41.4L89.3 40.1L88.3 38.8L87.2 37.6L86.1 36.4L84.9 35.3L83.7 34.2L82.4 33.2L81.1 32.2L79.8 31.3L78.4 30.4L77.0 29.6L75.6 28.9L74.2 28.2L72.7 27.6L71.2 27.0L69.6 26.5L68.1 26.1L66.5 25.7L64.9 25.4L63.3 25.2L61.7 25.0L60.1 24.9L58.4 24.9L56.8 24.9L55.2 25.0L53.5 25.2L51.9 25.4L50.3 25.7L48.7 26.1L47.1 26.6L45.5 27.1L43.9 27.7L42.4 28.4L40.9 29.1L39.4 29.9L37.9 30.8L36.5 31.7L35.1 32.7L33.7 33.8L32.4 34.9L31.2 36.1L29.9 37.3L28.8 38.6L27.6 40.0L26.6 41.4L25.6 42.9L24.6 44.4L23.7 46.0L22.9 47.6L22.2 49.3L21.5 51.0L20.9 52.8L20.4 54.6L19.9 56.4L19.5 58.2L19.2 60.1L19.0 62.0L18.9 63.9L18.8 65.9L18.9 67.8L19.0 69.8L19.2 71.8L19.4 73.7L19.8 75.7L20.2 77.7L20.8 79.7L21.3 81.7L21.8 83.8Z" fill="url(#__ID__g1)"/><path d="M76.7 94.3L75.8 95.1L74.7 95.7L73.7 96.2L72.5 96.7L71.4 97.2L70.3 97.6L69.1 98.0L68.0 98.3L66.8 98.6L65.6 98.8L64.4 99.0L63.2 99.2L61.9 99.3L60.7 99.4L59.5 99.5L58.3 99.5L57.0 99.5L55.8 99.4L54.6 99.3L53.4 99.2L52.1 99.0L50.9 98.7L49.7 98.5L48.5 98.2L47.3 97.8L46.1 97.5L45.0 97.0L43.8 96.6L42.7 96.1L41.5 95.5L40.4 95.0L39.3 94.4L38.3 93.7L37.2 93.1L36.2 92.4L35.2 91.6L34.2 90.8L33.2 90.0L32.3 89.2L31.4 88.3L30.5 87.5L29.7 86.5L28.8 85.6L28.0 84.6L27.3 83.6L26.6 82.6L25.9 81.5L25.2 80.5L24.6 79.4L24.0 78.3L23.4 77.2L22.9 76.0L22.4 74.8L22.0 73.7L21.6 72.5L21.2 71.3L20.9 70.1L20.6 68.8L20.3 67.6L20.1 66.4L19.9 65.1L19.8 63.9L19.7 62.6L19.7 61.4L19.7 60.1L19.7 58.9L19.7 57.6L19.9 56.4L20.0 55.1L20.2 53.9L20.4 52.7L20.7 51.4L21.0 50.2L21.3 49.0L21.7 47.8L22.1 46.6L22.6 45.5L23.1 44.3L23.6 43.2L24.2 42.1L24.8 41.0L25.4 39.9L26.1 38.9L26.8 37.9L27.5 36.9L28.3 35.9L29.0 34.9L29.9 34.0L30.7 33.1L31.6 32.2L32.5 31.4L33.4 30.6L34.4 29.8L35.4 29.1L36.4 28.3L37.4 27.7L38.4 27.0L39.5 26.4L40.6 25.8L41.7 25.3L42.8 24.8L43.9 24.3L45.1 23.9L46.2 23.6L47.4 23.2L48.6 22.9L49.8 22.7L50.9 22.5L52.1 22.3L53.4 22.4L53.4 22.4L52.3 22.9L51.1 23.2L50.0 23.6L48.9 24.1L47.8 24.5L46.8 25.0L45.7 25.5L44.7 26.0L43.7 26.5L42.7 27.1L41.7 27.7L40.7 28.4L39.8 29.0L38.8 29.7L37.9 30.4L37.1 31.2L36.2 31.9L35.4 32.7L34.6 33.5L33.8 34.4L33.0 35.2L32.3 36.1L31.6 37.0L30.9 37.9L30.3 38.8L29.7 39.8L29.1 40.8L28.5 41.7L28.0 42.7L27.5 43.8L27.0 44.8L26.6 45.8L26.2 46.9L25.8 48.0L25.5 49.0L25.2 50.1L24.9 51.2L24.7 52.3L24.5 53.4L24.3 54.5L24.2 55.6L24.1 56.8L24.0 57.9L23.9 59.0L23.9 60.1L24.0 61.2L24.0 62.4L24.1 63.5L24.3 64.6L24.4 65.7L24.6 66.8L24.9 67.9L25.1 69.0L25.4 70.1L25.8 71.1L26.1 72.2L26.5 73.2L26.9 74.3L27.4 75.3L27.9 76.3L28.4 77.3L28.9 78.3L29.5 79.2L30.1 80.2L30.8 81.1L31.4 82.0L32.1 82.9L32.8 83.8L33.6 84.6L34.3 85.4L35.1 86.2L35.9 87.0L36.8 87.7L37.6 88.5L38.5 89.2L39.4 89.8L40.4 90.5L41.3 91.1L42.3 91.7L43.2 92.2L44.2 92.8L45.3 93.3L46.3 93.7L47.3 94.2L48.4 94.6L49.5 95.0L50.5 95.3L51.6 95.6L52.7 95.9L53.9 96.2L55.0 96.4L56.1 96.6L57.2 96.7L58.4 96.8L59.5 96.9L60.7 96.9L61.8 97.0L63.0 96.9L64.1 96.9L65.3 96.8L66.4 96.7L67.6 96.5L68.7 96.3L69.9 96.1L71.0 95.9L72.2 95.6L73.3 95.3L74.4 94.9L75.6 94.6L76.7 94.3Z" fill="url(#__ID__g2)"/></g><g fill="none" stroke="url(#__ID__g3)" stroke-width="7.2" stroke-linecap="round" stroke-linejoin="round"><path d="M35 75V45l12.5 17L60 45v30"/><path d="M65 45l11 30 11-30"/></g></svg>`;
  let logoCount = 0;
  function logoSVG(animated) {
    let svg = LOGO_TPL.replace(/__ID__/g, "lg" + (++logoCount) + "_");
    if (!animated) svg = svg.replace(' class="logo-swirl"', "");
    return svg;
  }
  document.querySelectorAll(".logo-slot").forEach(el => { el.innerHTML = logoSVG(!!el.dataset.anim); });


  /* ================= Hata görünürlüğü ================= */
  addEventListener("error", e => {
    if (!e.message || /ResizeObserver/.test(e.message)) return;
    try { showToast("⚠ " + e.message); } catch (_) {}
  });
  addEventListener("unhandledrejection", e => {
    try { showToast("⚠ " + ((e.reason && e.reason.message) || e.reason || "Hata")); } catch (_) {}
  });

  /* ================= Dil / Yerelleştirme ================= */
  const LANGUAGES = [
    { code: "tr", name: "Türkçe",  flag: "🇹🇷" },
    { code: "en", name: "English", flag: "🇬🇧" },
    { code: "de", name: "Deutsch", flag: "🇩🇪" },
    { code: "es", name: "Español", flag: "🇪🇸" },
  ];

  const I18N = {
    tr: {
      title: "Hesap Oluştur", subtitle: "Müziğe başlamak için giriş yap",
      google: "Google ile Hızlı Giriş Yap", or: "veya kayıt ol",
      firstName: "İsim", lastName: "Soyisim", email: "E-posta (Gmail)", password: "Şifre",
      errFirst: "İsim boş olamaz", errLast: "Soyisim boş olamaz",
      errEmail: "Sadece @gmail.com adresleri kabul edilir",
      errPass: "Şifre en az 6 karakter olmalı",
      register: "Kayıt Ol",
      okTitle: "Başarılı", googleMsg: "Google ile giriş yapıldı!",
      registerMsg: "Kayıt başarıyla tamamlandı!", ok: "Tamam",
      welcome: "Hoş geldin", searchPlaceholder: "Şarkı ara...", menuLang: "Dil Değiştir", menuLogout: "Çıkış Yap",
      mainHint: "İçerik sonraki aşamada eklenecek",
      tabMV: "MV", tabVideos: "Videolarım", tabMusic: "Müziklerim", tabLists: "Listelerim",
      tabFavs: "Favorilerim",
      boxDownloadTitle: "Müzik İndir", boxDownloadDesc: "Sevdiğin şarkıları çevrimdışı dinlemek için indir",
      boxVideoTitle: "Video", boxVideoDesc: "Müzik videolarını izle",
      boxListenTitle: "Dinle", boxListenDesc: "Şarkıları hemen dinlemeye başla",
      boxPlaylistTitle: "Çalma Listesi", boxPlaylistDesc: "Kendi çalma listeni oluştur ve yönet",
      actionDownload: "İndir", actionWatch: "İzle", actionListen: "Dinle", actionPlaylist: "Aç",
      downloading: "İndiriliyor...", downloaded: "İndirildi ✓",
      toastVideo: "Video oynatıcı açılıyor...", toastListen: "Dinleme başlatıldı", toastPlaylist: "Çalma listeleri açılıyor...",
      noVideos: "Henüz indirilmiş video yok. MV sekmesinden bir video indir.",
      watchYoutube: "YouTube'da İzle", watchInApp: "Videolarım'da İzle", saveToDevice: "Cihaza Kaydet",
      videoDownloaded: "Video indirildi, Videolarım'a eklendi", noVideoFile: "Bu tarayıcı video dosyası oluşturamıyor",
      boxMusicTitle: "Müzik",
      noMusic: "Henüz indirilmiş müzik yok. MV sekmesinden bir müzik indir.",
      noLists: "Çalma listen boş. MV sekmesinde bir şarkıda + butonuna bas.",
      listenOnly: "🎧 Sadece müzik dinleme",
      sharedOnYoutube: "YouTube'da paylaşılan video",
      downloadMusic: "Müziği indir", downloadVideo: "Videoyu indir",
      musicAdded: "Müziklerim'e eklendi ✓", videoAdded: "Videolarım'a eklendi ✓",
      listAdded: "Çalma listesine eklendi", listRemoved: "Çalma listesinden çıkarıldı",
      watchInMV: "MV'de izle", openPhoneVideos: "Telefonun Videolar uygulamasında aç", openYoutube: "YouTube'da aç",
      savedToDevice: "Video cihaza kaydedildi",
      lyricsPlaceholder: "Şarkı sözleri burada görünür. İstersen kendi sözlerini yazıp kaydedebilirsin.",
      liked: "Favorilere eklendi", unliked: "Favorilerden çıkarıldı",
      repeatOn: "Tekrar açık", repeatOff: "Tekrar kapalı",
      noFavs: "Henüz favori şarkın yok. Oynatıcıda ♡ simgesine bas.",
      formHint: "Tüm alanları doldur · e-posta @gmail.com olmalı · şifre en az 6 karakter",
      fillAll: "Lütfen tüm alanları doğru doldur",
      listening: "Dinleniyor...", voiceUnsupported: "Bu tarayıcı sesli aramayı desteklemiyor",
      voiceError: "Ses algılanamadı, tekrar dene", voiceLang: "tr-TR",
      micDenied: "Mikrofon izni yok. Adres çubuğundaki 🔒 simgesinden izin ver",
      micNotFound: "Mikrofon bulunamadı", voiceNetwork: "Ses servisine bağlanılamadı. Chrome ile dene",
      voiceNoSpeech: "Ses duyulmadı, tekrar dene"
    },
    en: {
      title: "Create Account", subtitle: "Sign in to start listening",
      google: "Quick Sign In with Google", or: "or register",
      firstName: "First name", lastName: "Last name", email: "Email (Gmail)", password: "Password",
      errFirst: "First name is required", errLast: "Last name is required",
      errEmail: "Only @gmail.com addresses are accepted",
      errPass: "Password must be at least 6 characters",
      register: "Sign Up",
      okTitle: "Success", googleMsg: "Signed in with Google!",
      registerMsg: "Registration completed!", ok: "OK",
      welcome: "Welcome", searchPlaceholder: "Search songs...", menuLang: "Change Language", menuLogout: "Log Out",
      mainHint: "Content will be added in the next stage",
      tabMV: "MV", tabVideos: "My Videos", tabMusic: "My Music", tabLists: "My Playlists",
      tabFavs: "Favorites",
      boxDownloadTitle: "Download Music", boxDownloadDesc: "Download your favorite songs to listen offline",
      boxVideoTitle: "Video", boxVideoDesc: "Watch music videos",
      boxListenTitle: "Listen", boxListenDesc: "Start listening right away",
      boxPlaylistTitle: "Playlist", boxPlaylistDesc: "Create and manage your own playlists",
      actionDownload: "Download", actionWatch: "Watch", actionListen: "Listen", actionPlaylist: "Open",
      downloading: "Downloading...", downloaded: "Downloaded ✓",
      toastVideo: "Opening video player...", toastListen: "Listening started", toastPlaylist: "Opening playlists...",
      noVideos: "No downloaded videos yet. Download one from the MV tab.",
      watchYoutube: "Watch on YouTube", watchInApp: "Watch in My Videos", saveToDevice: "Save to Device",
      videoDownloaded: "Video downloaded and added to My Videos", noVideoFile: "This browser can't create video files",
      boxMusicTitle: "Music",
      noMusic: "No downloaded music yet. Download a song from the MV tab.",
      noLists: "Your playlist is empty. Tap + on a song in the MV tab.",
      listenOnly: "🎧 Listening only",
      sharedOnYoutube: "Video shared on YouTube",
      downloadMusic: "Download music", downloadVideo: "Download video",
      musicAdded: "Added to My Music ✓", videoAdded: "Added to My Videos ✓",
      listAdded: "Added to playlist", listRemoved: "Removed from playlist",
      watchInMV: "Watch in MV", openPhoneVideos: "Open in the phone's Videos app", openYoutube: "Open on YouTube",
      savedToDevice: "Video saved to your device",
      lyricsPlaceholder: "Lyrics appear here. You can type and save your own lyrics.",
      liked: "Added to favorites", unliked: "Removed from favorites",
      repeatOn: "Repeat on", repeatOff: "Repeat off",
      noFavs: "No favorite songs yet. Tap ♡ in the player.",
      formHint: "Fill in all fields · email must be @gmail.com · password at least 6 characters",
      fillAll: "Please fill in all fields correctly",
      listening: "Listening...", voiceUnsupported: "Voice search is not supported in this browser",
      voiceError: "Couldn't hear you, try again", voiceLang: "en-US",
      micDenied: "Microphone permission denied. Allow it via the 🔒 icon in the address bar",
      micNotFound: "No microphone found", voiceNetwork: "Could not reach the speech service. Try Chrome",
      voiceNoSpeech: "No speech detected, try again"
    },
    de: {
      title: "Konto erstellen", subtitle: "Melde dich an, um Musik zu hören",
      google: "Schnell mit Google anmelden", or: "oder registrieren",
      firstName: "Vorname", lastName: "Nachname", email: "E-Mail (Gmail)", password: "Passwort",
      errFirst: "Vorname darf nicht leer sein", errLast: "Nachname darf nicht leer sein",
      errEmail: "Nur @gmail.com-Adressen sind erlaubt",
      errPass: "Passwort muss mindestens 6 Zeichen haben",
      register: "Registrieren",
      okTitle: "Erfolg", googleMsg: "Mit Google angemeldet!",
      registerMsg: "Registrierung abgeschlossen!", ok: "OK",
      welcome: "Willkommen", searchPlaceholder: "Songs suchen...", menuLang: "Sprache ändern", menuLogout: "Abmelden",
      mainHint: "Inhalte folgen in der nächsten Phase",
      tabMV: "MV", tabVideos: "Meine Videos", tabMusic: "Meine Musik", tabLists: "Meine Listen",
      tabFavs: "Favoriten",
      boxDownloadTitle: "Musik laden", boxDownloadDesc: "Lade deine Lieblingssongs zum Offline-Hören herunter",
      boxVideoTitle: "Video", boxVideoDesc: "Schau Musikvideos",
      boxListenTitle: "Hören", boxListenDesc: "Sofort mit dem Hören beginnen",
      boxPlaylistTitle: "Playlist", boxPlaylistDesc: "Erstelle und verwalte eigene Wiedergabelisten",
      actionDownload: "Herunterladen", actionWatch: "Ansehen", actionListen: "Hören", actionPlaylist: "Öffnen",
      downloading: "Wird heruntergeladen...", downloaded: "Heruntergeladen ✓",
      toastVideo: "Videoplayer wird geöffnet...", toastListen: "Wiedergabe gestartet", toastPlaylist: "Wiedergabelisten werden geöffnet...",
      noVideos: "Noch keine heruntergeladenen Videos. Lade eines im MV-Tab herunter.",
      watchYoutube: "Auf YouTube ansehen", watchInApp: "In Meine Videos ansehen", saveToDevice: "Auf Gerät speichern",
      videoDownloaded: "Video heruntergeladen und zu Meine Videos hinzugefügt", noVideoFile: "Dieser Browser kann keine Videodateien erstellen",
      boxMusicTitle: "Musik",
      noMusic: "Noch keine heruntergeladene Musik. Lade einen Song im MV-Tab herunter.",
      noLists: "Deine Wiedergabeliste ist leer. Tippe im MV-Tab bei einem Song auf +.",
      listenOnly: "🎧 Nur Musik hören",
      sharedOnYoutube: "Auf YouTube geteiltes Video",
      downloadMusic: "Musik herunterladen", downloadVideo: "Video herunterladen",
      musicAdded: "Zu Meine Musik hinzugefügt ✓", videoAdded: "Zu Meine Videos hinzugefügt ✓",
      listAdded: "Zur Wiedergabeliste hinzugefügt", listRemoved: "Aus der Wiedergabeliste entfernt",
      watchInMV: "In MV ansehen", openPhoneVideos: "In der Video-App des Telefons öffnen", openYoutube: "Auf YouTube öffnen",
      savedToDevice: "Video auf dem Gerät gespeichert",
      lyricsPlaceholder: "Hier erscheinen die Songtexte. Du kannst eigene Texte eingeben und speichern.",
      liked: "Zu Favoriten hinzugefügt", unliked: "Aus Favoriten entfernt",
      repeatOn: "Wiederholen an", repeatOff: "Wiederholen aus",
      noFavs: "Noch keine Lieblingssongs. Tippe im Player auf ♡.",
      formHint: "Alle Felder ausfüllen · E-Mail muss @gmail.com sein · Passwort mindestens 6 Zeichen",
      fillAll: "Bitte alle Felder korrekt ausfüllen",
      listening: "Hört zu...", voiceUnsupported: "Sprachsuche wird von diesem Browser nicht unterstützt",
      voiceError: "Nichts verstanden, versuche es erneut", voiceLang: "de-DE",
      micDenied: "Mikrofonzugriff verweigert. Erlaube ihn über das 🔒 in der Adressleiste",
      micNotFound: "Kein Mikrofon gefunden", voiceNetwork: "Sprachdienst nicht erreichbar. Versuche Chrome",
      voiceNoSpeech: "Keine Sprache erkannt, versuche es erneut"
    },
    es: {
      title: "Crear cuenta", subtitle: "Inicia sesión para escuchar música",
      google: "Inicio rápido con Google", or: "o regístrate",
      firstName: "Nombre", lastName: "Apellido", email: "Correo (Gmail)", password: "Contraseña",
      errFirst: "El nombre no puede estar vacío", errLast: "El apellido no puede estar vacío",
      errEmail: "Solo se aceptan direcciones @gmail.com",
      errPass: "La contraseña debe tener al menos 6 caracteres",
      register: "Registrarse",
      okTitle: "Éxito", googleMsg: "¡Sesión iniciada con Google!",
      registerMsg: "¡Registro completado!", ok: "Aceptar",
      welcome: "Bienvenido", searchPlaceholder: "Buscar canciones...", menuLang: "Cambiar idioma", menuLogout: "Cerrar sesión",
      mainHint: "El contenido llegará en la siguiente fase",
      tabMV: "MV", tabVideos: "Mis videos", tabMusic: "Mi música", tabLists: "Mis listas",
      tabFavs: "Favoritos",
      boxDownloadTitle: "Descargar música", boxDownloadDesc: "Descarga tus canciones favoritas para escucharlas sin conexión",
      boxVideoTitle: "Video", boxVideoDesc: "Mira videos musicales",
      boxListenTitle: "Escuchar", boxListenDesc: "Empieza a escuchar de inmediato",
      boxPlaylistTitle: "Listas", boxPlaylistDesc: "Crea y administra tus propias listas",
      actionDownload: "Descargar", actionWatch: "Ver", actionListen: "Escuchar", actionPlaylist: "Abrir",
      downloading: "Descargando...", downloaded: "Descargado ✓",
      toastVideo: "Abriendo reproductor de video...", toastListen: "Reproducción iniciada", toastPlaylist: "Abriendo listas...",
      noVideos: "Aún no hay videos descargados. Descarga uno en la pestaña MV.",
      watchYoutube: "Ver en YouTube", watchInApp: "Ver en Mis videos", saveToDevice: "Guardar en el dispositivo",
      videoDownloaded: "Video descargado y añadido a Mis videos", noVideoFile: "Este navegador no puede crear archivos de video",
      boxMusicTitle: "Música",
      noMusic: "Aún no hay música descargada. Descarga una canción en la pestaña MV.",
      noLists: "Tu lista está vacía. Toca + en una canción de la pestaña MV.",
      listenOnly: "🎧 Solo escuchar música",
      sharedOnYoutube: "Video compartido en YouTube",
      downloadMusic: "Descargar música", downloadVideo: "Descargar video",
      musicAdded: "Añadido a Mi música ✓", videoAdded: "Añadido a Mis videos ✓",
      listAdded: "Añadida a la lista", listRemoved: "Quitada de la lista",
      watchInMV: "Ver en MV", openPhoneVideos: "Abrir en la app de Videos del teléfono", openYoutube: "Abrir en YouTube",
      savedToDevice: "Video guardado en el dispositivo",
      lyricsPlaceholder: "Aquí aparece la letra. Puedes escribir y guardar tu propia letra.",
      liked: "Añadida a favoritos", unliked: "Quitada de favoritos",
      repeatOn: "Repetir activado", repeatOff: "Repetir desactivado",
      noFavs: "Aún no hay canciones favoritas. Toca ♡ en el reproductor.",
      formHint: "Rellena todos los campos · el correo debe ser @gmail.com · contraseña de al menos 6 caracteres",
      fillAll: "Rellena todos los campos correctamente",
      listening: "Escuchando...", voiceUnsupported: "Este navegador no admite la búsqueda por voz",
      voiceError: "No se oyó nada, inténtalo de nuevo", voiceLang: "es-ES",
      micDenied: "Permiso de micrófono denegado. Permítelo desde el icono 🔒 de la barra de direcciones",
      micNotFound: "No se encontró micrófono", voiceNetwork: "No se pudo conectar al servicio de voz. Prueba Chrome",
      voiceNoSpeech: "No se detectó voz, inténtalo de nuevo"
    }
  };


  /* ---- Üç nokta menüsü, silme ve geçmiş metinleri ---- */
  Object.assign(I18N.tr, {
    menuHistory: "Geçmiş", menuSleep: "Uyku Zamanlayıcısı", menuAds: "Reklamları Kaldır", menuShare: "Paylaş",
    menuBlocked: "Engellenenler", menuRate: "Oy Ver", menuFeedback: "Geri Bildirim", menuEmail: "E-posta Gönder", menuAbout: "Hakkında",
    cancel: "İptal", del: "Sil", deleteTitle: "Silinsin mi?", deleteMsg: "“{n}” silinecek.", deletedToast: "Silindi, geçmişe eklendi",
    historyTitle: "Geçmiş", clearHistory: "Tüm geçmişi sil", noHistory: "Geçmiş boş. Sildiğin şarkı ve videolar burada görünür.", historyCleared: "Geçmiş silindi",
    kMusic: "Müzik", kVideo: "Video", kList: "Çalma listesi", kFav: "Favori",
    sleepTitle: "Uyku zamanlayıcısı", sleepOff: "Kapat", sleepMin: "{n} dakika", sleepSet: "Müzik {n} dk sonra duracak",
    sleepOffToast: "Uyku zamanlayıcısı kapatıldı", sleepDone: "Uyku zamanlayıcısı: müzik durduruldu",
    adsBody: "Bu uygulamada şu an reklam yok. Reklamsız modu yine de açabilirsin.", adsRemove: "Reklamları kaldır",
    adsDone: "Reklamlar kaldırıldı ✓", adsAlready: "Reklamlar zaten kaldırılmış ✓", copied: "Bağlantı kopyalandı",
    blockedTitle: "Engellenenler", blockArtist: "Çalan sanatçıyı engelle", unblock: "Engeli kaldır",
    noBlocked: "Engellenen sanatçı yok.", blockedToast: "{n} engellendi", unblockedToast: "Engel kaldırıldı",
    rateTitle: "Uygulamaya oy ver", rateSend: "Gönder", rateThanks: "Teşekkürler! Oyun kaydedildi",
    feedbackTitle: "Geri bildirim", feedbackPlaceholder: "Düşüncelerini yaz...", feedbackSend: "Gönder",
    feedbackThanks: "Geri bildirimin kaydedildi, teşekkürler",
    aboutTitle: "Hakkında", aboutBody: "MV Müzik · Sürüm 1.0 (prototip)\nMüzik, video, dinleme ve çalma listelerini tek yerde toplar.",
    emailSubject: "MV Müzik hakkında"
  });
  Object.assign(I18N.en, {
    menuHistory: "History", menuSleep: "Sleep Timer", menuAds: "Remove Ads", menuShare: "Share",
    menuBlocked: "Blocked", menuRate: "Rate", menuFeedback: "Feedback", menuEmail: "Send Email", menuAbout: "About",
    cancel: "Cancel", del: "Delete", deleteTitle: "Delete?", deleteMsg: "“{n}” will be deleted.", deletedToast: "Deleted and added to history",
    historyTitle: "History", clearHistory: "Delete all history", noHistory: "History is empty. Songs and videos you delete appear here.", historyCleared: "History cleared",
    kMusic: "Music", kVideo: "Video", kList: "Playlist", kFav: "Favorite",
    sleepTitle: "Sleep timer", sleepOff: "Turn off", sleepMin: "{n} minutes", sleepSet: "Music will stop in {n} min",
    sleepOffToast: "Sleep timer turned off", sleepDone: "Sleep timer: music stopped",
    adsBody: "There are no ads in this app right now. You can still turn on ad-free mode.", adsRemove: "Remove ads",
    adsDone: "Ads removed ✓", adsAlready: "Ads already removed ✓", copied: "Link copied",
    blockedTitle: "Blocked", blockArtist: "Block current artist", unblock: "Unblock",
    noBlocked: "No blocked artists.", blockedToast: "{n} blocked", unblockedToast: "Unblocked",
    rateTitle: "Rate the app", rateSend: "Send", rateThanks: "Thanks! Your rating was saved",
    feedbackTitle: "Feedback", feedbackPlaceholder: "Write your thoughts...", feedbackSend: "Send",
    feedbackThanks: "Feedback saved, thank you",
    aboutTitle: "About", aboutBody: "MV Music · Version 1.0 (prototype)\nMusic, videos, listening and playlists in one place.",
    emailSubject: "About MV Music"
  });
  Object.assign(I18N.de, {
    menuHistory: "Verlauf", menuSleep: "Schlaftimer", menuAds: "Werbung entfernen", menuShare: "Teilen",
    menuBlocked: "Blockiert", menuRate: "Bewerten", menuFeedback: "Feedback", menuEmail: "E-Mail senden", menuAbout: "Info",
    cancel: "Abbrechen", del: "Löschen", deleteTitle: "Löschen?", deleteMsg: "„{n}“ wird gelöscht.", deletedToast: "Gelöscht und zum Verlauf hinzugefügt",
    historyTitle: "Verlauf", clearHistory: "Gesamten Verlauf löschen", noHistory: "Der Verlauf ist leer. Gelöschte Songs und Videos erscheinen hier.", historyCleared: "Verlauf gelöscht",
    kMusic: "Musik", kVideo: "Video", kList: "Wiedergabeliste", kFav: "Favorit",
    sleepTitle: "Schlaftimer", sleepOff: "Ausschalten", sleepMin: "{n} Minuten", sleepSet: "Musik stoppt in {n} Min.",
    sleepOffToast: "Schlaftimer ausgeschaltet", sleepDone: "Schlaftimer: Musik gestoppt",
    adsBody: "In dieser App gibt es derzeit keine Werbung. Du kannst den werbefreien Modus trotzdem aktivieren.", adsRemove: "Werbung entfernen",
    adsDone: "Werbung entfernt ✓", adsAlready: "Werbung bereits entfernt ✓", copied: "Link kopiert",
    blockedTitle: "Blockiert", blockArtist: "Aktuellen Künstler blockieren", unblock: "Entsperren",
    noBlocked: "Keine blockierten Künstler.", blockedToast: "{n} blockiert", unblockedToast: "Entsperrt",
    rateTitle: "App bewerten", rateSend: "Senden", rateThanks: "Danke! Deine Bewertung wurde gespeichert",
    feedbackTitle: "Feedback", feedbackPlaceholder: "Schreibe deine Gedanken...", feedbackSend: "Senden",
    feedbackThanks: "Feedback gespeichert, danke",
    aboutTitle: "Info", aboutBody: "MV Musik · Version 1.0 (Prototyp)\nMusik, Videos, Hören und Wiedergabelisten an einem Ort.",
    emailSubject: "Zu MV Musik"
  });
  Object.assign(I18N.es, {
    menuHistory: "Historial", menuSleep: "Temporizador de sueño", menuAds: "Quitar anuncios", menuShare: "Compartir",
    menuBlocked: "Bloqueados", menuRate: "Valorar", menuFeedback: "Comentarios", menuEmail: "Enviar correo", menuAbout: "Acerca de",
    cancel: "Cancelar", del: "Eliminar", deleteTitle: "¿Eliminar?", deleteMsg: "Se eliminará “{n}”.", deletedToast: "Eliminado y añadido al historial",
    historyTitle: "Historial", clearHistory: "Borrar todo el historial", noHistory: "El historial está vacío. Aquí aparecen las canciones y videos que eliminas.", historyCleared: "Historial borrado",
    kMusic: "Música", kVideo: "Video", kList: "Lista", kFav: "Favorito",
    sleepTitle: "Temporizador de sueño", sleepOff: "Desactivar", sleepMin: "{n} minutos", sleepSet: "La música se detendrá en {n} min",
    sleepOffToast: "Temporizador desactivado", sleepDone: "Temporizador: música detenida",
    adsBody: "Ahora mismo esta app no tiene anuncios. Aun así puedes activar el modo sin anuncios.", adsRemove: "Quitar anuncios",
    adsDone: "Anuncios quitados ✓", adsAlready: "Anuncios ya quitados ✓", copied: "Enlace copiado",
    blockedTitle: "Bloqueados", blockArtist: "Bloquear al artista actual", unblock: "Desbloquear",
    noBlocked: "No hay artistas bloqueados.", blockedToast: "{n} bloqueado", unblockedToast: "Desbloqueado",
    rateTitle: "Valorar la app", rateSend: "Enviar", rateThanks: "¡Gracias! Tu valoración se guardó",
    feedbackTitle: "Comentarios", feedbackPlaceholder: "Escribe tus ideas...", feedbackSend: "Enviar",
    feedbackThanks: "Comentarios guardados, gracias",
    aboutTitle: "Acerca de", aboutBody: "MV Música · Versión 1.0 (prototipo)\nMúsica, videos, escucha y listas en un solo lugar.",
    emailSubject: "Sobre MV Música"
  });


  /* ---- Toplu silme ve şarkı değiştirme metinleri ---- */
  Object.assign(I18N.tr, {
    deleteAll: "Tümünü sil", selectAll: "Hepsini işaretle", deleteAllBtn: "Hepsini sil",
    deleteSelected: "Seçilenleri sil ({n})", selectedCount: "{n} seçili", nothingToDelete: "Silinecek öğe yok",
    deletedMany: "{n} öğe silindi, geçmişe eklendi", swipeHint: "‹  Şarkıyı değiştirmek için kaydır  ›"
  });
  Object.assign(I18N.en, {
    deleteAll: "Delete all", selectAll: "Select all", deleteAllBtn: "Delete all",
    deleteSelected: "Delete selected ({n})", selectedCount: "{n} selected", nothingToDelete: "Nothing to delete",
    deletedMany: "{n} items deleted and added to history", swipeHint: "‹  Swipe to change song  ›"
  });
  Object.assign(I18N.de, {
    deleteAll: "Alle löschen", selectAll: "Alle auswählen", deleteAllBtn: "Alle löschen",
    deleteSelected: "Ausgewählte löschen ({n})", selectedCount: "{n} ausgewählt", nothingToDelete: "Nichts zu löschen",
    deletedMany: "{n} Elemente gelöscht und zum Verlauf hinzugefügt", swipeHint: "‹  Wischen, um den Song zu wechseln  ›"
  });
  Object.assign(I18N.es, {
    deleteAll: "Eliminar todo", selectAll: "Seleccionar todo", deleteAllBtn: "Eliminar todo",
    deleteSelected: "Eliminar seleccionados ({n})", selectedCount: "{n} seleccionados", nothingToDelete: "Nada que eliminar",
    deletedMany: "{n} elementos eliminados y añadidos al historial", swipeHint: "‹  Desliza para cambiar de canción  ›"
  });


  /* ---- Oy verme ve müzik çalma metinleri ---- */
  Object.assign(I18N.tr, {
    ratePrompt: "Kaç yıldız vereceksin? En fazla 5 yıldız seçebilirsin.", rateValue: "{n} / 5 yıldız",
    rateNone: "Yıldızlara dokunarak seç", rateChoose: "Önce kaç yıldız vereceğini seç", rateThanks: "Teşekkürler! {n} yıldız verdin",
    playingNow: "Çalıyor: {n}", playError: "Müzik çalınamadı, tekrar dene", audioError: "Ses dosyası yüklenemedi"
  });
  Object.assign(I18N.en, {
    ratePrompt: "How many stars will you give? Choose up to 5.", rateValue: "{n} / 5 stars",
    rateNone: "Tap the stars to choose", rateChoose: "Choose a star rating first", rateThanks: "Thanks! You gave {n} stars",
    playingNow: "Playing: {n}", playError: "Couldn't play the music, try again", audioError: "The audio file couldn't be loaded"
  });
  Object.assign(I18N.de, {
    ratePrompt: "Wie viele Sterne vergibst du? Maximal 5.", rateValue: "{n} / 5 Sterne",
    rateNone: "Tippe auf die Sterne", rateChoose: "Wähle zuerst eine Sternebewertung", rateThanks: "Danke! Du hast {n} Sterne vergeben",
    playingNow: "Spielt: {n}", playError: "Musik konnte nicht abgespielt werden, versuche es erneut", audioError: "Die Audiodatei konnte nicht geladen werden"
  });
  Object.assign(I18N.es, {
    ratePrompt: "¿Cuántas estrellas das? Elige hasta 5.", rateValue: "{n} / 5 estrellas",
    rateNone: "Toca las estrellas para elegir", rateChoose: "Primero elige las estrellas", rateThanks: "¡Gracias! Diste {n} estrellas",
    playingNow: "Reproduciendo: {n}", playError: "No se pudo reproducir la música, inténtalo de nuevo", audioError: "No se pudo cargar el archivo de audio"
  });


  /* ---- Haftalık reklamsız abonelik metinleri ---- */
  Object.assign(I18N.tr, {
    adsPitch: "Reklamsız dinle.\nHaftalık ücret: {price}\nHer hafta otomatik yenilenir, istediğin zaman iptal edebilirsin.",
    adsBuy: "Satın al · {price}/hafta", adsPayTitle: "Ödeme onayı",
    adsPayBody: "Hesabından {price} çekilecek ve her hafta yenilenecek.\n(Deneme sürümü: gerçek ödeme alınmaz.)",
    adsPayConfirm: "Onayla ve öde", adsActiveBody: "Reklamsız mod aktif ✓\nBitiş: {date}\n{renew}",
    adsRenewOn: "Her hafta {price} ile yenilenir", adsRenewOff: "Yenilenmeyecek",
    adsCancelSub: "Aboneliği iptal et", adsCancelled: "Abonelik iptal edildi. {date} tarihine kadar reklamsız",
    adsResume: "Yenilemeyi aç", adsResumed: "Haftalık yenileme açıldı",
    adsStarted: "Reklamlar kaldırıldı ✓ ({price}/hafta)", adsRenewed: "Haftalık yenileme: {price}",
    adTag: "Reklam", adText: "Örnek reklam alanı · Yeni albümleri keşfet", adRemove: "Kaldır"
  });
  Object.assign(I18N.en, {
    adsPitch: "Listen ad-free.\nWeekly price: {price}\nRenews automatically every week. Cancel anytime.",
    adsBuy: "Subscribe · {price}/week", adsPayTitle: "Confirm payment",
    adsPayBody: "{price} will be charged to your account and renews every week.\n(Demo version: no real payment is taken.)",
    adsPayConfirm: "Confirm and pay", adsActiveBody: "Ad-free mode is active ✓\nEnds: {date}\n{renew}",
    adsRenewOn: "Renews every week at {price}", adsRenewOff: "Will not renew",
    adsCancelSub: "Cancel subscription", adsCancelled: "Subscription cancelled. Ad-free until {date}",
    adsResume: "Turn renewal on", adsResumed: "Weekly renewal turned on",
    adsStarted: "Ads removed ✓ ({price}/week)", adsRenewed: "Weekly renewal: {price}",
    adTag: "Ad", adText: "Sample ad space · Discover new albums", adRemove: "Remove"
  });
  Object.assign(I18N.de, {
    adsPitch: "Werbefrei hören.\nWochenpreis: {price}\nVerlängert sich jede Woche automatisch. Jederzeit kündbar.",
    adsBuy: "Abonnieren · {price}/Woche", adsPayTitle: "Zahlung bestätigen",
    adsPayBody: "{price} werden abgebucht und jede Woche erneuert.\n(Demoversion: keine echte Zahlung.)",
    adsPayConfirm: "Bestätigen und zahlen", adsActiveBody: "Werbefreier Modus aktiv ✓\nEnde: {date}\n{renew}",
    adsRenewOn: "Verlängert sich jede Woche für {price}", adsRenewOff: "Wird nicht verlängert",
    adsCancelSub: "Abo kündigen", adsCancelled: "Abo gekündigt. Werbefrei bis {date}",
    adsResume: "Verlängerung einschalten", adsResumed: "Wöchentliche Verlängerung eingeschaltet",
    adsStarted: "Werbung entfernt ✓ ({price}/Woche)", adsRenewed: "Wöchentliche Verlängerung: {price}",
    adTag: "Anzeige", adText: "Beispiel-Werbefläche · Neue Alben entdecken", adRemove: "Entfernen"
  });
  Object.assign(I18N.es, {
    adsPitch: "Escucha sin anuncios.\nPrecio semanal: {price}\nSe renueva automáticamente cada semana. Cancela cuando quieras.",
    adsBuy: "Suscribirse · {price}/semana", adsPayTitle: "Confirmar pago",
    adsPayBody: "Se cobrarán {price} y se renovará cada semana.\n(Versión de prueba: no se cobra nada real.)",
    adsPayConfirm: "Confirmar y pagar", adsActiveBody: "Modo sin anuncios activo ✓\nTermina: {date}\n{renew}",
    adsRenewOn: "Se renueva cada semana por {price}", adsRenewOff: "No se renovará",
    adsCancelSub: "Cancelar suscripción", adsCancelled: "Suscripción cancelada. Sin anuncios hasta {date}",
    adsResume: "Activar renovación", adsResumed: "Renovación semanal activada",
    adsStarted: "Anuncios quitados ✓ ({price}/semana)", adsRenewed: "Renovación semanal: {price}",
    adTag: "Anuncio", adText: "Espacio de anuncio de ejemplo · Descubre nuevos álbumes", adRemove: "Quitar"
  });


  /* ---- Mikrofon ve arama metinleri ---- */
  Object.assign(I18N.tr, {
    micDialogTitle: "Mikrofon çalışmıyor", micRetry: "Tekrar dene",
    micHelpDenied: "Tarayıcı mikrofon iznini engellemiş.\n\n1. Adres çubuğunun solundaki 🔒 (veya ⓘ) simgesine tıkla.\n2. Mikrofon'u “İzin ver” yap.\n3. Sayfayı yenile (Ctrl+F5) ve tekrar dene.\n\nOlmazsa Windows Ayarlar → Gizlilik ve güvenlik → Mikrofon bölümünde tarayıcının erişiminin açık olduğunu kontrol et.",
    micHelpNotFound: "Mikrofon bulunamadı.\nBilgisayarına bir mikrofon takılı olduğundan ve Windows Ayarlar → Sistem → Ses → Giriş bölümünde seçili olduğundan emin ol.",
    micHelpBusy: "Mikrofon şu an başka bir uygulama tarafından kullanılıyor olabilir.\nGoogle Meet, Teams veya Zoom gibi uygulamaları kapatıp tekrar dene.",
    micHelpNetwork: "Ses tanıma servisine bağlanılamadı.\nİnternet bağlantını kontrol et. Edge'de bu hata sık görülür: aynı sayfayı Google Chrome'da açıp tekrar dene.",
    micHelpUnsupported: "Bu tarayıcı sesli aramayı desteklemiyor.\nGoogle Chrome veya Microsoft Edge kullan.",
    micHelpFrame: "Sayfa bir önizleme penceresinin içinde açık, bu yüzden mikrofon engelleniyor.\nSayfayı doğrudan Chrome veya Edge'de 127.0.0.1:5500 adresinden aç.",
    listeningPh: "Dinleniyor... konuş", noResults: "Sonuç bulunamadı", searchFor: "“{n}” için sonuçlar"
  });
  Object.assign(I18N.en, {
    micDialogTitle: "Microphone isn't working", micRetry: "Try again",
    micHelpDenied: "The browser has blocked microphone access.\n\n1. Click the 🔒 (or ⓘ) icon at the left of the address bar.\n2. Set Microphone to “Allow”.\n3. Reload the page (Ctrl+F5) and try again.\n\nIf it still fails, check Windows Settings → Privacy & security → Microphone and make sure your browser has access.",
    micHelpNotFound: "No microphone found.\nMake sure a microphone is connected and selected in Windows Settings → System → Sound → Input.",
    micHelpBusy: "The microphone may be in use by another app.\nClose apps like Google Meet, Teams or Zoom and try again.",
    micHelpNetwork: "Couldn't reach the speech recognition service.\nCheck your internet connection. This error is common in Edge: open the same page in Google Chrome and try again.",
    micHelpUnsupported: "This browser doesn't support voice search.\nUse Google Chrome or Microsoft Edge.",
    micHelpFrame: "The page is open inside a preview window, which blocks the microphone.\nOpen the page directly in Chrome or Edge at 127.0.0.1:5500.",
    listeningPh: "Listening... speak now", noResults: "No results found", searchFor: "Results for “{n}”"
  });
  Object.assign(I18N.de, {
    micDialogTitle: "Mikrofon funktioniert nicht", micRetry: "Erneut versuchen",
    micHelpDenied: "Der Browser blockiert den Mikrofonzugriff.\n\n1. Klicke links in der Adressleiste auf das 🔒 (oder ⓘ).\n2. Stelle Mikrofon auf „Zulassen“.\n3. Lade die Seite neu (Strg+F5) und versuche es erneut.\n\nFalls es nicht klappt, prüfe in den Windows-Einstellungen unter Datenschutz und Sicherheit → Mikrofon, ob dein Browser Zugriff hat.",
    micHelpNotFound: "Kein Mikrofon gefunden.\nStelle sicher, dass ein Mikrofon angeschlossen und in den Windows-Einstellungen unter System → Sound → Eingabe ausgewählt ist.",
    micHelpBusy: "Das Mikrofon wird vielleicht von einer anderen App verwendet.\nSchließe Apps wie Google Meet, Teams oder Zoom und versuche es erneut.",
    micHelpNetwork: "Der Spracherkennungsdienst ist nicht erreichbar.\nPrüfe deine Internetverbindung. Dieser Fehler tritt oft in Edge auf: Öffne die Seite in Google Chrome und versuche es erneut.",
    micHelpUnsupported: "Dieser Browser unterstützt die Sprachsuche nicht.\nVerwende Google Chrome oder Microsoft Edge.",
    micHelpFrame: "Die Seite ist in einem Vorschaufenster geöffnet, das das Mikrofon blockiert.\nÖffne die Seite direkt in Chrome oder Edge unter 127.0.0.1:5500.",
    listeningPh: "Hört zu... sprich jetzt", noResults: "Keine Ergebnisse", searchFor: "Ergebnisse für „{n}“"
  });
  Object.assign(I18N.es, {
    micDialogTitle: "El micrófono no funciona", micRetry: "Reintentar",
    micHelpDenied: "El navegador bloqueó el acceso al micrófono.\n\n1. Haz clic en el icono 🔒 (o ⓘ) a la izquierda de la barra de direcciones.\n2. Pon Micrófono en “Permitir”.\n3. Recarga la página (Ctrl+F5) e inténtalo de nuevo.\n\nSi sigue sin funcionar, revisa en Configuración de Windows → Privacidad y seguridad → Micrófono que tu navegador tenga acceso.",
    micHelpNotFound: "No se encontró ningún micrófono.\nAsegúrate de que haya un micrófono conectado y seleccionado en Configuración de Windows → Sistema → Sonido → Entrada.",
    micHelpBusy: "Puede que otra aplicación esté usando el micrófono.\nCierra aplicaciones como Google Meet, Teams o Zoom e inténtalo de nuevo.",
    micHelpNetwork: "No se pudo conectar con el servicio de reconocimiento de voz.\nRevisa tu conexión a internet. Este error es común en Edge: abre la misma página en Google Chrome e inténtalo de nuevo.",
    micHelpUnsupported: "Este navegador no admite la búsqueda por voz.\nUsa Google Chrome o Microsoft Edge.",
    micHelpFrame: "La página está abierta dentro de una ventana de vista previa, que bloquea el micrófono.\nAbre la página directamente en Chrome o Edge en 127.0.0.1:5500.",
    listeningPh: "Escuchando... habla ahora", noResults: "Sin resultados", searchFor: "Resultados para “{n}”"
  });


  /* ---- Popüler, listeler, üyelik, arama bölümleri ---- */
  Object.assign(I18N.tr, {
    tabPopular: "Popüler", tabPlaylists: "Hazır Listeler", tabTop: "En Çok Dinlediklerim",
    popularNote: "Örnek popülerlik sıralaması (demo verisi)", topNote: "Bu cihazda en çok dinlediğin şarkılar",
    noTop: "Henüz yeterli dinleme yok. Birkaç şarkı dinle, en çok dinlediklerin burada görünür.",
    playsCount: "{n} kez", songCount: "{n} şarkı", playAll: "Tümünü çal",
    plWorld: "Dünya Hitleri", plTurkish: "Türkçe Pop", plRock: "Rock Klasikleri", plNostalgia: "Nostalji", plChill: "Sakin Anlar", plNight: "Gece Yolculuğu",
    searchArtists: "Sanatçılar", searchSongs: "Şarkılar", menuMembership: "Üyelik",
    memTitle: "Üyelik", memFreeNote: "Şu an ücretsiz plandasın: reklamlı dinleme.\nPremium ile reklamsız dinle.",
    memRegion: "Ülke / para birimi", memPerMonth: "{price} / ay", memStart: "Başla", memSwitch: "Bu plana geç", memCurrent: "Mevcut plan",
    memActiveTitle: "Premium aktif", memEnds: "Bitiş: {date}", memRenews: "Her ay {price} ile yenilenir", memNoRenew: "Yenilenmeyecek",
    memCancel: "Üyeliği iptal et", memResume: "Yenilemeyi aç", memCancelled: "Üyelik iptal edildi. {date} tarihine kadar Premium", memResumed: "Aylık yenileme açıldı",
    memRenewed: "Üyelik yenilendi: {price}", memStarted: "{plan} üyeliğin başladı ✓",
    memStudentTitle: "Öğrenci doğrulaması", memStudentBody: "Öğrenci üyeliği için öğrenci olduğunu doğrulaman gerekir.\n(Deneme sürümü: gerçek doğrulama yapılmaz.)", memVerified: "Doğruladım",
    memPayTitle: "Ödeme onayı", memPayBody: "{plan} üyeliği için {price} çekilecek ve her ay yenilenecek.\n(Deneme sürümü: gerçek ödeme alınmaz.)", memPayConfirm: "Onayla ve öde",
    memIndividual: "Bireysel", memStudent: "Öğrenci", memFamily: "Aile", memCouple: "Evli Çiftler",
    memIndividualDesc: "1 hesap\nReklamsız dinleme, müzik ve video indirme",
    memStudentDesc: "1 hesap · yarı fiyatına\nÖğrenci doğrulaması gerekir",
    memFamilyDesc: "6 hesaba kadar\nAynı adreste yaşayan aile üyeleri için",
    memCoupleDesc: "2 hesap\nAynı adreste yaşayan evli çiftler için",
    memAdsOnly: "Sadece reklamsız istiyorum (haftalık)", memDemoNote: "Fiyatlar örnektir, ödeme deneme amaçlıdır.",
    adText: "Reklam alanı · Premium ile reklamsız dinle", adRemove: "Üyelik"
  });
  Object.assign(I18N.en, {
    tabPopular: "Popular", tabPlaylists: "Playlists", tabTop: "My Top Played",
    popularNote: "Sample popularity ranking (demo data)", topNote: "The songs you play the most on this device",
    noTop: "Not enough plays yet. Listen to a few songs and your most played will appear here.",
    playsCount: "{n} plays", songCount: "{n} songs", playAll: "Play all",
    plWorld: "World Hits", plTurkish: "Turkish Pop", plRock: "Rock Classics", plNostalgia: "Nostalgia", plChill: "Chill Moments", plNight: "Night Drive",
    searchArtists: "Artists", searchSongs: "Songs", menuMembership: "Membership",
    memTitle: "Membership", memFreeNote: "You're on the free plan: listening with ads.\nGo Premium to listen ad-free.",
    memRegion: "Country / currency", memPerMonth: "{price} / month", memStart: "Get started", memSwitch: "Switch to this plan", memCurrent: "Current plan",
    memActiveTitle: "Premium active", memEnds: "Ends: {date}", memRenews: "Renews monthly at {price}", memNoRenew: "Will not renew",
    memCancel: "Cancel membership", memResume: "Turn renewal on", memCancelled: "Membership cancelled. Premium until {date}", memResumed: "Monthly renewal turned on",
    memRenewed: "Membership renewed: {price}", memStarted: "Your {plan} membership has started ✓",
    memStudentTitle: "Student verification", memStudentBody: "To get the student plan you must verify you are a student.\n(Demo version: no real verification.)", memVerified: "I verified",
    memPayTitle: "Confirm payment", memPayBody: "{price} will be charged for the {plan} plan and renews every month.\n(Demo version: no real payment is taken.)", memPayConfirm: "Confirm and pay",
    memIndividual: "Individual", memStudent: "Student", memFamily: "Family", memCouple: "Couples",
    memIndividualDesc: "1 account\nAd-free listening, music and video downloads",
    memStudentDesc: "1 account · half price\nStudent verification required",
    memFamilyDesc: "Up to 6 accounts\nFor family members living at the same address",
    memCoupleDesc: "2 accounts\nFor married couples living at the same address",
    memAdsOnly: "I only want to remove ads (weekly)", memDemoNote: "Prices are examples; payment is a demo.",
    adText: "Ad space · Go Premium to listen ad-free", adRemove: "Premium"
  });
  Object.assign(I18N.de, {
    tabPopular: "Beliebt", tabPlaylists: "Playlists", tabTop: "Meistgespielt",
    popularNote: "Beispiel-Beliebtheitsranking (Demodaten)", topNote: "Die Songs, die du auf diesem Gerät am häufigsten spielst",
    noTop: "Noch nicht genug Wiedergaben. Höre ein paar Songs, dann erscheinen deine Meistgespielten hier.",
    playsCount: "{n}× gespielt", songCount: "{n} Songs", playAll: "Alle abspielen",
    plWorld: "Welthits", plTurkish: "Türkischer Pop", plRock: "Rock-Klassiker", plNostalgia: "Nostalgie", plChill: "Ruhige Momente", plNight: "Nachtfahrt",
    searchArtists: "Künstler", searchSongs: "Songs", menuMembership: "Mitgliedschaft",
    memTitle: "Mitgliedschaft", memFreeNote: "Du nutzt den kostenlosen Tarif: Hören mit Werbung.\nMit Premium hörst du werbefrei.",
    memRegion: "Land / Währung", memPerMonth: "{price} / Monat", memStart: "Los geht's", memSwitch: "Zu diesem Tarif wechseln", memCurrent: "Aktueller Tarif",
    memActiveTitle: "Premium aktiv", memEnds: "Ende: {date}", memRenews: "Verlängert sich monatlich für {price}", memNoRenew: "Wird nicht verlängert",
    memCancel: "Mitgliedschaft kündigen", memResume: "Verlängerung einschalten", memCancelled: "Mitgliedschaft gekündigt. Premium bis {date}", memResumed: "Monatliche Verlängerung eingeschaltet",
    memRenewed: "Mitgliedschaft verlängert: {price}", memStarted: "Deine {plan}-Mitgliedschaft hat begonnen ✓",
    memStudentTitle: "Studentennachweis", memStudentBody: "Für den Studententarif musst du bestätigen, dass du Student bist.\n(Demoversion: keine echte Prüfung.)", memVerified: "Bestätigt",
    memPayTitle: "Zahlung bestätigen", memPayBody: "Für den Tarif {plan} werden {price} abgebucht und jeden Monat erneuert.\n(Demoversion: keine echte Zahlung.)", memPayConfirm: "Bestätigen und zahlen",
    memIndividual: "Einzel", memStudent: "Student", memFamily: "Familie", memCouple: "Ehepaare",
    memIndividualDesc: "1 Konto\nWerbefrei hören, Musik- und Video-Downloads",
    memStudentDesc: "1 Konto · halber Preis\nStudentennachweis erforderlich",
    memFamilyDesc: "Bis zu 6 Konten\nFür Familienmitglieder an derselben Adresse",
    memCoupleDesc: "2 Konten\nFür Ehepaare an derselben Adresse",
    memAdsOnly: "Ich möchte nur Werbung entfernen (wöchentlich)", memDemoNote: "Preise sind Beispiele; die Zahlung ist eine Demo.",
    adText: "Werbefläche · Mit Premium werbefrei hören", adRemove: "Premium"
  });
  Object.assign(I18N.es, {
    tabPopular: "Popular", tabPlaylists: "Listas", tabTop: "Más escuchadas",
    popularNote: "Ranking de popularidad de ejemplo (datos de demostración)", topNote: "Las canciones que más escuchas en este dispositivo",
    noTop: "Aún no hay suficientes reproducciones. Escucha algunas canciones y tus más escuchadas aparecerán aquí.",
    playsCount: "{n} veces", songCount: "{n} canciones", playAll: "Reproducir todo",
    plWorld: "Éxitos mundiales", plTurkish: "Pop turco", plRock: "Clásicos del rock", plNostalgia: "Nostalgia", plChill: "Momentos tranquilos", plNight: "Viaje nocturno",
    searchArtists: "Artistas", searchSongs: "Canciones", menuMembership: "Membresía",
    memTitle: "Membresía", memFreeNote: "Estás en el plan gratuito: escucha con anuncios.\nPasa a Premium para escuchar sin anuncios.",
    memRegion: "País / moneda", memPerMonth: "{price} / mes", memStart: "Empezar", memSwitch: "Cambiar a este plan", memCurrent: "Plan actual",
    memActiveTitle: "Premium activo", memEnds: "Termina: {date}", memRenews: "Se renueva cada mes por {price}", memNoRenew: "No se renovará",
    memCancel: "Cancelar membresía", memResume: "Activar renovación", memCancelled: "Membresía cancelada. Premium hasta el {date}", memResumed: "Renovación mensual activada",
    memRenewed: "Membresía renovada: {price}", memStarted: "Tu membresía {plan} ha comenzado ✓",
    memStudentTitle: "Verificación de estudiante", memStudentBody: "Para el plan de estudiante debes verificar que eres estudiante.\n(Versión de prueba: no hay verificación real.)", memVerified: "Verificado",
    memPayTitle: "Confirmar pago", memPayBody: "Se cobrarán {price} por el plan {plan} y se renovará cada mes.\n(Versión de prueba: no se cobra nada real.)", memPayConfirm: "Confirmar y pagar",
    memIndividual: "Individual", memStudent: "Estudiante", memFamily: "Familiar", memCouple: "Parejas casadas",
    memIndividualDesc: "1 cuenta\nEscucha sin anuncios, descarga de música y videos",
    memStudentDesc: "1 cuenta · mitad de precio\nRequiere verificación de estudiante",
    memFamilyDesc: "Hasta 6 cuentas\nPara familiares que viven en la misma dirección",
    memCoupleDesc: "2 cuentas\nPara parejas casadas que viven en la misma dirección",
    memAdsOnly: "Solo quiero quitar los anuncios (semanal)", memDemoNote: "Los precios son ejemplos; el pago es una demostración.",
    adText: "Espacio de anuncio · Pasa a Premium para escuchar sin anuncios", adRemove: "Premium"
  });


  /* ---- Müzik tanıma metinleri ---- */
  Object.assign(I18N.tr, {
    recogTitle: "Müzik tanıma", recogListening: "Dinleniyor...",
    recogHint: "Telefonu çalan müziğe yaklaştır. Birkaç saniye dinleyip şarkıyı bulacağım.",
    recogFound: "ŞARKI BULUNDU", recogNotFound: "Şarkı tanınamadı",
    recogDemo: "Demo sürümü yalnızca MV'nin kendi şarkılarını tanır. Dünyadaki şarkıları tanımak için bir müzik tanıma servisi bağlanmalıdır.",
    recogRetry: "Tekrar dene", recogVoice: "Sesle ara", recogPlay: "Çal", recogAddList: "Listeme ekle"
  });
  Object.assign(I18N.en, {
    recogTitle: "Music recognition", recogListening: "Listening...",
    recogHint: "Hold your phone near the music. I'll listen for a few seconds and find the song.",
    recogFound: "SONG FOUND", recogNotFound: "Couldn't recognize the song",
    recogDemo: "This demo only recognizes MV's own songs. To recognize songs from around the world, a music recognition service must be connected.",
    recogRetry: "Try again", recogVoice: "Search by voice", recogPlay: "Play", recogAddList: "Add to my list"
  });
  Object.assign(I18N.de, {
    recogTitle: "Musikerkennung", recogListening: "Hört zu...",
    recogHint: "Halte dein Handy an die Musik. Ich höre ein paar Sekunden zu und finde den Song.",
    recogFound: "SONG GEFUNDEN", recogNotFound: "Song nicht erkannt",
    recogDemo: "Diese Demo erkennt nur die eigenen Songs von MV. Um Songs aus aller Welt zu erkennen, muss ein Musikerkennungsdienst angebunden werden.",
    recogRetry: "Erneut versuchen", recogVoice: "Per Sprache suchen", recogPlay: "Abspielen", recogAddList: "Zu meiner Liste"
  });
  Object.assign(I18N.es, {
    recogTitle: "Reconocimiento de música", recogListening: "Escuchando...",
    recogHint: "Acerca tu teléfono a la música. Escucharé unos segundos y encontraré la canción.",
    recogFound: "CANCIÓN ENCONTRADA", recogNotFound: "No se pudo reconocer la canción",
    recogDemo: "Esta demo solo reconoce las canciones propias de MV. Para reconocer canciones de todo el mundo hay que conectar un servicio de reconocimiento musical.",
    recogRetry: "Reintentar", recogVoice: "Buscar por voz", recogPlay: "Reproducir", recogAddList: "Añadir a mi lista"
  });


  /* ---- Uygulamayı yükleme metinleri ---- */
  Object.assign(I18N.tr, {
    installApp: "Uygulamayı Yükle", installDone: "MV yüklendi ✓",
    installIosBody: "iPhone ve iPad'de: Safari'de Paylaş (□↑) düğmesine bas, sonra “Ana Ekrana Ekle”yi seç.\n\nBilgisayarda ve Android'de: adres çubuğundaki yükle simgesine ya da tarayıcı menüsündeki “Uygulamayı yükle”ye bas."
  });
  Object.assign(I18N.en, {
    installApp: "Install App", installDone: "MV installed ✓",
    installIosBody: "On iPhone and iPad: in Safari tap the Share (□↑) button, then choose “Add to Home Screen”.\n\nOn desktop and Android: click the install icon in the address bar or choose “Install app” in the browser menu."
  });
  Object.assign(I18N.de, {
    installApp: "App installieren", installDone: "MV installiert ✓",
    installIosBody: "Auf iPhone und iPad: Tippe in Safari auf Teilen (□↑) und wähle „Zum Home-Bildschirm“.\n\nAm Computer und auf Android: Klicke auf das Installationssymbol in der Adressleiste oder wähle im Browsermenü „App installieren“."
  });
  Object.assign(I18N.es, {
    installApp: "Instalar app", installDone: "MV instalada ✓",
    installIosBody: "En iPhone y iPad: en Safari pulsa Compartir (□↑) y elige «Añadir a pantalla de inicio».\n\nEn ordenador y Android: pulsa el icono de instalación en la barra de direcciones o elige «Instalar aplicación» en el menú del navegador."
  });

  Object.assign(I18N.tr, {"menuPrivacy": "Gizlilik Politikası", "menuDeleteData": "Verilerimi Sil", "deleteDataTitle": "Tüm veriler silinsin mi?", "deleteDataBody": "Hesabın, indirdiklerin, listelerin, favorilerin ve ayarların bu cihazdan silinir. Bu işlem geri alınamaz.", "deleteDataDo": "Her şeyi sil"});
  Object.assign(I18N.en, {"menuPrivacy": "Privacy Policy", "menuDeleteData": "Delete My Data", "deleteDataTitle": "Delete all data?", "deleteDataBody": "Your account, downloads, playlists, favorites and settings will be removed from this device. This cannot be undone.", "deleteDataDo": "Delete everything"});
  Object.assign(I18N.de, {"menuPrivacy": "Datenschutz", "menuDeleteData": "Meine Daten löschen", "deleteDataTitle": "Alle Daten löschen?", "deleteDataBody": "Konto, Downloads, Playlists, Favoriten und Einstellungen werden von diesem Gerät entfernt. Das kann nicht rückgängig gemacht werden.", "deleteDataDo": "Alles löschen"});
  Object.assign(I18N.es, {"menuPrivacy": "Política de privacidad", "menuDeleteData": "Borrar mis datos", "deleteDataTitle": "¿Borrar todos los datos?", "deleteDataBody": "Tu cuenta, descargas, listas, favoritos y ajustes se eliminarán de este dispositivo. No se puede deshacer.", "deleteDataDo": "Borrar todo"});
  Object.assign(I18N.tr, {"addMusic": "Kendi müziğini ekle", "importDone": "{n} şarkı eklendi", "importNone": "Ses dosyası seçilmedi", "importFail": "Dosya kaydedilemedi", "myMusicArtist": "Kendi müziğim"});
  Object.assign(I18N.en, {"addMusic": "Add your own music", "importDone": "{n} song(s) added", "importNone": "No audio file selected", "importFail": "Couldn't save the file", "myMusicArtist": "My music"});
  Object.assign(I18N.de, {"addMusic": "Eigene Musik hinzufügen", "importDone": "{n} Titel hinzugefügt", "importNone": "Keine Audiodatei ausgewählt", "importFail": "Datei konnte nicht gespeichert werden", "myMusicArtist": "Meine Musik"});
  Object.assign(I18N.es, {"addMusic": "Añadir tu música", "importDone": "{n} canción(es) añadida(s)", "importNone": "No se seleccionó ningún audio", "importFail": "No se pudo guardar el archivo", "myMusicArtist": "Mi música"});
  Object.assign(I18N.tr, {"loginLink": "Zaten hesabın var mı? Giriş yap", "loginTitle": "Giriş Yap", "loginBtn": "Giriş Yap", "loginEmail": "Gmail adresin", "loginPass": "Şifren", "fbWait": "Lütfen bekle…", "fbEmailUsed": "Bu e-posta zaten kayıtlı. Giriş yapmayı dene.", "fbWrongCreds": "E-posta ya da şifre hatalı.", "fbNetwork": "Bağlantı kurulamadı. İnternetini kontrol et.", "fbRecentLogin": "Güvenlik için önce çıkış yapıp yeniden giriş yap, sonra tekrar dene.", "fbGeneric": "Bir sorun oluştu. Biraz sonra tekrar dene."});
  Object.assign(I18N.en, {"loginLink": "Already have an account? Log in", "loginTitle": "Log in", "loginBtn": "Log in", "loginEmail": "Your Gmail address", "loginPass": "Your password", "fbWait": "Please wait…", "fbEmailUsed": "This e-mail is already registered. Try logging in.", "fbWrongCreds": "Wrong e-mail or password.", "fbNetwork": "Couldn't connect. Check your internet.", "fbRecentLogin": "For security, log out and log in again, then retry.", "fbGeneric": "Something went wrong. Try again shortly."});
  Object.assign(I18N.de, {"loginLink": "Schon ein Konto? Anmelden", "loginTitle": "Anmelden", "loginBtn": "Anmelden", "loginEmail": "Deine Gmail-Adresse", "loginPass": "Dein Passwort", "fbWait": "Bitte warten…", "fbEmailUsed": "Diese E-Mail ist bereits registriert. Versuche dich anzumelden.", "fbWrongCreds": "E-Mail oder Passwort falsch.", "fbNetwork": "Verbindung fehlgeschlagen. Prüfe dein Internet.", "fbRecentLogin": "Melde dich aus Sicherheitsgründen ab und neu an, dann versuche es erneut.", "fbGeneric": "Etwas ist schiefgelaufen. Versuche es gleich noch einmal."});
  Object.assign(I18N.es, {"loginLink": "¿Ya tienes cuenta? Inicia sesión", "loginTitle": "Iniciar sesión", "loginBtn": "Iniciar sesión", "loginEmail": "Tu dirección de Gmail", "loginPass": "Tu contraseña", "fbWait": "Espera un momento…", "fbEmailUsed": "Este correo ya está registrado. Prueba a iniciar sesión.", "fbWrongCreds": "Correo o contraseña incorrectos.", "fbNetwork": "No se pudo conectar. Revisa tu internet.", "fbRecentLogin": "Por seguridad, cierra sesión y vuelve a entrar, luego inténtalo de nuevo.", "fbGeneric": "Algo salió mal. Inténtalo de nuevo en un momento."});
  let currentLang = "tr";
  const t = key => I18N[currentLang][key] ?? I18N.en[key] ?? I18N.tr[key] ?? key;   // eksik çeviri varsa yedeğe düş

  function applyLanguage(code) {
    currentLang = code;
    document.documentElement.lang = code;
    try { localStorage.setItem("selectedLanguage", code); } catch (e) {}
    document.querySelectorAll("[data-i18n]").forEach(el => {
      el.textContent = t(el.dataset.i18n);
    });
    document.querySelectorAll("[data-i18n-ph]").forEach(el => {
      el.placeholder = t(el.dataset.i18nPh);
    });
  }

  /* ================= Ekran geçişleri ================= */
  const screens = {
    home:     document.getElementById("home-screen"),
    language: document.getElementById("language-screen"),
    auth:     document.getElementById("auth-screen"),
    main:     document.getElementById("main-screen"),
  };
  if (DEMO) { screens.language.classList.remove("active"); screens.home.classList.add("active"); }

  function goTo(from, to) {
    screens[from].classList.remove("active");
    screens[from].classList.add("left");
    screens[to].classList.add("active");
  }

  /* ================= TELEFON ANA EKRANI ================= */
  const HOME_APPS = [
    { mv: true, label: "MV" },
    { label: "Galeri",  bg: "linear-gradient(145deg,#ffa23c,#e5530a)", icon: '<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="1.6"/><path d="M4 18l5-5 4 4 3-3 4 4"/>' },
    { label: "Saat",    bg: "linear-gradient(145deg,#4a4a52,#1d1d22)", icon: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3 2"/>' },
    { label: "Notlar",  bg: "linear-gradient(145deg,#ffd84a,#e0a800)", icon: '<path d="M6 3h9l4 4v14H6z"/><path d="M9 11h7M9 15h5"/>' },
    { label: "Ayarlar", bg: "linear-gradient(145deg,#8e8e96,#4b4b52)", icon: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2"/>' },
    { label: "Harita",  bg: "linear-gradient(145deg,#37c46a,#128a3e)", icon: '<path d="M12 21s7-6.2 7-11a7 7 0 0 0-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.4"/>' },
    { label: "Hesap",   bg: "linear-gradient(145deg,#5a5a62,#26262b)", icon: '<rect x="5" y="3" width="14" height="18" rx="2.5"/><path d="M8 7h8M8 12h2M12 12h2M8 16h2M12 16h2"/>' },
    { label: "Takvim",  bg: "linear-gradient(145deg,#ff6b6b,#d62839)", icon: '<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/>' }
  ];
  const HOME_DOCK = [
    { label: "Telefon",   bg: "linear-gradient(145deg,#3ddc84,#12a150)", icon: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>' },
    { label: "Mesajlar",  bg: "linear-gradient(145deg,#4aa8ff,#1b6fe0)", icon: '<path d="M21 15a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>' },
    { label: "Tarayıcı",  bg: "linear-gradient(145deg,#41c9d6,#177f9c)", icon: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>' },
    { label: "Kamera",    bg: "linear-gradient(145deg,#6b6b73,#2b2b30)", icon: '<path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="3.5"/>' }
  ];
  function appTile(app, withLabel) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "app-tile";
    const ico = app.mv
      ? '<span class="app-ico mv" id="mv-app">' + logoSVG(false) + '</span>'
      : '<span class="app-ico" style="background:' + app.bg + '"><svg viewBox="0 0 24 24">' + app.icon + '</svg></span>';
    b.innerHTML = ico + (withLabel ? "<span>" + app.label + "</span>" : "");
    b.setAttribute("aria-label", app.label);
    if (app.mv) b.addEventListener("click", launchApp);
    else b.addEventListener("click", () => {                  // diğer simgeler sadece örnek
      b.classList.remove("shake");
      void b.offsetWidth;
      b.classList.add("shake");
    });
    return b;
  }
  HOME_APPS.forEach(a => document.getElementById("home-grid").appendChild(appTile(a, true)));
  HOME_DOCK.forEach(a => document.getElementById("home-dock").appendChild(appTile(a, false)));

  function tickClock() {
    const d = new Date();
    const hm = String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
    document.getElementById("home-time").textContent = hm;
    document.getElementById("hw-time").textContent = hm;
    document.getElementById("hw-date").textContent = d.toLocaleDateString("tr-TR", { weekday: "long", day: "numeric", month: "long" });
  }
  tickClock();
  setInterval(tickClock, 15000);

  // MV'ye dokununca: simge büyüyerek ekranı kaplar, dil seçimi açılır
  let launching = false;
  function showLanguageNow() {
    screens.language.classList.add("instant");
    screens.home.classList.add("instant");
    screens.home.classList.remove("active");
    screens.home.classList.add("left");
    screens.language.classList.add("active");
    setTimeout(() => { screens.language.classList.remove("instant"); screens.home.classList.remove("instant"); }, 60);
  }
  function launchApp() {
    if (launching) return;
    launching = true;
    const icon = document.getElementById("mv-app");
    const ov = document.getElementById("launch");
    const hs = screens.home.getBoundingClientRect();
    const k = (hs.width / screens.home.offsetWidth) || 1;
    const ir = icon.getBoundingClientRect();
    ov.innerHTML = '<div class="launch-logo">' + logoSVG(false) + '</div>';
    ov.style.left = ((ir.left - hs.left) / k) + "px";
    ov.style.top = ((ir.top - hs.top) / k) + "px";
    ov.style.width = (ir.width / k) + "px";
    ov.style.height = (ir.height / k) + "px";
    ov.style.borderRadius = "18px";
    ov.classList.add("show");
    void ov.offsetWidth;
    ov.classList.add("grow");
    setTimeout(() => { showLanguageNow(); ov.classList.add("fade"); }, 560);
    setTimeout(() => {
      ov.classList.remove("show", "grow", "fade");
      ov.removeAttribute("style");
      ov.innerHTML = "";
      launching = false;
    }, 960);
  }
  if (FORCE_LANGUAGE) {                      // "Dil Değiştir": ana ekranı atla
    window.history.replaceState(null, "", location.pathname + location.search);   // (window.history: tarayıcının kendi nesnesi, silinenler listesiyle karışmasın)
    showLanguageNow();
  }

  /* ================= 1. AŞAMA ================= */
  const listEl = document.getElementById("languages");

  function selectLanguage(lang, rowEl) {
    listEl.classList.add("locked");
    rowEl.classList.add("selected");
    rowEl.querySelector(".icon").textContent = "✓";
    applyLanguage(lang.code);
    setTimeout(() => {
      let user = null;
      try { user = JSON.parse(localStorage.getItem("user") || "null"); } catch (e) {}
      if (user && FORCE_LANGUAGE) {                                // dili değiştiren, giriş yapmış kullanıcı doğrudan ana ekrana döner
        screens.language.classList.remove("active");
        screens.language.classList.add("left");
        enterMain(user.firstName || "");
      } else goTo("language", "auth");
    }, 450);
  }

  LANGUAGES.forEach(lang => {
    const row = document.createElement("button");
    row.className = "lang-row";
    row.innerHTML =
      `<span class="flag">${lang.flag}</span>` +
      `<span class="name">${lang.name}</span>` +
      `<span class="icon">›</span>`;
    row.addEventListener("click", () => selectLanguage(lang, row));
    listEl.appendChild(row);
  });

  /* ================= Alert ================= */
  const alertEl = document.getElementById("alert");
  const alertOk = document.getElementById("alert-ok");
  let alertCallback = null;
  let alertTimer = null;

  function finishAlert() {                              // OK'a basınca veya süre dolunca: tek sefer çalışır
    clearTimeout(alertTimer);
    alertEl.classList.remove("show");
    if (alertCallback) {
      const cb = alertCallback;
      alertCallback = null;
      try { cb(); } catch (err) { console.error(err); showToast("⚠ " + (err && err.message ? err.message : err)); }
    }
  }
  function showAlert(message, onClose) {
    document.getElementById("alert-title").textContent = t("okTitle");
    document.getElementById("alert-msg").textContent = message;
    alertOk.textContent = t("ok");
    alertCallback = onClose;
    alertEl.classList.add("show");
    clearTimeout(alertTimer);
    alertTimer = setTimeout(finishAlert, 1700);         // başarı uyarısından sonra kendiliğinden sonraki adıma geç
  }
  alertOk.addEventListener("click", finishAlert);

  /* ================= 2. AŞAMA ================= */
  const form = document.getElementById("register-form");
  const registerBtn = document.getElementById("register-btn");
  const formHint = document.getElementById("form-hint");
  let lastValid = false;

  const GMAIL_REGEX = /^[A-Za-z0-9._%+-]+@gmail\.com$/i;

  const fields = {
    firstName: { input: document.getElementById("firstName"), box: document.getElementById("f-first"),
                 valid: v => v.trim().length > 0, touched: false },
    lastName:  { input: document.getElementById("lastName"),  box: document.getElementById("f-last"),
                 valid: v => v.trim().length > 0, touched: false },
    email:     { input: document.getElementById("email"),     box: document.getElementById("f-email"),
                 valid: v => GMAIL_REGEX.test(v.trim()), touched: false },
    password:  { input: document.getElementById("password"),  box: document.getElementById("f-pass"),
                 valid: v => v.length >= 6, touched: false },
  };

  function refreshForm() {
    let allValid = true;
    Object.values(fields).forEach(f => {
      const ok = f.valid(f.input.value);
      if (!ok) allValid = false;
      const showState = f.forced || (f.touched && f.input.value.length > 0);
      f.box.classList.toggle("invalid", showState && !ok);
      f.box.classList.toggle("valid", showState && ok);
    });
    registerBtn.classList.toggle("inactive", !allValid);
    registerBtn.setAttribute("aria-disabled", String(!allValid));
    formHint.classList.toggle("hidden", allValid);
    lastValid = allValid;   // eksik/hatalı ise pasif
  }

  Object.values(fields).forEach(f => {
    // otomatik doldurma dahil her değişimde denetle
    ["input", "change", "keyup", "blur", "paste", "animationstart"].forEach(ev =>
      f.input.addEventListener(ev, () => { f.touched = true; refreshForm(); })
    );
  });
  setInterval(() => { if (screens.auth.classList.contains("active")) refreshForm(); }, 400);
  refreshForm();

  // Şifre göster / gizle
  document.getElementById("toggle-pw").addEventListener("click", () => {
    const p = fields.password.input;
    p.type = p.type === "password" ? "text" : "password";
  });

  // Ana ekrana geçiş
  function enterMain(name) {
    try { document.getElementById("welcome-text").textContent = name ? `${t("welcome")}, ${name}` : t("welcome"); } catch (e) {}
    goTo("auth", "main");                                // önce ekranı değiştir: içerik hazırlanırken sorun olsa bile geçiş olur
    try {
      renderTab();
      if (!feedEl.children.length) addFeedItems(24);
    } catch (err) {
      console.error(err);
      showToast("⚠ " + (err && err.message ? err.message : err));
    }
  }

  // Google ile hızlı giriş (simülasyon)
  document.getElementById("google-btn").addEventListener("click", () => {
    try { localStorage.setItem("user", JSON.stringify({ provider: "google" })); } catch (e) {}
    showAlert(t("googleMsg"), () => enterMain(""));
  });

  // Manuel kayıt: düğme tıklaması, Enter tuşu ve form gönderimi aynı yolu izler
  let registering = false;
  function doRegister(e) {
    if (e) e.preventDefault();
    if (registering) return;
    try {
      refreshForm();
      if (!lastValid) {                         // eksikse: hataları göster, butonu salla, uyar
        Object.values(fields).forEach(f => { f.forced = true; f.touched = true; });
        refreshForm();
        registerBtn.classList.remove("shake");
        void registerBtn.offsetWidth;
        registerBtn.classList.add("shake");
        showToast(t("fillAll"));
        return;
      }
      registering = true;
      const user = {
        firstName: fields.firstName.input.value.trim(),
        lastName:  fields.lastName.input.value.trim(),
        email:     fields.email.input.value.trim(),
        provider:  "manual"
      };
      const finish = () => {
        try { localStorage.setItem("user", JSON.stringify(user)); } catch (err) {}     // kullanıcıyı kaydet
        showAlert(t("registerMsg"), () => { registering = false; enterMain(user.firstName); });   // uyarı → sonraki adım
      };
      if (!FB_ON) { finish(); return; }                                                // Firebase kapalıysa yalnızca cihazda
      showToast(t("fbWait"));
      fbRegister({ firstName: user.firstName, lastName: user.lastName, email: user.email, password: document.getElementById("password").value })
        .then(uid => { user.uid = uid; user.provider = "firebase"; finish(); })
        .catch(err => { registering = false; showToast("⚠ " + fbError(err)); });
    } catch (err) {
      registering = false;
      console.error(err);
      showToast("⚠ " + (err && err.message ? err.message : err));
    }
  }
  form.addEventListener("submit", doRegister);
  registerBtn.addEventListener("click", doRegister);

  /* ================= 3. AŞAMA: ÜST BAR ================= */
  const searchInput = document.getElementById("search-input");
  const searchBar   = document.getElementById("search-bar");
  const searchClear = document.getElementById("search-clear");
  const micBtn      = document.getElementById("mic-btn");
  const moreBtn     = document.getElementById("more-btn");
  const menuEl      = document.getElementById("menu");
  const toastEl     = document.getElementById("toast");

  let toastTimer;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2200);
  }

  /* ---------- Arama: yazarak veya sesle ---------- */
  const norm = str => str.toLocaleLowerCase("tr").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ı/g, "i");
  let searchQuery = "";

  function applySearch() {
    searchQuery = norm(searchInput.value.trim());
    searchBar.classList.toggle("has-text", searchInput.value.length > 0);
    if (searchQuery && activeTab !== "mv") selectTab("mv");          // arama sonuçları MV sekmesinde görünür
    const searching = !!searchQuery;
    const box = document.getElementById("search-results");
    const chips = document.getElementById("search-artists");
    box.innerHTML = "";
    chips.innerHTML = "";
    pruneRegistry();
    feedEl.classList.toggle("hidden", searching);                     // aramada: akış ve üst satır gizlenir
    document.getElementById("mv-top").classList.toggle("hidden", searching);
    box.classList.toggle("hidden", !searching);
    if (!searching) {
      ["search-empty", "search-artists", "search-lbl-artists", "search-lbl-songs"].forEach(id => document.getElementById(id).classList.add("hidden"));
      return;
    }
    // sanatçı adı veya şarkı adı yazılabilir
    const found = SONGS.filter(sg => norm(sg[0] + " " + sg[1]).includes(searchQuery) && !blocked.has(sg[1]));
    const artists = Array.from(new Set(SONGS.map(sg => sg[1]))).filter(a => norm(a).includes(searchQuery) && !blocked.has(a));
    artists.forEach(a => {
      const n = SONGS.filter(sg => sg[1] === a).length;
      const b = document.createElement("button");
      b.type = "button";
      b.className = "chip";
      b.textContent = a + " · " + fmt(t("songCount"), n);
      b.addEventListener("click", () => { searchInput.value = a; applySearch(); });
      chips.appendChild(b);
    });
    found.forEach(([title, artist]) => TYPES.forEach(type => box.appendChild(buildCell(type, title, artist))));   // her şarkı bir kez
    document.getElementById("search-lbl-artists").classList.toggle("hidden", !artists.length);
    chips.classList.toggle("hidden", !artists.length);
    document.getElementById("search-lbl-songs").classList.toggle("hidden", !found.length);
    document.getElementById("search-empty").classList.toggle("hidden", found.length > 0 || artists.length > 0);
  }
  function pruneRegistry() {                                          // ekrandan kalkan kutuları kayıttan temizle
    registry.forEach((list, id) => {
      const keep = list.filter(r => r.btn.isConnected);
      if (keep.length) registry.set(id, keep); else registry.delete(id);
    });
  }
  searchInput.addEventListener("input", applySearch);
  searchClear.addEventListener("click", () => {
    searchInput.value = "";
    applySearch();
    searchInput.focus();
  });

  /* ---------- Sesli arama (tarayıcının Web Speech API'si) ---------- */
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  let recognition = null, isListening = false;

  function resetMicUI() {
    isListening = false;
    micBtn.classList.remove("listening");
    searchInput.placeholder = t("searchPlaceholder");
  }

  // Sorunu kaybolan uyarı yerine kalıcı bir pencerede, çözüm adımlarıyla anlat
  function micHelp(key) {
    showDialog({
      title: t("micDialogTitle"),
      body: t(key),
      actions: [{ label: t("ok") }, { label: t("micRetry"), onClick: () => { setTimeout(startVoiceSearch, 150); } }]
    });
  }
  async function micPermissionState() {
    try { return (await navigator.permissions.query({ name: "microphone" })).state; }
    catch (e) { return "unknown"; }
  }

  // Önce mikrofon iznini ve cihazı doğrula
  async function ensureMicAccess() {
    if (window.self !== window.top) { micHelp("micHelpFrame"); return false; }                    // önizleme penceresi içinde
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { micHelp("micHelpUnsupported"); return false; }
    if ((await micPermissionState()) === "denied") { micHelp("micHelpDenied"); return false; }   // izin engelli
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      stream.getTracks().forEach(track => track.stop());
      return true;
    } catch (err) {
      console.error("Mikrofon hatası:", err.name, err.message);
      if (err.name === "NotFoundError" || err.name === "OverconstrainedError") micHelp("micHelpNotFound");
      else if (err.name === "NotReadableError" || err.name === "AbortError") micHelp("micHelpBusy");    // başka uygulama kullanıyor
      else micHelp("micHelpDenied");
      return false;
    }
  }

  async function startVoiceSearch() {
    if (!SpeechRec) { micHelp("micHelpUnsupported"); return; }
    if (isListening) { recognition.stop(); return; }
    if (!(await ensureMicAccess())) return;

    recognition = new SpeechRec();
    recognition.lang = t("voiceLang");
    recognition.interimResults = true;
    recognition.continuous = false;
    recognition.maxAlternatives = 1;
    let gotResult = false, hadError = false;

    recognition.onstart = () => {
      isListening = true;
      micBtn.classList.add("listening");
      searchInput.placeholder = t("listeningPh");
      showToast(t("listening"));
    };
    recognition.onresult = e => {
      gotResult = true;
      searchInput.value = Array.from(e.results).map(r => r[0].transcript).join("");
      applySearch();                                      // konuştukça sonuçlar süzülür
    };
    recognition.onerror = e => {
      hadError = true;
      console.error("Ses tanıma hatası:", e.error);
      if (e.error === "not-allowed" || e.error === "service-not-allowed") micHelp("micHelpDenied");
      else if (e.error === "audio-capture") micHelp("micHelpNotFound");
      else if (e.error === "network") micHelp("micHelpNetwork");
      else if (e.error === "no-speech") showToast(t("voiceNoSpeech"));
      else showToast(t("voiceError") + " (" + e.error + ")");
    };
    recognition.onend = () => {
      resetMicUI();
      if (gotResult) showToast(fmt(t("searchFor"), searchInput.value));
      else if (!hadError) showToast(t("voiceNoSpeech"));
    };

    try {
      recognition.start();
    } catch (err) {
      console.error(err);
      resetMicUI();
      showToast(t("voiceError"));
    }
  }

  // Diğer seçenekler menüsü
  moreBtn.addEventListener("click", e => {
    e.stopPropagation();
    menuEl.classList.toggle("show");
  });
  document.addEventListener("click", () => menuEl.classList.remove("show"));

  document.getElementById("menu-lang").addEventListener("click", () => { location.hash = "dil"; location.reload(); });
  document.getElementById("menu-logout").addEventListener("click", () => {
    try { localStorage.removeItem("user"); } catch (e) {}
    if (FB_ON) { fbInit().then(L => L.A.signOut(L.auth)).catch(() => {}).finally(() => location.reload()); setTimeout(() => location.reload(), 2500); }
    else location.reload();
  });

  /* ================= 4. AŞAMA: SEKME MENÜSÜ ================= */
  const tabBar = document.getElementById("tab-bar");
  const tabButtons = Array.from(tabBar.querySelectorAll(".tab"));
  const tabContent = document.getElementById("tab-content");

  const TABS = {
    mv:     { key: "tabMV",     emoji: "🎬" },
    popular:   { key: "tabPopular",   emoji: "🔥" },
    playlists: { key: "tabPlaylists", emoji: "📚" },
    top:       { key: "tabTop",       emoji: "🏆" },
    videos: { key: "tabVideos", emoji: "📹" },
    music:  { key: "tabMusic",  emoji: "🎵" },
    lists:  { key: "tabLists",  emoji: "📃" },
    favs:   { key: "tabFavs",   emoji: "⭐" },
  };
  let activeTab = "mv";

  const mvList = document.getElementById("mv-list");

  function renderTab() {
    const panels = { mv: mvList, popular: popularPanel, playlists: playlistsPanel, top: topPanel, music: musicPanel, videos: videosPanel, lists: listsPanel, favs: favsPanel };
    if (selMode && selMode !== activeTab) exitSelection();
    Object.keys(panels).forEach(key => panels[key].classList.toggle("show", key === activeTab));
    tabContent.classList.toggle("hidden", !!panels[activeTab]);   // diğer sekmelerde yer tutucu
    const tab = TABS[activeTab];
    document.getElementById("tab-emoji").textContent = tab.emoji;
    document.getElementById("tab-title").textContent = t(tab.key);
  }

  function selectTab(id) {
    activeTab = id;
    tabButtons.forEach(b => b.classList.toggle("active", b.dataset.tab === id));

    // Seçilen sekmeyi ortaya kaydır
    const btn = tabButtons.find(b => b.dataset.tab === id);
    tabBar.scrollTo({
      left: btn.offsetLeft - (tabBar.clientWidth - btn.offsetWidth) / 2,
      behavior: "smooth"
    });

    // İçeriği değiştir (küçük geçiş animasyonu)
    renderTab();
    tabContent.classList.remove("fade");
    void tabContent.offsetWidth;
    tabContent.classList.add("fade");
  }

  tabButtons.forEach(b => b.addEventListener("click", () => selectTab(b.dataset.tab)));

  // Masaüstünde fare ile sürükleyerek ve tekerlekle yatay kaydırma
  let isDown = false, startX = 0, startScroll = 0, moved = false;
  tabBar.addEventListener("pointerdown", e => {
    if (e.pointerType !== "mouse") return;
    isDown = true; moved = false;
    startX = e.clientX; startScroll = tabBar.scrollLeft;
  });
  window.addEventListener("pointermove", e => {
    if (!isDown) return;
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 5) moved = true;
    tabBar.scrollLeft = startScroll - dx;
  });
  window.addEventListener("pointerup", () => { isDown = false; });
  tabBar.addEventListener("click", e => {          // sürükleme sonrası yanlışlıkla seçmeyi engelle
    if (moved) { e.stopPropagation(); e.preventDefault(); moved = false; }
  }, true);
  tabBar.addEventListener("wheel", e => {
    if (tabBar.scrollWidth > tabBar.clientWidth + 2 && Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      tabBar.scrollLeft += e.deltaY;
      e.preventDefault();
    }
  }, { passive: false });

  /* ================= MÜZİK · VİDEO · DİNLE · ÇALMA LİSTESİ ================= */
  const feedEl      = document.getElementById("mv-feed");
  const musicPanel  = document.getElementById("music-panel");
  const videosPanel = document.getElementById("videos-panel");
  const listsPanel  = document.getElementById("lists-panel");
  const favsPanel   = document.getElementById("favs-panel");

  const SONGS = [   // [başlık, sanatçı]
    ["Sabahın İlk Işığı", "Mavi Orman"], ["Mavi Sokaklar", "Kuzey Liman"],
    ["Yarına Doğru", "Gece Radyo"], ["Gece Yarısı Treni", "Gece Radyo"], ["Pencere Kenarı", "Gece Radyo"],
    ["Eski Bir Şarkı", "Sessiz Işık"], ["Rüzgârın Sesi", "Sessiz Işık"],
    ["Kırmızı Ufuk", "Kırmızı Bulut"], ["Uzak Limanlar", "Kırmızı Bulut"],
    ["Gülümse Biraz", "Altın Dalga"], ["Yağmurdan Sonra", "Altın Dalga"], ["Şehrin Işıkları", "Altın Dalga"],
    ["Dönüş Yolu", "Gümüş Kuşlar"],
    ["Sessiz Dalgalar", "Yıldız Yol"], ["Altın Saatler", "Yıldız Yol"], ["Bulutların Üstü", "Yıldız Yol"],
    ["Kayıp Zaman", "Mavi Işık"], ["Taş Plak", "Mavi Işık"],
    ["Son Durak", "Kuzey Bulut"], ["Hafif Bir Esinti", "Kuzey Bulut"],
    ["Neon Geceler", "Gece Dalga"], ["Yeniden Başla", "Sessiz Kuşlar"], ["Kıyıda", "Kırmızı Yol"],
    ["Uyanış", "Altın Orman"], ["Çiçek Mevsimi", "Gümüş Liman"], ["Gökyüzü Haritası", "Yıldız Radyo"],
    ["Sonsuz Yaz", "Mavi Kuşlar"], ["Işıklar Sönerken", "Mavi Kuşlar"], ["Dağ Yolu", "Kuzey Yol"],
    ["Ilık Rüzgâr", "Gece Orman"], ["Eve Dönüş", "Gece Orman"]
  ];
  const FEATURED = SONGS[0];   // üst satırdaki sabit şarkı (alttaki listede tekrar etmez)

  const TYPES = ["music", "video", "listen", "playlist"];   // satırdaki sütun sırası
  const TYPE_CLASS = { music: "box-music", video: "box-video", listen: "box-listen", playlist: "box-playlist" };
  const TYPE_TITLE = { music: "boxMusicTitle", video: "boxVideoTitle", listen: "boxListenTitle", playlist: "boxPlaylistTitle" };
  const ICONS = {
    music:    '<svg viewBox="0 0 24 24"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>',
    video:    '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9.5v5l4.5-2.5z" fill="currentColor"/></svg>',
    listen:   '<svg viewBox="0 0 24 24"><path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4" height="7" rx="2"/><rect x="17" y="14" width="4" height="7" rx="2"/></svg>',
    playlist: '<svg viewBox="0 0 24 24"><path d="M4 6h11M4 11h11M4 16h6"/><circle cx="18" cy="17" r="2.5"/><path d="M20.5 17V7"/></svg>'
  };

  const ICON_PLAY  = '<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="currentColor" stroke="none"/></svg>';
  const ICON_PAUSE = '<svg viewBox="0 0 24 24"><rect x="6" y="5" width="4" height="14" rx="1" fill="currentColor" stroke="none"/><rect x="14" y="5" width="4" height="14" rx="1" fill="currentColor" stroke="none"/></svg>';
  const songKey = (title, artist) => artist + " | " + title;
  const pct = p => Math.min(99, Math.round((p || 0) * 100));
  const two = n => String(Math.floor(n)).padStart(2, "0");
  const fmtTime = sec => two(sec / 60) + ":" + two(sec % 60);

  function hashStr(str) {
    let h = 0;
    for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) | 0;
    return Math.abs(h);
  }
  function shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  /* ---------- Durum ---------- */
  const musicLib = new Map(), musicJobs = new Map();   // indirilen müzikler / devam eden indirmeler
  const videoLib = new Map(), videoJobs = new Map();   // indirilen videolar / devam eden indirmeler
  const playlist = new Map();                          // Çalma listem
  const liked    = new Map();                          // Favorilerim
  const registry = new Map();                          // şarkı id -> kutudaki butonlar
  let repeatOn   = false;
  /* ---- Gerçek müzik kataloğu (1/2): music/catalog.js doluysa şarkı listesi demo yerine geçer ---- */
  const MV_CAT = (window.MV_CATALOG || []).filter(c => c && c.title && c.artist && c.file);
  const CATALOG_FILES = new Map();
  if (MV_CAT.length) {
    const first = SONGS[0];                                   // FEATURED aynı nesneyi gösterir, yerinde güncelle
    first[0] = MV_CAT[0].title; first[1] = MV_CAT[0].artist;
    SONGS.length = 0;
    SONGS.push(first, ...MV_CAT.slice(1).map(c => [c.title, c.artist]));
    MV_CAT.forEach(c => CATALOG_FILES.set(songKey(c.title, c.artist), c.file));
  }
  let nowPlaying = { id: songKey(FEATURED[0], FEATURED[1]), title: FEATURED[0], artist: FEATURED[1], mode: "music" };
  let vsSong     = null;                               // açık video alt sayfasındaki şarkı

  const musicState = id => musicLib.has(id) ? "done" : (musicJobs.has(id) ? "job" : "idle");
  const videoState = id => videoLib.has(id) ? "done" : (videoJobs.has(id) ? "job" : "idle");

  /* ---------- Ses üretimi (müzik, dinle ve video aynı melodiyi kullanır) ---------- */
  const PITCHES = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25];    // pentatonik: C D E G A C D E
  function hash32(x) {
    x = Math.imul(x ^ (x >>> 16), 0x45d9f3b);
    x = Math.imul(x ^ (x >>> 16), 0x45d9f3b);
    return (x ^ (x >>> 16)) >>> 0;
  }
  const NOTE_STEP = 0.3;
  const SONG_SECONDS = 60;                     // üretilen şarkının süresi
  const noteAt = (seed, k) => PITCHES[hash32((Math.imul(seed, 0x9E3779B1) + Math.imul(k, 40503)) | 0) % PITCHES.length];   // şarkıya özgü nota dizisi

  function wavBlob(samples, rate) {
    const buf = new ArrayBuffer(44 + samples.length * 2);
    const v = new DataView(buf);
    const wr = (o, str) => { for (let i = 0; i < str.length; i++) v.setUint8(o + i, str.charCodeAt(i)); };
    wr(0, "RIFF"); v.setUint32(4, 36 + samples.length * 2, true); wr(8, "WAVE");
    wr(12, "fmt "); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
    v.setUint32(24, rate, true); v.setUint32(28, rate * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true);
    wr(36, "data"); v.setUint32(40, samples.length * 2, true);
    for (let i = 0; i < samples.length; i++) v.setInt16(44 + i * 2, samples[i], true);
    return new Blob([buf], { type: "audio/wav" });
  }
  function synthSong(title) {
    const rate = 22050, dur = SONG_SECONDS, n = rate * dur;
    const seed = hashStr(title);
    const data = new Int16Array(n);
    for (let i = 0; i < n; i++) {
      const tt = i / rate;
      const k = Math.floor(tt / NOTE_STEP);
      const local = tt - k * NOTE_STEP;
      const f = noteAt(seed, k);
      const env = Math.min(1, local / 0.02) * Math.exp(-local * 6);
      const ph = (tt * f) % 1;
      const tri = 4 * Math.abs(ph - 0.5) - 1;
      const bass = Math.sin(2 * Math.PI * f * tt) * 0.25;
      data[i] = Math.max(-1, Math.min(1, (tri * 0.5 + bass) * env * 0.6)) * 32767;
    }
    return wavBlob(data, rate);
  }
  const synthCache = new Map();
  function audioUrlFor(title, artist) {
    const id = songKey(title, artist);
    const rec = musicLib.get(id);
    if (rec && rec.url) return rec.url;                    // indirilmişse indirilen dosyadan çal
    if (CATALOG_FILES.has(id)) return CATALOG_FILES.get(id);   // katalogdaki gerçek müzik dosyası
    if (synthCache.has(id)) {                               // en son kullanılanı sona al
      const cached = synthCache.get(id);
      synthCache.delete(id);
      synthCache.set(id, cached);
      return cached;
    }
    const url = URL.createObjectURL(synthSong(title));
    synthCache.set(id, url);
    while (synthCache.size > 6) {                           // bellek şişmesin: yalnızca son 6 şarkı tutulur
      const oldest = synthCache.keys().next().value;
      URL.revokeObjectURL(synthCache.get(oldest));
      synthCache.delete(oldest);
    }
    return url;
  }

  /* ---------- Kapak resmi ve video posteri ---------- */
  function fitFont(ctx, text, maxW, size, weight) {
    ctx.font = weight + " " + size + "px sans-serif";
    while (ctx.measureText(text).width > maxW && size > 12) {
      size -= 2;
      ctx.font = weight + " " + size + "px sans-serif";
    }
  }
  const coverCache = new Map();
  function coverFor(title, artist) {
    const id = songKey(title, artist);
    if (!coverCache.has(id)) {
      const S = 480, c = document.createElement("canvas");
      c.width = S; c.height = S;
      const ctx = c.getContext("2d");
      const hash = hashStr(title + artist);
      const hue = 350 + (hash % 24);                       // kapaklar da siyah-kırmızı: yalnızca kırmızı tonları
      const lit = 34 + (hash % 11);
      const g = ctx.createLinearGradient(0, 0, S, S);
      g.addColorStop(0, "hsl(" + (hue % 360) + ",78%," + lit + "%)");
      g.addColorStop(1, "#080001");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, S, S);
      ctx.strokeStyle = "rgba(255,90,100,0.22)";
      ctx.lineWidth = 2;
      for (let r = 64; r <= 224; r += 32) {
        ctx.beginPath(); ctx.arc(S / 2, S / 2 - 30, r, 0, Math.PI * 2); ctx.stroke();
      }
      ctx.fillStyle = "rgba(255,255,255,0.92)";
      ctx.beginPath(); ctx.arc(S / 2, S / 2 - 30, 52, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "hsl(" + (hue % 360) + ",80%,30%)";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = "bold 60px sans-serif";
      ctx.fillText("♪", S / 2, S / 2 - 28);
      ctx.textBaseline = "alphabetic";
      ctx.fillStyle = "#fff";
      fitFont(ctx, title, S - 56, 30, "bold");
      ctx.fillText(title, S / 2, S - 70);
      fitFont(ctx, artist, S - 56, 22, "normal");
      ctx.globalAlpha = 0.85;
      ctx.fillText(artist, S / 2, S - 34);
      ctx.globalAlpha = 1;
      coverCache.set(id, c.toDataURL("image/jpeg", 0.82));
    }
    return coverCache.get(id);
  }

  function drawFrame(ctx, w, h, title, artist, hue, p, time) {
    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, "hsl(" + hue + ",70%,38%)");
    g.addColorStop(1, "hsl(" + ((hue + 60) % 360) + ",70%,16%)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    const n = 32, bw = w / n;
    for (let i = 0; i < n; i++) {
      const amp = (Math.sin(time * 0.004 + i * 0.6) + 1) / 2 * (0.35 + 0.65 * Math.abs(Math.sin(time * 0.0017 + i)));
      const bh = amp * h * 0.42;
      ctx.fillStyle = "hsla(" + ((hue + i * 4) % 360) + ",85%,70%,0.85)";
      ctx.fillRect(i * bw + 3, h - bh - 24, bw - 6, bh);
    }
    ctx.textAlign = "center";
    ctx.fillStyle = "#fff";
    fitFont(ctx, title, w - 48, 36, "bold");
    ctx.fillText(title, w / 2, h * 0.34);
    ctx.font = "22px sans-serif";
    ctx.globalAlpha = 0.85;
    ctx.fillText(artist, w / 2, h * 0.34 + 38);
    ctx.globalAlpha = 1;
    ctx.fillStyle = "rgba(255,255,255,0.3)";
    ctx.fillRect(0, h - 8, w, 8);
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, h - 8, w * p, 8);
  }
  const posterCache = new Map();
  function posterFor(title, artist) {
    const id = songKey(title, artist);
    if (!posterCache.has(id)) {
      const c = document.createElement("canvas");
      c.width = 640; c.height = 360;
      drawFrame(c.getContext("2d"), 640, 360, title, artist, hashStr(title + artist) % 360, 0, 800);
      posterCache.set(id, c.toDataURL("image/jpeg", 0.7));
    }
    return posterCache.get(id);
  }

  /* ---------- Kalıcı depolama (IndexedDB) ---------- */
  const DB_NAME = "musicapp-db";
  function openDB() {
    return new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, 2);
      req.onupgradeneeded = () => {
        const db = req.result;
        ["videos", "music"].forEach(name => {
          if (!db.objectStoreNames.contains(name)) db.createObjectStore(name, { keyPath: "id" });
        });
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }
  async function dbPut(store, rec) {
    try {
      const db = await openDB();
      await new Promise((resolve, reject) => {
        const tx = db.transaction(store, "readwrite");
        tx.objectStore(store).put(rec);
        tx.oncomplete = resolve;
        tx.onerror = () => reject(tx.error);
      });
    } catch (e) { console.warn("Depolama hatası:", e); }
  }
  async function dbAll(store) {
    try {
      const db = await openDB();
      return await new Promise((resolve, reject) => {
        const q = db.transaction(store).objectStore(store).getAll();
        q.onsuccess = () => resolve(q.result);
        q.onerror = () => reject(q.error);
      });
    } catch (e) { return []; }
  }

  async function dbDelete(store, id) {
    try {
      const db = await openDB();
      await new Promise((resolve, reject) => {
        const tx = db.transaction(store, "readwrite");
        tx.objectStore(store).delete(id);
        tx.oncomplete = resolve;
        tx.onerror = () => reject(tx.error);
      });
    } catch (e) { console.warn("Silme hatası:", e); }
  }

  /* ---------- Çalma (Müzik ve Dinle aynı sesi kullanır) ---------- */
  const audioEl = document.getElementById("audio-el");

  function loadSong(title, artist) {
    const id = songKey(title, artist);
    if (audioEl.dataset.id !== id) {
      audioEl.src = audioUrlFor(title, artist);
      audioEl.dataset.id = id;
    }
  }
  // Çalmayı dene; olmazsa nedenini ekranda göster
  function tryPlay() {
    const pr = audioEl.play();
    if (pr && pr.catch) pr.catch(err => {
      if (err && err.name === "AbortError") return;      // başka şarkıya geçerken olağan
      showToast(t("playError") + (err && err.name ? " (" + err.name + ")" : ""));
      onAudioStateChange();
    });
  }
  audioEl.addEventListener("error", () => showToast(t("audioError")));

  function playSong(title, artist, mode) {
    const pid = songKey(title, artist);
    if (!(nowPlaying.id === pid && !audioEl.paused)) countPlay(title, artist);          // en çok dinlenenler için say
    if (activeQueue && !activeQueue.some(sg => songKey(sg[0], sg[1]) === pid)) activeQueue = null;
    nowPlaying = { id: songKey(title, artist), title, artist, mode };
    loadSong(title, artist);
    audioEl.loop = repeatOn;
    tryPlay();
    showToast(fmt(t("playingNow"), title));
    onAudioStateChange();
  }
  function togglePlay() {
    loadSong(nowPlaying.title, nowPlaying.artist);
    audioEl.loop = repeatOn;
    if (audioEl.paused) tryPlay();
    else audioEl.pause();
    onAudioStateChange();
  }
  const isPlaying = (id, mode) =>
    nowPlaying.id === id && !audioEl.paused && (!mode || nowPlaying.mode === mode);

  function onAudioStateChange() {
    refreshAll();
    renderPlayerUI();
  }
  ["play", "pause", "ended", "loadedmetadata"].forEach(ev => audioEl.addEventListener(ev, onAudioStateChange));
  audioEl.addEventListener("timeupdate", () => updateProgressUI());

  /* ---------- Kutulardaki işlem butonları ---------- */
  function register(id, type, btn) {
    if (!registry.has(id)) registry.set(id, []);
    registry.get(id).push({ btn, type });
  }
  function btnState(type, id) {
    if (type === "music") {
      const st = musicState(id);
      return st === "done" ? { txt: "✓", done: true } : st === "job" ? { txt: pct(musicJobs.get(id)) + "%" } : { txt: "↓" };
    }
    if (type === "video") {
      const st = videoState(id);
      return st === "done" ? { txt: "✓", done: true } : st === "job" ? { txt: pct(videoJobs.get(id)) + "%" } : { txt: "↓" };
    }
    if (type === "listen") {
      const on = isPlaying(id, "listen");
      return { html: on ? ICON_PAUSE : ICON_PLAY, done: on };
    }
    const inList = playlist.has(id);
    return { txt: inList ? "✓" : "+", done: inList };
  }
  function refreshBtn(r, id) {
    const st = btnState(r.type, id);
    if (st.html) r.btn.innerHTML = st.html; else r.btn.textContent = st.txt;
    r.btn.classList.toggle("done", !!st.done);
  }
  function updateSongUI(id) {
    (registry.get(id) || []).forEach(r => refreshBtn(r, id));
    if (vsSong && vsSong.id === id) renderVideoSheet();
  }
  function refreshAll() {
    registry.forEach((list, id) => list.forEach(r => refreshBtn(r, id)));
  }

  /* ---------- Müzik indirme → Müziklerim ---------- */
  function startMusicDownload(title, artist) {
    const id = songKey(title, artist);
    if (musicState(id) !== "idle") return;
    musicJobs.set(id, 0);
    updateSongUI(id);
    const start = performance.now(), DUR = 2500;
    const timer = setInterval(() => {
      musicJobs.set(id, Math.min(0.99, (performance.now() - start) / DUR));
      updateSongUI(id);
    }, 120);
    setTimeout(async () => {
      clearInterval(timer);
      let blob;
      try { blob = CATALOG_FILES.has(id) ? await (await fetch(CATALOG_FILES.get(id))).blob() : synthSong(title); }
      catch (e) { musicJobs.delete(id); updateSongUI(id); showToast(t("importFail")); return; }
      const rec = { id, title, artist, blob, mime: blob.type || "audio/wav", ts: Date.now() };
      await dbPut("music", rec);
      rec.url = URL.createObjectURL(blob);
      musicLib.set(id, rec);
      musicJobs.delete(id);
      updateSongUI(id);        // butonda ✓ çıkar
      renderMusic();           // Müziklerim'e ekle
      showToast(t("musicAdded"));
    }, DUR);
  }

  /* ---------- Video üretimi ve indirme → Videolarım ---------- */
  const VIDEO_MS = 6000;

  function createAudio(title) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    const ac = new AC();
    if (ac.resume) ac.resume();
    const dest = ac.createMediaStreamDestination();
    const master = ac.createGain();
    master.gain.value = 0.15;
    master.connect(dest);                       // hoparlöre bağlanmaz, sadece videoya kaydedilir
    const seed = hashStr(title);
    const t0 = ac.currentTime + 0.1;
    for (let k = 0; k < VIDEO_MS / (NOTE_STEP * 1000); k++) {
      const osc = ac.createOscillator();
      const env = ac.createGain();
      const s0 = t0 + k * NOTE_STEP;
      osc.type = "triangle";
      osc.frequency.value = noteAt(seed, k);
      env.gain.setValueAtTime(0.0001, s0);
      env.gain.exponentialRampToValueAtTime(1, s0 + 0.02);
      env.gain.exponentialRampToValueAtTime(0.0001, s0 + NOTE_STEP - 0.01);
      osc.connect(env);
      env.connect(master);
      osc.start(s0);
      osc.stop(s0 + NOTE_STEP);
    }
    return { ac, dest };
  }
  function pickMime() {
    if (!window.MediaRecorder) return null;
    const types = ["video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm", "video/mp4"];
    return types.find(ty => MediaRecorder.isTypeSupported(ty)) || null;
  }
  function generateVideo(title, artist, onProgress) {
    return new Promise(resolve => {
      const w = 640, h = 360;
      const canvas = document.createElement("canvas");
      canvas.width = w; canvas.height = h;
      const ctx = canvas.getContext("2d");
      const hue = hashStr(title + artist) % 360;
      const poster = posterFor(title, artist);
      const mime = pickMime();
      if (!mime || !canvas.captureStream) {          // tarayıcı desteklemiyorsa: sadece ilerleme
        const start = performance.now();
        (function tick() {
          const p = Math.min(1, (performance.now() - start) / VIDEO_MS);
          onProgress(p);
          if (p < 1) setTimeout(tick, 120);
          else resolve({ blob: null, mime: "", poster });
        })();
        return;
      }
      const stream = canvas.captureStream(30);
      let audio = null;
      try {
        audio = createAudio(title);
        if (audio) audio.dest.stream.getAudioTracks().forEach(track => stream.addTrack(track));
      } catch (e) { audio = null; }
      const rec = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: 1500000 });
      const chunks = [];
      rec.ondataavailable = e => { if (e.data && e.data.size) chunks.push(e.data); };
      rec.onstop = () => {
        if (audio) audio.ac.close().catch(() => {});
        const baseMime = mime.split(";")[0];
        resolve({ blob: new Blob(chunks, { type: baseMime }), mime: baseMime, poster });
      };
      rec.start(200);
      const start = performance.now();
      (function frame() {
        const elapsed = performance.now() - start;
        const p = Math.min(1, elapsed / VIDEO_MS);
        drawFrame(ctx, w, h, title, artist, hue, p, elapsed);
        onProgress(p);
        if (p < 1) requestAnimationFrame(frame);
        else rec.stop();
      })();
    });
  }
  function startVideoDownload(title, artist) {
    const id = songKey(title, artist);
    if (videoState(id) !== "idle") return;
    videoJobs.set(id, 0);
    updateSongUI(id);
    generateVideo(title, artist, p => {
      videoJobs.set(id, p);
      updateSongUI(id);
    }).then(async res => {
      const rec = { id, title, artist, blob: res.blob, mime: res.mime, poster: res.poster, ts: Date.now() };
      await dbPut("videos", rec);
      rec.url = res.blob ? URL.createObjectURL(res.blob) : "";
      videoLib.set(id, rec);
      videoJobs.delete(id);
      updateSongUI(id);        // butonda ✓ çıkar
      renderVideos();          // Videolarım'a ekle
      showToast(t("videoDownloaded"));
    });
  }

  function saveToDevice(rec) {
    if (!rec || !rec.url) return;
    const ext = rec.mime.indexOf("mp4") >= 0 ? "mp4" : "webm";
    const a = document.createElement("a");
    a.href = rec.url;
    a.download = (rec.artist + " - " + rec.title).replace(/[\\/:*?"<>|]/g, "") + "." + ext;
    document.body.appendChild(a);
    a.click();
    a.remove();
  }
  // Telefonun Videolar uygulaması: telefonda paylaşım menüsü ("Videoyu Kaydet"), bilgisayarda dosya indirme
  async function openInPhoneVideos(rec) {
    if (!rec || !rec.blob) { showToast(t("noVideoFile")); return; }
    const ext = rec.mime.indexOf("mp4") >= 0 ? "mp4" : "webm";
    const name = (rec.artist + " - " + rec.title).replace(/[\\/:*?"<>|]/g, "") + "." + ext;
    try {
      const file = new File([rec.blob], name, { type: rec.mime });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({ files: [file], title: rec.title });
        return;
      }
    } catch (e) { if (e && e.name === "AbortError") return; }
    saveToDevice(rec);
    showToast(t("savedToDevice"));
  }
  function youtubeUrl(title, artist) {
    return "https://www.youtube.com/results?search_query=" + encodeURIComponent(artist + " " + title + " official video");
  }
  function openYoutube(title, artist) {
    window.open(youtubeUrl(title, artist), "_blank", "noopener");
  }

  /* ---------- Çalma listesi ve beğenilenler ---------- */
  function savePlaylist() { try { localStorage.setItem("playlist", JSON.stringify(Array.from(playlist.values()))); } catch (e) {} }
  function saveLiked()    { try { localStorage.setItem("liked", JSON.stringify(Array.from(liked.values()))); } catch (e) {} }

  function togglePlaylist(title, artist) {
    const id = songKey(title, artist);
    if (playlist.has(id)) { playlist.delete(id); showToast(t("listRemoved")); }
    else { playlist.set(id, { id, title, artist }); showToast(t("listAdded")); }
    savePlaylist();
    updateSongUI(id);
    renderLists();
  }
  function toggleLike() {
    const { id, title, artist } = nowPlaying;
    if (liked.has(id)) { liked.delete(id); showToast(t("unliked")); }
    else { liked.set(id, { id, title, artist, ts: Date.now() }); showToast(t("liked")); }
    saveLiked();
    renderPlayerUI();
    renderFavs();
  }

  /* ---------- 6. AŞAMA: mini çalar + yukarı kayan tam ekran çalar ---------- */
  const miniEl = document.getElementById("mini-player");
  const miniCover = document.getElementById("mini-cover");
  const miniTitle = document.getElementById("mini-title");
  const miniArtist = document.getElementById("mini-artist");
  const miniPlay = document.getElementById("mini-play");
  const miniProg = document.getElementById("mini-progress");

  const fullEl = document.getElementById("fullplayer");
  const fpStage = document.getElementById("fp-stage");
  const fpCover = document.getElementById("fp-cover");           // fotoğraf kabı (kaydırınca o hareket eder)
  const fpCoverImg = document.getElementById("fp-cover-img");     // dönen daire fotoğraf
  const fpLyrics = document.getElementById("fp-lyrics");
  const lyricsText = document.getElementById("lyrics-text");
  const fpTitle = document.getElementById("fp-title");
  const fpArtist = document.getElementById("fp-artist");
  const fpMode = document.getElementById("fp-mode");
  const fpWave = document.getElementById("fp-wave");
  const fpSeek = document.getElementById("fp-seek");
  const fpCur = document.getElementById("fp-cur");
  const fpDur = document.getElementById("fp-dur");
  const fpPct = document.getElementById("fp-pct");
  const fpPlay = document.getElementById("fp-play");
  const fpLyricsBtn = document.getElementById("fp-lyrics-btn");
  const fpLike = document.getElementById("fp-like");
  const fpRepeat = document.getElementById("fp-repeat");

  let uiSongId = null, fpSeeking = false;

  function buildWave(id) {
    fpWave.innerHTML = "";
    const seed = hashStr(id);
    for (let i = 0; i < 48; i++) {
      const bar = document.createElement("i");
      const hgt = 0.25 + 0.75 * Math.abs(Math.sin(i * 0.55 + (seed % 7)) * Math.cos(i * 0.21 + (seed % 5)));
      bar.style.height = Math.round(hgt * 100) + "%";
      fpWave.appendChild(bar);
    }
  }
  function lyricsKey(id) { return "lyrics:" + id; }
  function loadLyrics() {
    lyricsText.placeholder = t("lyricsPlaceholder");
    let v = "";
    try { v = localStorage.getItem(lyricsKey(nowPlaying.id)) || ""; } catch (e) {}
    lyricsText.value = v;
  }

  function updateProgressUI() {
    const dur = (audioEl.duration && isFinite(audioEl.duration)) ? audioEl.duration : SONG_SECONDS;
    const cur = audioEl.dataset.id === nowPlaying.id ? (audioEl.currentTime || 0) : 0;
    const p = Math.min(1, cur / dur);
    miniProg.style.width = (p * 100) + "%";
    fpCur.textContent = fmtTime(cur);
    fpDur.textContent = fmtTime(dur);
    fpPct.textContent = Math.round(p * 100) + "%";
    if (!fpSeeking) {
      fpSeek.value = Math.round(p * 1000);
      fpSeek.style.setProperty("--p", (p * 100) + "%");
    }
    const bars = fpWave.children, on = Math.round(p * bars.length);
    for (let i = 0; i < bars.length; i++) bars[i].classList.toggle("on", i < on);
  }

  function renderPlayerUI() {
    const { id, title, artist, mode } = nowPlaying;
    const playing = !audioEl.paused;
    if (uiSongId !== id) {
      uiSongId = id;
      const cover = coverFor(title, artist);
      miniCover.src = cover;
      fpCoverImg.src = cover;
      miniTitle.textContent = title;
      miniArtist.textContent = artist;
      fpTitle.textContent = title;
      fpArtist.textContent = artist;
      buildWave(id);
      if (!fpLyrics.classList.contains("hidden")) loadLyrics();
    }
    fpMode.textContent = mode === "listen" ? t("listenOnly") : "";
    miniPlay.innerHTML = playing ? ICON_PAUSE : ICON_PLAY;
    fpPlay.innerHTML = playing ? ICON_PAUSE : ICON_PLAY;
    fullEl.classList.toggle("playing", playing);
    fpLike.classList.toggle("on", liked.has(id));
    fpRepeat.classList.toggle("on", repeatOn);
    updateProgressUI();
  }

  function openFull()  { fullEl.classList.add("show"); phoneEl.classList.add("fp-open"); startViz(); }
  function closeFull() { fullEl.classList.remove("show"); phoneEl.classList.remove("fp-open"); stopViz(); }

  /* ---------- Hareketli renkli daireler: şarkı çalarken içe ve dışa girip çıkar ---------- */
  const fpViz = document.getElementById("fp-viz");
  const vizCtx = fpViz.getContext("2d");
  let vizRaf = 0, lastNoteK = -1;
  const ripples = [];
  function startViz() { if (!vizRaf) vizRaf = requestAnimationFrame(vizFrame); }
  function stopViz() { cancelAnimationFrame(vizRaf); vizRaf = 0; }

  function vizFrame(now) {
    vizRaf = requestAnimationFrame(vizFrame);
    const W = fpViz.clientWidth, H = fpViz.clientHeight;
    if (!W || !H) return;
    const dpr = window.devicePixelRatio || 1;
    if (fpViz.width !== Math.round(W * dpr)) { fpViz.width = Math.round(W * dpr); fpViz.height = Math.round(H * dpr); }
    const c = vizCtx, TAU = Math.PI * 2;
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    c.clearRect(0, 0, W, H);
    const cx = W / 2, cy = H / 2, coverR = W * 0.24, maxR = W / 2 - 3;
    const time = now / 1000;

    // vuruş şiddeti: her nota bir vuruş; durunca hafifçe nefes alır
    const playing = !audioEl.paused && audioEl.dataset.id === nowPlaying.id;
    let env, pitch = 0;
    if (playing) {
      const tt = audioEl.currentTime % SONG_SECONDS;
      const k = Math.floor(tt / NOTE_STEP), local = tt - k * NOTE_STEP;
      env = Math.min(1, local / 0.02) * Math.exp(-local * 6);
      pitch = PITCHES.indexOf(noteAt(hashStr(nowPlaying.title), k));
      if (k !== lastNoteK) {                              // yeni nota: iki dalga halinde dışa yayılan halkalar
        lastNoteK = k;
        ripples.push({ born: time }, { born: time + 0.14 });
        if (ripples.length > 8) ripples.splice(0, ripples.length - 8);
      }
    } else {
      env = 0.14 + 0.1 * Math.sin(time * 1.6);
      lastNoteK = -1;
    }
    const shimmer = 0.5 + 0.5 * Math.sin(time * 9 + pitch);
    const level = 0.3 + 0.7 * env;
    const energy = Math.min(1, level + (playing ? 0.14 * shimmer : 0.03));

    // fotoğraf vuruşla birlikte hafifçe büyüyüp küçülür
    fpCover.style.scale = playing ? String(1 + 0.09 * env) : "1";

    // kırmızı parıltı (siyah zemin üzerinde)
    const glow = c.createRadialGradient(cx, cy, coverR * 0.8, cx, cy, maxR);
    glow.addColorStop(0, "rgba(225,29,46," + (0.3 + 0.32 * energy) + ")");
    glow.addColorStop(0.55, "rgba(120,0,16," + (0.12 + 0.16 * energy) + ")");
    glow.addColorStop(1, "rgba(0,0,0,0)");
    c.fillStyle = glow;
    c.beginPath(); c.arc(cx, cy, maxR, 0, TAU); c.fill();

    // dışa yayılan kırmızı halkalar
    for (let i = ripples.length - 1; i >= 0; i--) {
      const age = time - ripples[i].born;
      if (age < 0) continue;
      if (age > 1.2) { ripples.splice(i, 1); continue; }
      const r = coverR + 8 + (age / 1.2) * (maxR - coverR - 8);
      c.beginPath(); c.arc(cx, cy, r, 0, TAU);
      c.strokeStyle = "rgba(255,50,64," + ((1 - age / 1.2) * 0.6) + ")";
      c.lineWidth = 3 * (1 - age / 1.2) + 0.8;
      c.stroke();
    }

    // siyah halka ve kırmızı çerçeve (fotoğrafın çevresi)
    c.beginPath(); c.arc(cx, cy, coverR + 8, 0, TAU); c.fillStyle = "#000"; c.fill();
    c.beginPath(); c.arc(cx, cy, coverR + 8, 0, TAU);
    c.strokeStyle = "rgba(255,60,72," + (0.6 + 0.4 * energy) + ")"; c.lineWidth = 2 + 5 * energy; c.stroke();

    // 3. sıra (en dışta): içi boş kırmızı daireler, ters yönde döner
    const N3 = 28, R3 = coverR + 66;
    for (let i = 0; i < N3; i++) {
      const a = (i / N3) * TAU - time * 0.3;
      const wob = Math.sin(i * 1.1 + time * 3 + pitch);
      const rad = R3 + wob * 7 * level;
      c.beginPath();
      c.arc(cx + Math.cos(a) * rad, cy + Math.sin(a) * rad, 2.4 + level * 4 + (wob + 1) * 0.8, 0, TAU);
      c.strokeStyle = (i % 2 ? "hsl(352,95%,58%)" : "hsl(350,85%,38%)");
      c.lineWidth = 1.7;
      c.stroke();
    }
    // 2. sıra: siyah daireler, kırmızı çizgili; içe girerken dışa çıkar
    const N2 = 44, R2 = coverR + 45;
    for (let i = 0; i < N2; i++) {
      const a = (i / N2) * TAU + time * 0.35;
      const wob = Math.sin(i * 0.8 - time * 4.4);
      const rad = R2 - wob * 10 * level;
      const r = 2.6 + level * 4.2 + (wob + 1) * 0.6;
      c.beginPath(); c.arc(cx + Math.cos(a) * rad, cy + Math.sin(a) * rad, r, 0, TAU);
      c.fillStyle = "#000"; c.fill();
      c.strokeStyle = "hsl(" + (352 + 8 * Math.sin(i + time * 2)) + ",95%," + (46 + 14 * wob) + "%)"; c.lineWidth = 1.8; c.stroke();
    }
    // 1. sıra: dolu kırmızı daireler, koyu ve parlak kırmızı sırayla
    const N1 = 64, R1 = coverR + 22;
    for (let i = 0; i < N1; i++) {
      const a = (i / N1) * TAU + time * 0.55;
      const wob = Math.sin(i * 0.5 + time * 5 + pitch);
      const lv = level * (0.5 + 0.5 * wob);
      const rad = R1 + wob * 11 * level + lv * 7;
      c.beginPath(); c.arc(cx + Math.cos(a) * rad, cy + Math.sin(a) * rad, 2 + lv * 5, 0, TAU);
      c.fillStyle = (i % 2 ? "hsl(" + (354 + 6 * wob) + ",96%," + (52 + 12 * lv) + "%)" : "hsl(350,90%," + (26 + 12 * lv) + "%)");
      c.fill();
    }
  }

  // Yukarı kaydır / aşağı kaydır / dokun hareketleri (fare ve parmak)
  function attachSwipe(el, handlers) {
    let startY = null, startX = 0;
    el.addEventListener("pointerdown", e => {
      if (handlers.ignore && handlers.ignore(e.target)) return;
      startY = e.clientY; startX = e.clientX;
    });
    window.addEventListener("pointerup", e => {
      if (startY === null) return;
      const dy = e.clientY - startY, dx = Math.abs(e.clientX - startX);
      startY = null;
      if (dy < -30 && handlers.up) handlers.up();
      else if (dy > 30 && handlers.down) handlers.down();
      else if (Math.abs(dy) < 10 && dx < 10 && handlers.tap) handlers.tap();
    });
    window.addEventListener("pointercancel", () => { startY = null; });
  }
  attachSwipe(miniEl, { up: openFull, tap: openFull, ignore: target => !!target.closest("#mini-play") });
  attachSwipe(document.getElementById("fp-handle"), { down: closeFull, tap: closeFull });

  miniPlay.addEventListener("click", e => { e.stopPropagation(); togglePlay(); });
  fpPlay.addEventListener("click", togglePlay);

  fpLike.addEventListener("click", toggleLike);
  fpRepeat.addEventListener("click", () => {
    repeatOn = !repeatOn;
    audioEl.loop = repeatOn;
    renderPlayerUI();
    showToast(t(repeatOn ? "repeatOn" : "repeatOff"));
  });
  fpLyricsBtn.addEventListener("click", () => {
    const show = fpLyrics.classList.contains("hidden");
    fpLyrics.classList.toggle("hidden", !show);
    fpStage.classList.toggle("lyrics", show);
    fpLyricsBtn.classList.toggle("on", show);
    if (show) loadLyrics();
  });
  lyricsText.addEventListener("input", () => {
    try { localStorage.setItem(lyricsKey(nowPlaying.id), lyricsText.value); } catch (e) {}
  });

  // İlerleme: dalga formu, kaydırıcı ve zaman çizelgesi
  function seekTo(frac) {
    loadSong(nowPlaying.title, nowPlaying.artist);
    const dur = (audioEl.duration && isFinite(audioEl.duration)) ? audioEl.duration : SONG_SECONDS;
    audioEl.currentTime = Math.max(0, Math.min(1, frac)) * dur;
    updateProgressUI();
  }
  fpWave.addEventListener("click", e => {
    const r = fpWave.getBoundingClientRect();
    seekTo((e.clientX - r.left) / r.width);
  });
  fpSeek.addEventListener("input", () => {
    fpSeeking = true;
    fpSeek.style.setProperty("--p", (fpSeek.value / 10) + "%");
    seekTo(fpSeek.value / 1000);
  });
  fpSeek.addEventListener("change", () => { fpSeeking = false; });

  /* ---------- Sağa / sola kaydır: önceki - sonraki şarkı ---------- */
  function songOrder() {                       // sıra: üstteki şarkı, listedeki şarkılar, sonra kalan tüm şarkılar
    const seen = new Set(), order = [];
    const add = (title, artist) => {
      const id = songKey(title, artist);
      if (!seen.has(id) && !blocked.has(artist)) { seen.add(id); order.push([title, artist]); }
    };
    add(FEATURED[0], FEATURED[1]);
    feedEl.querySelectorAll(".feed-item.box-music").forEach(el => {
      add(el.querySelector(".item-title").textContent, el.dataset.artist);
    });
    SONGS.forEach(sg => add(sg[0], sg[1]));
    return order;
  }
  function stepSong(dir) {
    let order = activeQueue && activeQueue.length ? activeQueue : songOrder();   // liste çalıyorsa listede ilerle
    if (!order.some(sg => songKey(sg[0], sg[1]) === nowPlaying.id) && musicLib.has(nowPlaying.id))        // kendi eklediğin şarkı: Müziklerim'de ilerle
      order = Array.from(musicLib.values()).sort((a, b) => b.ts - a.ts).map(r => [r.title, r.artist]);
    const idx = order.findIndex(sg => songKey(sg[0], sg[1]) === nowPlaying.id);
    const next = idx < 0 ? (dir > 0 ? order[0] : order[order.length - 1])
                         : order[(idx + dir + order.length) % order.length];
    playSong(next[0], next[1], nowPlaying.mode === "listen" ? "listen" : "music");
  }

  let swipeBusy = false;
  let swipeJustHappened = false;
  function animateSwap(dir) {                  // dir: +1 sonraki (kapak sola çıkar), -1 önceki
    if (swipeBusy) return;
    swipeBusy = true;
    fpCover.style.transition = "transform 0.18s ease-in, opacity 0.18s";
    fpCover.style.transform = "translateX(" + (dir > 0 ? "-120%" : "120%") + ")";
    fpCover.style.opacity = "0";
    setTimeout(() => {
      stepSong(dir);                           // şarkıyı ve kapağı değiştir
      fpCover.style.transition = "none";
      fpCover.style.transform = "translateX(" + (dir > 0 ? "120%" : "-120%") + ")";
      void fpCover.offsetWidth;
      fpCover.style.transition = "transform 0.25s ease-out, opacity 0.25s";
      fpCover.style.transform = "";
      fpCover.style.opacity = "";
      setTimeout(() => { fpCover.style.transition = ""; swipeBusy = false; }, 270);
    }, 190);
  }
  document.addEventListener("dragstart", e => { if (e.target && e.target.tagName === "IMG") e.preventDefault(); });
  fpCover.draggable = false;
  (function attachHorizontalSwipe() {
    let sx = null, sy = 0, dx = 0, dragging = false;
    const ignore = target => !!target.closest("#fp-handle, .fp-seek, .fp-wave, textarea");     // düğmelerin üzerinden de kaydırılabilir
    fullEl.addEventListener("pointerdown", e => {
      if (swipeBusy || ignore(e.target)) return;
      sx = e.clientX; sy = e.clientY; dx = 0; dragging = false;
    });
    window.addEventListener("pointermove", e => {
      if (sx === null) return;
      dx = e.clientX - sx;
      if (!dragging && Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(e.clientY - sy)) dragging = true;
      if (dragging) {                          // kapak parmağı takip eder
        fpCover.style.transition = "none";
        fpCover.style.transform = "translateX(" + dx + "px) rotate(" + (dx / 30) + "deg)";
        fpCover.style.opacity = String(1 - Math.min(0.5, Math.abs(dx) / 400));
      }
    });
    const finish = () => {
      if (sx === null) return;
      const moved = dragging, d = dx;
      sx = null; dragging = false;
      if (!moved) return;
      swipeJustHappened = true;                                   // kaydırma sonrası yanlışlıkla düğmeye basılmasın
      setTimeout(() => { swipeJustHappened = false; }, 350);
      if (Math.abs(d) > 70) animateSwap(d < 0 ? 1 : -1);          // sola kaydır: sonraki, sağa kaydır: önceki
      else {
        fpCover.style.transition = "transform 0.2s, opacity 0.2s";
        fpCover.style.transform = "";
        fpCover.style.opacity = "";
        setTimeout(() => { fpCover.style.transition = ""; }, 220);
      }
    };
    window.addEventListener("pointerup", finish);
    window.addEventListener("pointercancel", finish);
  })();
  fullEl.addEventListener("click", e => { if (swipeJustHappened) { e.stopPropagation(); e.preventDefault(); } }, true);
  document.getElementById("fp-prev").addEventListener("click", () => animateSwap(-1));    // ‹ önceki şarkı
  document.getElementById("fp-next").addEventListener("click", () => animateSwap(1));     // › sonraki şarkı
  document.addEventListener("keydown", e => {   // bilgisayarda ← → tuşları da çalışır
    if (!fullEl.classList.contains("show") || e.target.tagName === "TEXTAREA") return;
    if (e.key === "ArrowRight") animateSwap(1);
    if (e.key === "ArrowLeft") animateSwap(-1);
  });

  /* ---------- Video alt sayfası ---------- */
  const vsEl = document.getElementById("video-sheet");

  function renderDlBtn(btnId, fillId, labelId, st, p, idleText, doneText) {
    const btn = document.getElementById(btnId);
    btn.classList.toggle("done", st === "done");
    btn.disabled = st !== "idle";
    document.getElementById(fillId).style.width = st === "job" ? pct(p) + "%" : "0%";
    document.getElementById(labelId).textContent =
      st === "done" ? doneText : st === "job" ? t("downloading") + " " + pct(p) + "%" : "↓  " + idleText;
  }
  function renderVideoSheet() {
    if (!vsSong) return;
    const { id, title, artist } = vsSong;
    document.getElementById("vs-title").textContent = title;
    document.getElementById("vs-artist").textContent = artist;
    const st = videoState(id);
    renderDlBtn("vs-download", "vs-fill", "vs-label", st, videoJobs.get(id), t("downloadVideo"), t("videoAdded"));
    document.getElementById("vs-mv").classList.toggle("hidden", st !== "done");
    document.getElementById("vs-phone").classList.toggle("hidden", st !== "done");
    const poster = document.getElementById("vs-poster");
    if (poster.dataset.id !== id) {
      poster.src = posterFor(title, artist);
      poster.dataset.id = id;
    }
  }
  function openVideoSheet(title, artist) {
    vsSong = { id: songKey(title, artist), title, artist };
    renderVideoSheet();
    vsEl.classList.add("show");
  }
  function closeVideoSheet() {
    vsEl.classList.remove("show");
    vsSong = null;
  }
  vsEl.addEventListener("click", e => { if (e.target === vsEl) closeVideoSheet(); });
  document.getElementById("vs-download").addEventListener("click", () => {
    if (vsSong) startVideoDownload(vsSong.title, vsSong.artist);
  });
  const ytFromSheet = () => { if (vsSong) openYoutube(vsSong.title, vsSong.artist); };
  document.getElementById("vs-youtube").addEventListener("click", ytFromSheet);
  document.getElementById("vs-thumb").addEventListener("click", ytFromSheet);
  document.getElementById("vs-mv").addEventListener("click", () => {
    const rec = vsSong && videoLib.get(vsSong.id);
    closeVideoSheet();
    selectTab("videos");
    if (rec) openPlayer(rec);
  });
  document.getElementById("vs-phone").addEventListener("click", () => {
    const rec = vsSong && videoLib.get(vsSong.id);
    if (rec) openInPhoneVideos(rec);
  });

  /* ---------- Video oynatıcı (MV'de izle) ---------- */
  const playerEl = document.getElementById("video-player");
  const playerVideo = document.getElementById("player-video");
  const playerPoster = document.getElementById("player-poster");
  let currentRec = null;

  function openPlayer(rec) {
    if (!rec) return;
    if (!audioEl.paused) audioEl.pause();            // video ile müzik üst üste çalmasın
    currentRec = rec;
    document.getElementById("player-title").textContent = rec.title;
    document.getElementById("player-artist").textContent = rec.artist;
    const hasFile = !!rec.url;
    playerVideo.style.display = hasFile ? "block" : "none";
    playerPoster.style.display = hasFile ? "none" : "block";
    if (hasFile) {
      playerVideo.poster = rec.poster;
      playerVideo.src = rec.url;
      playerVideo.play().catch(() => {});
    } else {
      playerPoster.src = rec.poster;
      showToast(t("noVideoFile"));
    }
    playerEl.classList.add("show");
  }
  // Tarayıcıda üretilen videolarda süre bilgisi eksik olur; zaman çubuğunun çalışması için süreyi hesaplat
  playerVideo.addEventListener("loadedmetadata", () => {
    if (playerVideo.duration === Infinity) {
      const done = () => {
        playerVideo.removeEventListener("timeupdate", done);
        playerVideo.currentTime = 0;
        playerVideo.play().catch(() => {});
      };
      playerVideo.addEventListener("timeupdate", done);
      playerVideo.currentTime = 1e101;
    }
  });
  function closePlayer() {
    playerVideo.pause();
    playerVideo.removeAttribute("src");
    playerVideo.load();
    playerEl.classList.remove("show");
  }
  document.getElementById("player-close").addEventListener("click", closePlayer);
  document.getElementById("player-save").addEventListener("click", () => openInPhoneVideos(currentRec));
  document.getElementById("player-youtube").addEventListener("click", () => {
    if (currentRec) openYoutube(currentRec.title, currentRec.artist);
  });

  /* ---------- Dialog, silme onayı ve geçmiş ---------- */
  const TRASH = '<svg viewBox="0 0 24 24"><path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v6M14 11v6"/></svg>';
  const fmt = (str, n) => str.replace("{n}", n);
  const KIND_KEY = { music: "kMusic", video: "kVideo", list: "kList", fav: "kFav" };
  let deletedHistory = [];

  const dialogEl = document.getElementById("dialog");
  function showDialog(opts) {
    document.getElementById("dialog-title").textContent = opts.title || "";
    const body = document.getElementById("dialog-body");
    body.innerHTML = "";
    if (typeof opts.body === "string") body.textContent = opts.body;
    else if (opts.body) body.appendChild(opts.body);
    body.classList.toggle("hidden", !opts.body);
    const box = document.getElementById("dialog-actions");
    box.innerHTML = "";
    const actions = opts.actions || [];
    box.classList.toggle("row", actions.length <= 2);
    actions.forEach(a => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "dlg-btn " + (a.kind || "");
      b.textContent = a.label;
      b.addEventListener("click", () => {
        const keepOpen = a.onClick ? a.onClick() === false : false;   // false dönerse dialog açık kalır
        if (!keepOpen) closeDialog();
      });
      box.appendChild(b);
    });
    dialogEl.classList.add("show");
  }
  function closeDialog() { dialogEl.classList.remove("show"); }
  dialogEl.addEventListener("click", e => { if (e.target === dialogEl) closeDialog(); });

  // Tek silme: "Sil" veya "İptal"
  function confirmDelete(name, onYes) {
    showDialog({
      title: t("deleteTitle"),
      body: fmt(t("deleteMsg"), name),
      actions: [{ label: t("cancel") }, { label: t("del"), kind: "danger", onClick: onYes }]
    });
  }
  function saveHistory() { try { localStorage.setItem("history", JSON.stringify(deletedHistory)); } catch (e) {} }
  function addHistory(kind, rec) {                 // silinenler geçmişe düşer
    deletedHistory.unshift({ id: rec.id, title: rec.title, artist: rec.artist, kind, ts: Date.now() });
    deletedHistory = deletedHistory.slice(0, 200);
    saveHistory();
    if (subpageKind === "history") renderSubpage();
  }

  // Sessiz silme (onay sormaz): tek silme ve toplu silme bunları kullanır
  async function removeMusic(rec)  { musicLib.delete(rec.id); await dbDelete("music", rec.id);  addHistory("music", rec); updateSongUI(rec.id); }
  async function removeVideo(rec)  { videoLib.delete(rec.id); await dbDelete("videos", rec.id); addHistory("video", rec); updateSongUI(rec.id); }
  async function removeListed(rec) { playlist.delete(rec.id); savePlaylist(); addHistory("list", rec); updateSongUI(rec.id); }
  async function removeLiked(rec)  { liked.delete(rec.id); saveLiked(); addHistory("fav", rec); }

  function deleteMusic(rec)  { confirmDelete(rec.title, async () => { await removeMusic(rec);  renderMusic();  showToast(t("deletedToast")); }); }
  function deleteVideo(rec)  { confirmDelete(rec.title, async () => { await removeVideo(rec);  renderVideos(); showToast(t("deletedToast")); }); }
  function deleteListed(rec) { confirmDelete(rec.title, async () => { await removeListed(rec); renderLists();  showToast(t("deletedToast")); }); }
  function deleteLiked(rec)  { confirmDelete(rec.title, async () => { await removeLiked(rec);  renderFavs(); renderPlayerUI(); showToast(t("deletedToast")); }); }

  /* ---------- Toplu silme: ⋮ → Tümünü sil → Hepsini işaretle → Hepsini sil / İptal ---------- */
  let selMode = null;                      // seçim modundaki panel adı
  const selected = new Set();
  const PANEL_DEF = {
    music:  { el: musicPanel,  items: () => Array.from(musicLib.values()), remove: removeMusic,  render: () => renderMusic() },
    videos: { el: videosPanel, items: () => Array.from(videoLib.values()), remove: removeVideo,  render: () => renderVideos() },
    lists:  { el: listsPanel,  items: () => Array.from(playlist.values()), remove: removeListed, render: () => renderLists() },
    favs:   { el: favsPanel,   items: () => Array.from(liked.values()),    remove: removeLiked,  render: () => renderFavs() }
  };
  const bars = {};
  const DOTS = '<svg viewBox="0 0 24 24"><circle cx="12" cy="5" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="12" cy="19" r="1.8"/></svg>';

  function closePanelMenus() { Object.keys(bars).forEach(n => bars[n].menu.classList.add("hidden")); }
  document.addEventListener("click", closePanelMenus);

  function updateBar(name) {
    const b = bars[name];
    if (!b) return;
    const sel = selMode === name;
    b.normal.classList.toggle("hidden", sel);
    b.select.classList.toggle("hidden", !sel);
    if (!sel) return;
    const total = PANEL_DEF[name].items().length;
    const n = selected.size;
    b.allBox.checked = total > 0 && n === total;
    b.count.textContent = fmt(t("selectedCount"), n);
    b.del.disabled = n === 0;
    b.del.textContent = (n === 0 || n === total) ? t("deleteAllBtn") : fmt(t("deleteSelected"), n);
  }
  function updateBars() { Object.keys(bars).forEach(updateBar); }

  function enterSelection(name) {
    if (!PANEL_DEF[name].items().length) { showToast(t("nothingToDelete")); return; }
    selMode = name;
    selected.clear();
    PANEL_DEF[name].render();
    updateBars();
  }
  function exitSelection() {
    const prev = selMode;
    selMode = null;
    selected.clear();
    if (prev) PANEL_DEF[prev].render();
    updateBars();
  }
  function togglePick(id, el) {
    if (selected.has(id)) selected.delete(id); else selected.add(id);
    el.classList.toggle("picked", selected.has(id));
    updateBar(selMode);
  }
  async function bulkDelete(name) {
    const def = PANEL_DEF[name];
    const recs = def.items().filter(r => selected.has(r.id));
    if (!recs.length) return;
    for (const rec of recs) await def.remove(rec);
    selMode = null;
    selected.clear();
    def.render();
    updateBars();
    if (name === "favs") renderPlayerUI();
    showToast(fmt(t("deletedMany"), recs.length));
  }

  function buildBars() {
    Object.keys(PANEL_DEF).forEach(name => {
      const bar = document.createElement("div");
      bar.className = "panel-bar";
      bar.innerHTML =
        '<div class="panel-bar-normal">' +
          '<button class="panel-more" type="button" aria-label="more">' + DOTS + '</button>' +
          '<div class="panel-menu hidden"><button type="button" class="pm-delete-all">' + TRASH + '<span data-i18n="deleteAll"></span></button></div>' +
        '</div>' +
        '<div class="panel-bar-select hidden">' +
          '<div class="sel-top"><label class="sel-all"><input type="checkbox" class="sel-all-box"><span data-i18n="selectAll"></span></label><span class="sel-count"></span></div>' +
          '<div class="sel-actions"><button type="button" class="sel-cancel" data-i18n="cancel"></button><button type="button" class="sel-delete"></button></div>' +
        '</div>';
      PANEL_DEF[name].el.insertBefore(bar, PANEL_DEF[name].el.firstChild);
      const q = sel => bar.querySelector(sel);
      bars[name] = { normal: q(".panel-bar-normal"), select: q(".panel-bar-select"), menu: q(".panel-menu"),
                     allBox: q(".sel-all-box"), count: q(".sel-count"), del: q(".sel-delete") };
      q(".panel-more").addEventListener("click", e => {
        e.stopPropagation();
        const wasHidden = bars[name].menu.classList.contains("hidden");
        closePanelMenus();
        bars[name].menu.classList.toggle("hidden", !wasHidden);
      });
      q(".pm-delete-all").addEventListener("click", e => { e.stopPropagation(); closePanelMenus(); enterSelection(name); });
      q(".sel-cancel").addEventListener("click", exitSelection);
      q(".sel-delete").addEventListener("click", () => bulkDelete(name));
      bars[name].allBox.addEventListener("change", () => {      // hepsini işaretle / işareti kaldır
        selected.clear();
        if (bars[name].allBox.checked) PANEL_DEF[name].items().forEach(r => selected.add(r.id));
        PANEL_DEF[name].render();
        updateBar(name);
      });
    });
  }

  /* ---------- Müziklerim / Videolarım / Listelerim / Favorilerim ---------- */
  // Satır: [ikon] [şarkı] [▶ çal] [🗑 sil]  (silme işareti en sağda). Seçim modunda başa onay kutusu gelir.
  function songRow(kind, rec, onDelete, panel) {
    const selecting = selMode === panel;
    const row = document.createElement("div");
    row.className = "song-row " + kind + (selecting ? " selecting" : "") + (selecting && selected.has(rec.id) ? " picked" : "");
    row.setAttribute("role", "button");
    row.tabIndex = 0;
    row.innerHTML =
      (selecting ? '<span class="chk">✓</span>' : '') +
      '<div class="item-icon">' + ICONS[kind === "music" ? "music" : "playlist"] + '</div>' +
      '<div class="song-text"><div class="t"></div><div class="a"></div></div>' +
      '<button class="row-btn play" type="button" aria-label="play">' + ICON_PLAY + '</button>' +
      '<button class="row-btn del" type="button" aria-label="delete">' + TRASH + '</button>';
    row.querySelector(".t").textContent = rec.title;
    row.querySelector(".a").textContent = rec.artist;
    row.querySelector(".play").addEventListener("click", e => { e.stopPropagation(); playSong(rec.title, rec.artist, "music"); });
    row.querySelector(".del").addEventListener("click", e => { e.stopPropagation(); onDelete(); });
    row.addEventListener("click", () => { if (selecting) togglePick(rec.id, row); else playSong(rec.title, rec.artist, "music"); });
    return row;
  }
  function renderMusic() {
    const list = Array.from(musicLib.values()).sort((a, b) => b.ts - a.ts);
    const box = document.getElementById("music-list");
    box.innerHTML = "";
    document.getElementById("music-empty").classList.toggle("hidden", list.length > 0);
    list.forEach(rec => box.appendChild(songRow("music", rec, () => deleteMusic(rec), "music")));
  }
  function renderLists() {
    const list = Array.from(playlist.values());
    const box = document.getElementById("lists-list");
    box.innerHTML = "";
    document.getElementById("lists-empty").classList.toggle("hidden", list.length > 0);
    list.forEach(rec => box.appendChild(songRow("list", rec, () => deleteListed(rec), "lists")));
  }
  function renderFavs() {
    const list = Array.from(liked.values());
    ["favs"].forEach(name => {
      const box = document.getElementById(name + "-list");
      box.innerHTML = "";
      document.getElementById(name + "-empty").classList.toggle("hidden", list.length > 0);
      list.forEach(rec => box.appendChild(songRow("music", rec, () => deleteLiked(rec), name)));
    });
  }
  function renderVideos() {
    const list = Array.from(videoLib.values()).sort((a, b) => b.ts - a.ts);
    const grid = document.getElementById("videos-grid");
    grid.innerHTML = "";
    document.getElementById("videos-empty").classList.toggle("hidden", list.length > 0);
    const selecting = selMode === "videos";
    list.forEach(rec => {
      const card = document.createElement("div");
      card.className = "video-card" + (selecting ? " selecting" : "") + (selecting && selected.has(rec.id) ? " picked" : "");
      card.setAttribute("role", "button");
      card.tabIndex = 0;
      card.innerHTML =
        '<div class="video-thumb">' + (selecting ? '<span class="chk">✓</span>' : '') +
        '<img alt=""><div class="play">▶</div><div class="check">✓</div></div>' +
        '<div class="video-info"><div class="txt"><div class="t"></div><div class="a"></div></div>' +
        '<button class="row-btn del" type="button" aria-label="delete">' + TRASH + '</button></div>';
      card.querySelector("img").src = rec.poster;
      card.querySelector(".t").textContent = rec.title;
      card.querySelector(".a").textContent = rec.artist;
      const open = () => { if (selecting) togglePick(rec.id, card); else openVideoSheet(rec.title, rec.artist); };
      card.addEventListener("click", open);
      card.addEventListener("keydown", e => { if (e.key === "Enter") open(); });
      card.querySelector(".del").addEventListener("click", e => { e.stopPropagation(); deleteVideo(rec); });
      grid.appendChild(card);
    });
  }
  buildBars();

  /* ---------- Akış ve üst satır (her satır tek şarkı, 4 bağlı kutu) ---------- */
  const songQueue = [];
  function nextSong() {
    let song;
    do {
      if (!songQueue.length) {
        const pool = SONGS.filter(x => x[0] !== FEATURED[0] && !blocked.has(x[1]));   // üst şarkı ve engellenenler hariç
        songQueue.push(...shuffle((pool.length ? pool : SONGS.filter(x => x[0] !== FEATURED[0])).slice()));
      }
      song = songQueue.pop();
    } while (blocked.has(song[1]) && blocked.size < 8);
    return song;
  }

  function onCellButton(type, title, artist) {
    if (type === "music") startMusicDownload(title, artist);
    else if (type === "video") startVideoDownload(title, artist);
    else if (type === "listen") {
      const id = songKey(title, artist);
      if (nowPlaying.id === id && nowPlaying.mode === "listen") togglePlay();
      else playSong(title, artist, "listen");
    } else togglePlaylist(title, artist);
  }
  function onCellBody(type, title, artist) {
    if (type === "video") openVideoSheet(title, artist);          // video: indir / MV / telefon / YouTube
    else if (type === "playlist") selectTab("lists");
    else playSong(title, artist, type);                           // müzik / dinle: çalar, mini çalar görünür
  }

  function buildCell(type, title, artist) {
    const id = songKey(title, artist);
    const el = document.createElement("div");
    el.className = "feed-item " + TYPE_CLASS[type];
    el.setAttribute("role", "button");
    el.tabIndex = 0;
    el.setAttribute("aria-label", t(TYPE_TITLE[type]) + ": " + title);
    el.dataset.artist = artist;
    if (blocked.has(artist)) el.classList.add("hidden");
    el.innerHTML =
      '<div class="item-icon">' + ICONS[type] + '</div>' +
      '<div class="item-text"><div class="item-title"></div><div class="item-sub"></div></div>' +
      '<button class="item-btn" type="button"></button>';
    el.querySelector(".item-title").textContent = title;
    el.querySelector(".item-sub").textContent = artist;
    const btn = el.querySelector(".item-btn");
    register(id, type, btn);
    refreshBtn({ btn, type }, id);
    btn.addEventListener("click", e => { e.stopPropagation(); onCellButton(type, title, artist); });
    el.addEventListener("click", () => onCellBody(type, title, artist));
    el.addEventListener("keydown", e => { if (e.key === "Enter") onCellBody(type, title, artist); });
    return el;
  }
  function addFeedItems(count) {
    const rows = Math.ceil(count / TYPES.length);
    for (let r = 0; r < rows; r++) {
      const [title, artist] = nextSong();
      TYPES.forEach(type => feedEl.appendChild(buildCell(type, title, artist)));
    }
  }
  mvList.addEventListener("scroll", () => {      // sonsuz kaydırma
    if (mvList.scrollTop + mvList.clientHeight >= mvList.scrollHeight - 250) addFeedItems(16);
  });

  // Üstteki 4 kutu: sabit şarkı, kendi durumu var; alttaki indirmeler bunu etkilemez
  const topId = songKey(FEATURED[0], FEATURED[1]);
  TYPES.forEach(type => {
    const box = document.getElementById("box-" + type);
    const btn = document.getElementById("top-btn-" + type);
    register(topId, type, btn);
    refreshBtn({ btn, type }, topId);
    box.addEventListener("click", () => onCellBody(type, FEATURED[0], FEATURED[1]));
    box.addEventListener("keydown", e => { if (e.key === "Enter") onCellBody(type, FEATURED[0], FEATURED[1]); });
    btn.addEventListener("click", e => { e.stopPropagation(); onCellButton(type, FEATURED[0], FEATURED[1]); });
  });
  document.querySelectorAll(".top-sub").forEach(el => { el.textContent = FEATURED[0]; });

  /* ---------- Üç nokta menüsü: geçmiş, uyku, reklam, paylaş, engellenenler, oy, geri bildirim, e-posta, hakkında ---------- */
  const SUPPORT_EMAIL = "destek@example.com";      // kendi e-posta adresinle değiştir
  const subEl = document.getElementById("subpage");
  const subTitle = document.getElementById("subpage-title");
  const subActionWrap = document.getElementById("subpage-action-wrap");
  const subAction = document.getElementById("subpage-action");
  const subBody = document.getElementById("subpage-body");
  const blocked = new Set();
  let subpageKind = null;
  let sleepEnd = null;

  function fmtDate(ts) {
    try { return new Date(ts).toLocaleString(currentLang, { dateStyle: "short", timeStyle: "short" }); }
    catch (e) { return new Date(ts).toLocaleString(); }
  }

  /* Geçmiş ve Engellenenler sayfası */
  function infoRow(iconKey) {
    const row = document.createElement("div");
    row.className = "song-row hist";
    row.innerHTML = '<div class="item-icon">' + ICONS[iconKey] + '</div><div class="song-text"><div class="t"></div><div class="a"></div></div>';
    return row;
  }
  function renderSubpage() {
    if (!subpageKind) return;
    if (subpageKind === "membership") { renderMembershipPage(); return; }
    if (subpageKind.startsWith("pl:")) { renderPlaylistPage(); return; }
    subActionWrap.classList.remove("hidden");
    subBody.innerHTML = "";
    if (subpageKind === "history") {
      subTitle.textContent = t("historyTitle");
      subAction.textContent = t("clearHistory");          // en üstte: tüm geçmişi sil
      subAction.className = "";
      deletedHistory.forEach(h => {
        const row = infoRow(h.kind === "video" ? "video" : h.kind === "list" ? "playlist" : "music");
        row.querySelector(".t").textContent = h.title;
        row.querySelector(".a").textContent = h.artist + " · " + t(KIND_KEY[h.kind]);
        const d = document.createElement("div");
        d.className = "hist-date";
        d.textContent = fmtDate(h.ts);
        row.appendChild(d);
        subBody.appendChild(row);
      });
      if (!deletedHistory.length) {
        const e = document.createElement("div");
        e.className = "videos-empty";
        e.textContent = t("noHistory");
        subBody.appendChild(e);
      }
    } else {
      subTitle.textContent = t("blockedTitle");
      subAction.textContent = t("blockArtist") + ": " + nowPlaying.artist;
      subAction.className = "neutral";
      Array.from(blocked).forEach(artist => {
        const row = infoRow("listen");
        row.querySelector(".t").textContent = artist;
        row.querySelector(".a").textContent = "";
        const b = document.createElement("button");
        b.type = "button";
        b.className = "row-btn text";
        b.textContent = t("unblock");
        b.addEventListener("click", () => unblockArtist(artist));
        row.appendChild(b);
        subBody.appendChild(row);
      });
      if (!blocked.size) {
        const e = document.createElement("div");
        e.className = "videos-empty";
        e.textContent = t("noBlocked");
        subBody.appendChild(e);
      }
    }
  }
  function openSubpage(kind) { subpageKind = kind; subBody.classList.toggle("mem", kind === "membership"); renderSubpage(); subEl.classList.add("show"); }
  function closeSubpage() { subEl.classList.remove("show"); subpageKind = null; }
  document.getElementById("subpage-back").addEventListener("click", closeSubpage);
  subAction.addEventListener("click", () => {
    if (subpageKind === "history") {
      deletedHistory = [];                                   // geçmişin içindekilerin hepsini siler
      saveHistory();
      renderSubpage();
      showToast(t("historyCleared"));
    } else if (subpageKind === "blocked") {
      blockArtist(nowPlaying.artist);
    } else if (subpageKind && subpageKind.startsWith("pl:")) {
      const pl = CURATED.find(x => "pl:" + x.id === subpageKind);
      if (pl) playQueue(plSongs(pl), 0);                  // Tümünü çal
    }
  });

  /* Engelleme */
  function saveBlocked() { try { localStorage.setItem("blocked", JSON.stringify(Array.from(blocked))); } catch (e) {} }
  function ensureFeedFilled() {
    let guard = 0;
    while (mvList.clientHeight && mvList.scrollHeight <= mvList.clientHeight + 300 && guard++ < 10) addFeedItems(16);
  }
  function applyBlocked() {
    document.querySelectorAll("#mv-feed .feed-item").forEach(el => {
      el.classList.toggle("hidden", blocked.has(el.dataset.artist));
    });
    ensureFeedFilled();
  }
  function blockArtist(artist) {
    blocked.add(artist);
    saveBlocked();
    if (nowPlaying.artist === artist && !audioEl.paused) audioEl.pause();
    applyBlocked();
    renderSubpage();
    showToast(fmt(t("blockedToast"), artist));
  }
  function unblockArtist(artist) {
    blocked.delete(artist);
    saveBlocked();
    applyBlocked();
    renderSubpage();
    showToast(t("unblockedToast"));
  }

  /* Uyku zamanlayıcısı */
  const miniSleep = document.getElementById("mini-sleep");
  function updateSleepUI() {
    if (sleepEnd) {
      miniSleep.textContent = "⏲ " + fmtTime(Math.max(0, (sleepEnd - Date.now()) / 1000));
      miniSleep.classList.remove("hidden");
    } else miniSleep.classList.add("hidden");
  }
  setInterval(() => {
    if (sleepEnd && Date.now() >= sleepEnd) {
      sleepEnd = null;
      audioEl.pause();                                 // süre bitince müzik kapanır
      showToast(t("sleepDone"));
    }
    updateSleepUI();
  }, 1000);
  function setSleep(min) {
    sleepEnd = min ? Date.now() + min * 60000 : null;
    updateSleepUI();
    showToast(min ? fmt(t("sleepSet"), min) : t("sleepOffToast"));
  }
  function openSleepDialog() {
    const actions = [1, 5, 15, 30, 60].map(m => ({ label: fmt(t("sleepMin"), m), onClick: () => setSleep(m) }));
    actions.push({ label: t("sleepOff"), kind: "danger", onClick: () => setSleep(0) });
    actions.push({ label: t("cancel") });
    showDialog({ title: t("sleepTitle"), actions });
  }

  /* Reklamları kaldır: haftalık ücretli abonelik (deneme sürümü: gerçek ödeme alınmaz) */
  const ADS_PRICE_WEEKLY = 29.99;                       // haftalık ücret (₺)
  const WEEK_MS = 7 * 24 * 3600 * 1000;
  let adsSub = null;                                    // {started, until, renew, charges}
  const priceText = () => new Intl.NumberFormat("tr-TR", { style: "currency", currency: "TRY" }).format(ADS_PRICE_WEEKLY);
  const fmtv = (str, vars) => str.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m));
  const isAdFree = () => (!!adsSub && adsSub.until > Date.now()) || isPremium();
  const dateText = ts => { try { return new Date(ts).toLocaleDateString(currentLang, { day: "numeric", month: "long", year: "numeric" }); } catch (e) { return new Date(ts).toLocaleDateString(); } };

  function saveAds() {
    try {
      if (adsSub) localStorage.setItem("adsSub", JSON.stringify(adsSub));
      else localStorage.removeItem("adsSub");
    } catch (e) {}
  }
  function updateAdsUI() {
    const free = isAdFree();
    document.getElementById("ads-check").classList.toggle("hidden", !free);
    document.getElementById("ad-banner").classList.toggle("hidden", free);     // reklam alanı abonelikle kalkar
  }
  function checkAdsSub() {                              // süre dolduysa: yenileme açıksa her hafta yenile, kapalıysa reklamlar geri gelir
    if (adsSub && adsSub.until <= Date.now()) {
      if (adsSub.renew) {
        while (adsSub.until <= Date.now()) { adsSub.until += WEEK_MS; adsSub.charges++; }
        saveAds();
        showToast(fmtv(t("adsRenewed"), { price: priceText() }));
      } else {
        adsSub = null;
        saveAds();
      }
    }
    updateAdsUI();
  }
  setInterval(checkAdsSub, 60000);

  function openAdsPayment() {                           // 2. adım: ödeme onayı
    showDialog({
      title: t("adsPayTitle"),
      body: fmtv(t("adsPayBody"), { price: priceText() }),
      actions: [{ label: t("cancel") }, { label: t("adsPayConfirm"), onClick: () => {
        const now = Date.now();
        adsSub = { started: now, until: now + WEEK_MS, renew: true, charges: 1 };
        saveAds();
        updateAdsUI();
        showToast(fmtv(t("adsStarted"), { price: priceText() }));
      } }]
    });
  }
  function openAdsStatus() {                            // abonelik aktifken: bitiş tarihi ve iptal
    const renewTxt = adsSub.renew ? fmtv(t("adsRenewOn"), { price: priceText() }) : t("adsRenewOff");
    showDialog({
      title: t("menuAds"),
      body: fmtv(t("adsActiveBody"), { date: dateText(adsSub.until), renew: renewTxt }),
      actions: [{ label: t("ok") }, adsSub.renew
        ? { label: t("adsCancelSub"), kind: "danger", onClick: () => {
            adsSub.renew = false; saveAds();
            showToast(fmtv(t("adsCancelled"), { date: dateText(adsSub.until) }));
          } }
        : { label: t("adsResume"), onClick: () => { adsSub.renew = true; saveAds(); showToast(t("adsResumed")); } }]
    });
  }
  function openAdsDialog() {
    checkAdsSub();
    if (isAdFree()) { openAdsStatus(); return; }
    showDialog({
      title: t("menuAds"),
      body: fmtv(t("adsPitch"), { price: priceText() }),
      actions: [{ label: t("cancel") }, { label: fmtv(t("adsBuy"), { price: priceText() }), onClick: () => { setTimeout(openAdsPayment, 150); } }]
    });
  }
  document.getElementById("ad-remove").addEventListener("click", () => openSubpage("membership"));   // reklamdaki Kaldır: üyelik sayfası

  /* Paylaş */
  async function shareCurrent() {
    const { title, artist } = nowPlaying;
    const text = title + " — " + artist;
    const url = youtubeUrl(title, artist);
    try {
      if (navigator.share) { await navigator.share({ title, text, url }); return; }
    } catch (e) { if (e && e.name === "AbortError") return; }
    try { await navigator.clipboard.writeText(text + " " + url); showToast(t("copied")); }
    catch (e) { showToast(url); }
  }

  /* Oy ver (yıldız): kullanıcı 1-5 arası seçer */
  const STAR_SVG = '<svg viewBox="0 0 24 24"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4 6.1 20.5l1.2-6.5L2.5 9.4l6.6-.9z"/></svg>';
  function updateRateBadge() {
    let n = 0;
    try { n = parseInt(localStorage.getItem("rating") || "0", 10) || 0; } catch (e) {}
    const b = document.getElementById("rate-badge");
    b.textContent = n ? "★ " + n : "";
    b.classList.toggle("hidden", !n);
  }
  function openRateDialog() {
    let rating = 0;                                   // 0 = henüz seçilmedi
    try { rating = parseInt(localStorage.getItem("rating") || "0", 10) || 0; } catch (e) {}
    const wrap = document.createElement("div");
    const prompt = document.createElement("div");
    prompt.className = "rate-prompt";
    prompt.textContent = t("ratePrompt");
    const stars = document.createElement("div");
    stars.className = "stars";
    const value = document.createElement("div");
    value.className = "rate-value";
    const btns = [];
    const paint = n => {
      btns.forEach((b, i) => b.classList.toggle("on", i < n));
      value.textContent = rating ? fmt(t("rateValue"), rating) : t("rateNone");
    };
    for (let i = 1; i <= 5; i++) {                    // en fazla 5 yıldız
      const b = document.createElement("button");
      b.type = "button";
      b.innerHTML = STAR_SVG;
      b.setAttribute("aria-label", i + " / 5");
      b.addEventListener("click", () => { rating = i; paint(rating); });
      b.addEventListener("mouseenter", () => paint(i));
      b.addEventListener("mouseleave", () => paint(rating));
      stars.appendChild(b);
      btns.push(b);
    }
    paint(rating);
    wrap.appendChild(prompt);
    wrap.appendChild(stars);
    wrap.appendChild(value);
    showDialog({
      title: t("rateTitle"),
      body: wrap,
      actions: [{ label: t("cancel") }, { label: t("rateSend"), onClick: () => {
        if (!rating) { showToast(t("rateChoose")); return false; }       // yıldız seçmeden gönderilmez
        try { localStorage.setItem("rating", String(rating)); } catch (e) {}
        updateRateBadge();
        showToast(fmt(t("rateThanks"), rating));
      } }]
    });
  }

  /* Geri bildirim */
  function openFeedbackDialog() {
    const ta = document.createElement("textarea");
    ta.placeholder = t("feedbackPlaceholder");
    showDialog({
      title: t("feedbackTitle"),
      body: ta,
      actions: [{ label: t("cancel") }, { label: t("feedbackSend"), onClick: () => {
        const text = ta.value.trim();
        if (!text) { ta.focus(); return false; }       // boşsa dialog açık kalır
        try {
          const all = JSON.parse(localStorage.getItem("feedback") || "[]");
          all.push({ text, ts: Date.now() });
          localStorage.setItem("feedback", JSON.stringify(all));
        } catch (e) {}
        showToast(t("feedbackThanks"));
      } }]
    });
    setTimeout(() => ta.focus(), 50);
  }

  /* E-posta gönder / Hakkında */
  function sendEmail() {
    location.href = "mailto:" + SUPPORT_EMAIL + "?subject=" + encodeURIComponent(t("emailSubject"));
  }
  function openAboutDialog() {
    showDialog({ title: t("aboutTitle"), body: t("aboutBody"), actions: [{ label: t("ok") }] });
  }

  document.getElementById("menu-history").addEventListener("click", () => openSubpage("history"));
  document.getElementById("menu-sleep").addEventListener("click", openSleepDialog);
  document.getElementById("menu-ads").addEventListener("click", openAdsDialog);
  document.getElementById("menu-share").addEventListener("click", shareCurrent);
  document.getElementById("menu-blocked").addEventListener("click", () => openSubpage("blocked"));
  document.getElementById("menu-rate").addEventListener("click", openRateDialog);
  document.getElementById("menu-feedback").addEventListener("click", openFeedbackDialog);
  document.getElementById("menu-email").addEventListener("click", sendEmail);
  document.getElementById("menu-about").addEventListener("click", openAboutDialog);

  /* ================= POPÜLER · HAZIR LİSTELER · EN ÇOK DİNLEDİKLERİM · ÜYELİK ================= */
  const popularPanel   = document.getElementById("popular-panel");
  const playlistsPanel = document.getElementById("playlists-panel");
  const topPanel       = document.getElementById("top-panel");
  let activeQueue = null;                                   // çalan liste (sıradaki / önceki şarkı buna göre)

  const POP_ORDER = ["Gökyüzü Haritası", "Çiçek Mevsimi", "Sonsuz Yaz", "Işıklar Sönerken", "Dağ Yolu", "Neon Geceler",
    "Kıyıda", "Ilık Rüzgâr", "Eve Dönüş", "Uyanış", "Yeniden Başla", "Gülümse Biraz", "Yağmurdan Sonra", "Şehrin Işıkları", "Bulutların Üstü",
    "Yarına Doğru", "Gece Yarısı Treni", "Pencere Kenarı", "Mavi Sokaklar", "Kayıp Zaman", "Taş Plak",
    "Sabahın İlk Işığı", "Sessiz Dalgalar", "Altın Saatler", "Kırmızı Ufuk", "Uzak Limanlar", "Eski Bir Şarkı",
    "Rüzgârın Sesi", "Dönüş Yolu", "Son Durak", "Hafif Bir Esinti"];
  const POPULAR = POP_ORDER.map(ti => SONGS.find(sg => sg[0] === ti)).filter(Boolean);
  const CURATED = [
    { id: "world",     key: "plWorld",     titles: ["Gökyüzü Haritası", "Çiçek Mevsimi", "Sonsuz Yaz", "Işıklar Sönerken", "Dağ Yolu", "Ilık Rüzgâr", "Eve Dönüş", "Kıyıda"] },
    { id: "turkish",   key: "plTurkish",   titles: ["Gülümse Biraz", "Yağmurdan Sonra", "Şehrin Işıkları", "Bulutların Üstü", "Sessiz Dalgalar", "Altın Saatler", "Dönüş Yolu"] },
    { id: "rock",      key: "plRock",      titles: ["Neon Geceler", "Uyanış", "Yarına Doğru", "Gece Yarısı Treni", "Mavi Sokaklar", "Kayıp Zaman", "Taş Plak"] },
    { id: "nostalgia", key: "plNostalgia", titles: ["Kırmızı Ufuk", "Uzak Limanlar", "Son Durak", "Hafif Bir Esinti", "Yeniden Başla", "Uyanış", "Kıyıda"] },
    { id: "chill",     key: "plChill",     titles: ["Eski Bir Şarkı", "Rüzgârın Sesi", "Pencere Kenarı", "Sonsuz Yaz", "Eve Dönüş", "Yeniden Başla", "Bulutların Üstü"] },
    { id: "night",     key: "plNight",     titles: ["Gökyüzü Haritası", "Sabahın İlk Işığı", "Rüzgârın Sesi", "Yarına Doğru", "Uyanış"] }
  ];

  /* ---- Gerçek müzik kataloğu (2/2): popüler sırası ve hazır listeler ---- */
  if (MV_CAT.length) {
    POPULAR.length = 0; POPULAR.push(...SONGS);               // popüler sırası = katalog sırası
    const groups = new Map();
    MV_CAT.forEach(c => { if (c.list) { if (!groups.has(c.list)) groups.set(c.list, []); groups.get(c.list).push(c.title); } });
    const KEYS = ["plWorld", "plTurkish", "plRock", "plNostalgia", "plChill", "plNight"];   // kapak renkleri
    CURATED.length = 0;
    if (!groups.size) groups.set("MV", MV_CAT.map(c => c.title));
    Array.from(groups).forEach(([name, titles], i) => CURATED.push({ id: "c" + i, key: KEYS[i % KEYS.length], name, titles }));
  }

  const plSongs = pl => pl.titles.map(ti => SONGS.find(sg => sg[0] === ti)).filter(Boolean);

  // Liste çal: sıradaki ve önceki şarkı bu listede ilerler, şarkı bitince sıradaki başlar
  function playQueue(list, index) {
    activeQueue = list.slice();
    playSong(list[index][0], list[index][1], "music");
  }
  audioEl.addEventListener("ended", () => { if (activeQueue && !repeatOn) stepSong(1); });

  // Şarkı satırı: [sıra] [kapak] [şarkı] [▶] [YouTube] [+ listem]
  function trackRow(sg, opts) {
    opts = opts || {};
    const title = sg[0], artist = sg[1], id = songKey(title, artist);
    const row = document.createElement("div");
    row.className = "song-row track";
    row.setAttribute("role", "button");
    row.tabIndex = 0;
    row.innerHTML =
      (opts.rank ? '<span class="rank">' + opts.rank + '</span>' : '') +
      '<img class="trk-cover" alt="">' +
      '<div class="song-text"><div class="t"></div><div class="a"></div></div>' +
      (opts.trend ? '<span class="trk-trend ' + opts.trendCls + '">' + opts.trend + '</span>' : '') +
      (opts.right ? '<span class="trk-count"></span>' : '') +
      (opts.yt ? '<button class="row-btn yt" type="button" aria-label="YouTube">' + ICONS.video + '</button>' : '') +
      '<button class="row-btn play" type="button" aria-label="play">' + ICON_PLAY + '</button>' +
      '<button class="row-btn add" type="button" aria-label="playlist"></button>';
    row.querySelector(".trk-cover").src = coverFor(title, artist);
    row.querySelector(".t").textContent = title;
    row.querySelector(".a").textContent = artist;
    if (opts.right) row.querySelector(".trk-count").textContent = opts.right;
    const play = () => (opts.onPlay ? opts.onPlay() : playSong(title, artist, "music"));
    row.querySelector(".play").addEventListener("click", e => { e.stopPropagation(); play(); });
    row.addEventListener("click", play);
    if (opts.yt) row.querySelector(".yt").addEventListener("click", e => { e.stopPropagation(); openYoutube(title, artist); });
    const add = row.querySelector(".add");
    register(id, "playlist", add);
    refreshBtn({ btn: add, type: "playlist" }, id);
    add.addEventListener("click", e => { e.stopPropagation(); togglePlaylist(title, artist); });
    return row;
  }

  /* ---------- Popüler müzikler ---------- */
  function renderPopular() {
    pruneRegistry();
    const box = document.getElementById("popular-list");
    box.innerHTML = "";
    POPULAR.forEach((sg, i) => {
      box.appendChild(trackRow(sg, { rank: i + 1, onPlay: () => playQueue(POPULAR, i) }));
    });
  }

  /* ---------- En çok dinlediklerim ---------- */
  let plays = {};                                            // id -> {count, title, artist}
  function loadPlays() { try { plays = JSON.parse(localStorage.getItem("plays") || "{}"); } catch (e) { plays = {}; } }
  function countPlay(title, artist) {
    const id = songKey(title, artist);
    if (!plays[id]) plays[id] = { count: 0, title, artist };
    plays[id].count++;
    try { localStorage.setItem("plays", JSON.stringify(plays)); } catch (e) {}
    renderTop();
  }
  function renderTop() {
    pruneRegistry();
    const list = Object.keys(plays).map(id => plays[id]).sort((a, b) => b.count - a.count).slice(0, 20);
    const box = document.getElementById("top-list");
    box.innerHTML = "";
    document.getElementById("top-empty").classList.toggle("hidden", list.length > 0);
    const songs = list.map(r => [r.title, r.artist]);
    list.forEach((r, i) => box.appendChild(trackRow([r.title, r.artist], {
      rank: i + 1, right: fmt(t("playsCount"), r.count), onPlay: () => playQueue(songs, i)
    })));
  }

  /* ---------- Hazır çalma listeleri ---------- */
  const plCoverCache = new Map();
  function playlistCover(key) {
    const cacheKey = key + currentLang;
    if (!plCoverCache.has(cacheKey)) {
      const S = 360, c = document.createElement("canvas");
      c.width = S; c.height = S;
      const ctx = c.getContext("2d");
      const hue = hashStr(key) % 360;
      const g = ctx.createLinearGradient(0, 0, S, S);
      g.addColorStop(0, "hsl(" + hue + ",70%,42%)");
      g.addColorStop(1, "hsl(" + ((hue + 55) % 360) + ",75%,16%)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, S, S);
      ctx.fillStyle = "rgba(255,255,255,0.16)";
      for (let i = 0; i < 9; i++) {                           // ses çubukları deseni
        const h = 40 + ((hashStr(key + i) % 120));
        ctx.fillRect(24 + i * 36, S - 96 - h, 22, h);
      }
      ctx.fillStyle = "#fff";
      ctx.textAlign = "center";
      fitFont(ctx, t(key), S - 40, 34, "bold");
      ctx.fillText(t(key), S / 2, S - 40);
      plCoverCache.set(cacheKey, c.toDataURL("image/jpeg", 0.82));
    }
    return plCoverCache.get(cacheKey);
  }
  function renderPlaylists() {
    const grid = document.getElementById("playlists-grid");
    grid.innerHTML = "";
    CURATED.forEach(pl => {
      const card = document.createElement("div");
      card.className = "pl-card";
      card.setAttribute("role", "button");
      card.tabIndex = 0;
      card.innerHTML = '<img alt=""><div class="pl-info"><div class="t"></div><div class="a"></div></div>';
      card.querySelector("img").src = playlistCover(pl.key);
      card.querySelector(".t").textContent = (pl.name || t(pl.key));
      card.querySelector(".a").textContent = fmt(t("songCount"), pl.titles.length);
      const open = () => openSubpage("pl:" + pl.id);
      card.addEventListener("click", open);
      card.addEventListener("keydown", e => { if (e.key === "Enter") open(); });
      grid.appendChild(card);
    });
  }
  function renderPlaylistPage() {
    const pl = CURATED.find(x => "pl:" + x.id === subpageKind);
    if (!pl) return;
    const songs = plSongs(pl);
    subActionWrap.classList.remove("hidden");
    subTitle.textContent = (pl.name || t(pl.key));
    subAction.textContent = t("playAll");
    subAction.className = "neutral";
    subBody.innerHTML = "";
    pruneRegistry();
    songs.forEach((sg, i) => subBody.appendChild(trackRow(sg, { rank: i + 1, yt: true, onPlay: () => playQueue(songs, i) })));
  }

  /* ---------- Üyelik: bireysel, öğrenci, aile, evli çiftler ---------- */
  const PLAN_KEY = { individual: "memIndividual", student: "memStudent", family: "memFamily", couple: "memCouple" };
  const PLAN_DESC = { individual: "memIndividualDesc", student: "memStudentDesc", family: "memFamilyDesc", couple: "memCoupleDesc" };
  const PRICE_TABLE = {                                     // örnek fiyatlar (aylık): gerçek fiyatları sen belirlersin
    TR: { cur: "TRY", individual: 89.99, student: 44.99, family: 139.99, couple: 114.99 },
    US: { cur: "USD", individual: 9.99,  student: 4.99,  family: 15.99,  couple: 12.99 },
    GB: { cur: "GBP", individual: 10.99, student: 5.99,  family: 17.99,  couple: 14.99 },
    DE: { cur: "EUR", individual: 10.99, student: 5.49,  family: 17.99,  couple: 14.99 },
    ES: { cur: "EUR", individual: 10.99, student: 5.49,  family: 17.99,  couple: 14.99 },
    FR: { cur: "EUR", individual: 10.99, student: 5.49,  family: 17.99,  couple: 14.99 },
    BR: { cur: "BRL", individual: 21.9,  student: 11.9,  family: 34.9,   couple: 28.9 },
    IN: { cur: "INR", individual: 119,   student: 59,    family: 179,    couple: 149 },
    JP: { cur: "JPY", individual: 1080,  student: 580,   family: 1680,   couple: 1380 },
    MX: { cur: "MXN", individual: 129,   student: 69,    family: 199,    couple: 169 }
  };
  const MONTH_MS = 30 * 24 * 3600 * 1000;
  let membership = null;                                    // {plan, region, price, cur, started, until, renew}
  let memRegion = "US";

  function detectRegion() {
    try { if (Intl.DateTimeFormat().resolvedOptions().timeZone === "Europe/Istanbul") return "TR"; } catch (e) {}
    const m = (navigator.language || "").match(/-([A-Za-z]{2})$/);
    const r = m ? m[1].toUpperCase() : "";
    if (PRICE_TABLE[r]) return r;
    return { tr: "TR", de: "DE", es: "ES" }[currentLang] || "US";
  }
  const fmtMoney = (amount, cur) => {
    const digits = (cur === "JPY" || cur === "INR") ? 0 : 2;
    try { return new Intl.NumberFormat(currentLang, { style: "currency", currency: cur, minimumFractionDigits: digits, maximumFractionDigits: digits }).format(amount); }
    catch (e) { return amount + " " + cur; }
  };
  function regionName(code) {
    try { return new Intl.DisplayNames([currentLang], { type: "region" }).of(code); } catch (e) { return code; }
  }
  function isPremium() { return !!membership && membership.until > Date.now(); }
  function saveMembership() {
    try { if (membership) localStorage.setItem("membership", JSON.stringify(membership)); else localStorage.removeItem("membership"); } catch (e) {}
  }
  function updateMemBadge() { document.getElementById("mem-badge").classList.toggle("hidden", !isPremium()); }
  function checkMembership() {                              // süre dolduysa: yenileme açıksa her ay yenile, kapalıysa bitir
    if (membership && membership.until <= Date.now()) {
      if (membership.renew) {
        while (membership.until <= Date.now()) membership.until += MONTH_MS;
        saveMembership();
        showToast(fmtv(t("memRenewed"), { price: fmtMoney(membership.price, membership.cur) }));
      } else { membership = null; saveMembership(); }
    }
    updateAdsUI();
    updateMemBadge();
    if (subpageKind === "membership") renderSubpage();
  }
  function loadMembership() {
    try { membership = JSON.parse(localStorage.getItem("membership") || "null"); } catch (e) { membership = null; }
    let saved = null;
    try { saved = localStorage.getItem("memRegion"); } catch (e) {}
    memRegion = (saved && PRICE_TABLE[saved]) ? saved : detectRegion();
    checkMembership();
  }
  setInterval(checkMembership, 60000);

  function activatePlan(plan) {
    const row = PRICE_TABLE[memRegion], now = Date.now();
    membership = { plan, region: memRegion, price: row[plan], cur: row.cur, started: now, until: now + MONTH_MS, renew: true };
    saveMembership();
    updateAdsUI();
    updateMemBadge();
    showToast(fmtv(t("memStarted"), { plan: t(PLAN_KEY[plan]) }));
    renderSubpage();
  }
  function confirmPayment(plan) {                           // ödeme onayı (deneme: gerçek ödeme alınmaz)
    const row = PRICE_TABLE[memRegion];
    showDialog({
      title: t("memPayTitle"),
      body: fmtv(t("memPayBody"), { plan: t(PLAN_KEY[plan]), price: fmtMoney(row[plan], row.cur) }),
      actions: [{ label: t("cancel") }, { label: t("memPayConfirm"), onClick: () => activatePlan(plan) }]
    });
  }
  function startPurchase(plan) {
    if (plan === "student") {                               // öğrenci doğrulaması (deneme)
      showDialog({
        title: t("memStudentTitle"), body: t("memStudentBody"),
        actions: [{ label: t("cancel") }, { label: t("memVerified"), onClick: () => { setTimeout(() => confirmPayment(plan), 150); } }]
      });
    } else confirmPayment(plan);
  }

  function renderMembershipPage() {
    subTitle.textContent = t("memTitle");
    subActionWrap.classList.add("hidden");
    subBody.innerHTML = "";
    const row = PRICE_TABLE[memRegion];

    const note = document.createElement("div");
    note.className = "mem-note";
    note.textContent = isPremium() ? "" : t("memFreeNote");
    if (isPremium()) {                                      // aktif üyelik kartı
      const st = document.createElement("div");
      st.className = "plan-card current status";
      st.innerHTML = '<div class="plan-name"><span></span><span class="plan-price"></span></div><div class="plan-desc"></div><div class="mem-actions"></div>';
      st.querySelector(".plan-name span").textContent = t("memActiveTitle") + " · " + t(PLAN_KEY[membership.plan]);
      st.querySelector(".plan-price").textContent = fmtv(t("memPerMonth"), { price: fmtMoney(membership.price, membership.cur) });
      st.querySelector(".plan-desc").textContent = fmtv(t("memEnds"), { date: dateText(membership.until) }) + "\n" +
        (membership.renew ? fmtv(t("memRenews"), { price: fmtMoney(membership.price, membership.cur) }) : t("memNoRenew"));
      const b = document.createElement("button");
      b.type = "button";
      b.className = "plan-btn ghost";
      b.textContent = membership.renew ? t("memCancel") : t("memResume");
      b.addEventListener("click", () => {
        membership.renew = !membership.renew;
        saveMembership();
        showToast(membership.renew ? t("memResumed") : fmtv(t("memCancelled"), { date: dateText(membership.until) }));
        renderSubpage();
      });
      st.querySelector(".mem-actions").appendChild(b);
      subBody.appendChild(st);
    } else subBody.appendChild(note);

    const reg = document.createElement("div");              // ülke / para birimi
    reg.className = "mem-region";
    const lbl = document.createElement("span");
    lbl.textContent = t("memRegion");
    const sel = document.createElement("select");
    Object.keys(PRICE_TABLE).forEach(code => {
      const o = document.createElement("option");
      o.value = code;
      o.textContent = regionName(code) + " (" + PRICE_TABLE[code].cur + ")";
      if (code === memRegion) o.selected = true;
      sel.appendChild(o);
    });
    sel.addEventListener("change", () => {
      memRegion = sel.value;
      try { localStorage.setItem("memRegion", memRegion); } catch (e) {}
      renderSubpage();
    });
    reg.appendChild(lbl);
    reg.appendChild(sel);
    subBody.appendChild(reg);

    ["individual", "student", "family", "couple"].forEach(plan => {
      const card = document.createElement("div");
      const current = isPremium() && membership.plan === plan;
      card.className = "plan-card" + (current ? " current" : "");
      card.innerHTML = '<div class="plan-name"><span></span><span class="plan-price"></span></div><div class="plan-desc"></div><button class="plan-btn" type="button"></button>';
      card.querySelector(".plan-name span").textContent = t(PLAN_KEY[plan]);
      card.querySelector(".plan-price").textContent = fmtv(t("memPerMonth"), { price: fmtMoney(row[plan], row.cur) });
      card.querySelector(".plan-desc").textContent = t(PLAN_DESC[plan]);
      const btn = card.querySelector(".plan-btn");
      btn.textContent = current ? t("memCurrent") : (isPremium() ? t("memSwitch") : t("memStart"));
      btn.disabled = current;
      btn.addEventListener("click", () => startPurchase(plan));
      subBody.appendChild(card);
    });

    const adsOnly = document.createElement("button");       // sadece reklamsız (haftalık)
    adsOnly.type = "button";
    adsOnly.className = "mem-link";
    adsOnly.textContent = t("memAdsOnly");
    adsOnly.addEventListener("click", openAdsDialog);
    subBody.appendChild(adsOnly);
    const demo = document.createElement("div");
    demo.className = "mem-note";
    demo.textContent = t("memDemoNote");
    subBody.appendChild(demo);
  }
  document.getElementById("menu-membership").addEventListener("click", () => openSubpage("membership"));

  /* ================= MÜZİK TANIMA (başka bir telefondan çalan müziği dinle) ================= */
  const recogEl = document.getElementById("recog");
  const recogBars = document.getElementById("recog-bars");
  for (let i = 0; i < 28; i++) recogBars.appendChild(document.createElement("i"));
  const recogLevels = new Array(28).fill(0);
  let recogSession = null;                                   // etkin dinleme oturumu
  let recogSong = null;                                      // bulunan şarkı

  const pitchClass = f => ((Math.round(12 * Math.log2(f / 261.6256)) % 12) + 12) % 12;     // nota sınıfı (oktavdan bağımsız)
  const songPcCache = new Map();
  function songPcs(sg) {
    const id = songKey(sg[0], sg[1]);
    if (!songPcCache.has(id)) {
      const seed = hashStr(sg[0]);
      const n = Math.ceil(SONG_SECONDS / NOTE_STEP) + 2;
      songPcCache.set(id, Array.from({ length: n }, (_, k) => pitchClass(noteAt(seed, k))));
    }
    return songPcCache.get(id);
  }

  // Duyulan nota dizisini kataloğa karşı kaydırarak karşılaştır; en iyi eşleşmeyi bul
  function identifyPitches(frames) {
    const valid = frames.filter(f => f.pc !== null);
    if (valid.length < 14) return null;
    const LAG = 0.085;
    let best = { score: 0, song: null }, second = 0;
    SONGS.forEach(sg => {
      const pcs = songPcs(sg);
      let top = 0;
      for (let tau = 0; tau < SONG_SECONDS; tau += 0.05) {
        let hit = 0;
        for (let i = 0; i < valid.length; i++) {
          const tt = (((tau + valid[i].t - LAG) % SONG_SECONDS) + SONG_SECONDS) % SONG_SECONDS;
          if (pcs[Math.floor(tt / NOTE_STEP)] === valid[i].pc) hit++;
        }
        const sc = hit / valid.length;
        if (sc > top) top = sc;
      }
      if (top > best.score) { second = best.score; best = { score: top, song: sg }; }
      else if (top > second) second = top;
    });
    return { song: best.song, score: best.score, margin: best.score - second, ok: best.score >= 0.6 && best.score - second >= 0.12 };
  }

  function stopRecognition() {
    if (!recogSession) return;
    clearInterval(recogSession.timer);
    try { recogSession.stream.getTracks().forEach(tr => tr.stop()); } catch (e) {}
    try { recogSession.ctx.close(); } catch (e) {}
    recogSession = null;
  }
  function openRecognition() {
    recogEl.classList.add("show");
    startRecognition();
  }
  function closeRecognition() {
    stopRecognition();
    recogEl.classList.remove("show");
  }
  function showRecognizeState(state) {
    recogEl.dataset.state = state;
    document.getElementById("recog-status").textContent = state === "notfound" ? t("recogNotFound") : t("recogListening");
    document.getElementById("recog-hint").textContent = state === "notfound" ? t("recogDemo") : t("recogHint");
  }
  function showRecognized(sg) {
    recogSong = sg;
    const id = songKey(sg[0], sg[1]);
    recogEl.dataset.state = "result";
    document.getElementById("recog-cover").src = coverFor(sg[0], sg[1]);
    document.getElementById("recog-found").textContent = t("recogFound");
    document.getElementById("recog-song").textContent = sg[0];
    document.getElementById("recog-artist").textContent = sg[1];
    document.getElementById("recog-add").textContent = playlist.has(id) ? "✓  " + t("recogAddList") : "+  " + t("recogAddList");
  }

  async function startRecognition() {
    stopRecognition();
    showRecognizeState("listening");
    recogLevels.fill(0);
    if (!(await ensureMicAccess())) { closeRecognition(); return; }         // izin / cihaz sorunlarını anlatır
    let stream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } });
    } catch (err) { closeRecognition(); micHelp("micHelpDenied"); return; }
    const AC = window.AudioContext || window.webkitAudioContext;
    const ctx = new AC();
    try { await ctx.resume(); } catch (e) {}
    const an = ctx.createAnalyser();
    an.fftSize = 8192;
    an.smoothingTimeConstant = 0;
    ctx.createMediaStreamSource(stream).connect(an);
    const spec = new Float32Array(an.frequencyBinCount), wave = new Uint8Array(an.fftSize);
    const binHz = ctx.sampleRate / an.fftSize;
    const lo = Math.floor(240 / binHz), hi = Math.ceil(720 / binHz);
    const frames = [];
    const t0 = performance.now();
    let tick = 0;
    const session = { stream, ctx, timer: null };
    recogSession = session;

    const finish = result => {
      if (recogSession !== session) return;
      stopRecognition();
      if (result && result.ok) showRecognized(result.song);
      else showRecognizeState("notfound");
    };
    session.timer = setInterval(() => {
      const t = (performance.now() - t0) / 1000;
      an.getFloatFrequencyData(spec);
      an.getByteTimeDomainData(wave);
      let sum = 0, n = 0;
      for (let i = 0; i < wave.length; i += 8) { const v = (wave[i] - 128) / 128; sum += v * v; n++; }
      recogLevels.push(Math.sqrt(sum / n)); recogLevels.shift();
      const bars = recogBars.children;
      for (let i = 0; i < bars.length; i++) bars[i].style.height = (6 + Math.min(1, recogLevels[i] * 6) * 54) + "px";
      // 240-720 Hz arasındaki en güçlü tepe = çalan nota
      let pk = lo, mean = 0;
      for (let i = lo; i <= hi; i++) { mean += spec[i]; if (spec[i] > spec[pk]) pk = i; }
      mean /= (hi - lo + 1);
      let pc = null;
      if (spec[pk] > -85 && spec[pk] - mean > 18) {
        const a = spec[pk - 1], b = spec[pk], c = spec[pk + 1];
        const d = (a - c) / (2 * (a - 2 * b + c) || 1);                       // parabolik ara değer
        pc = pitchClass((pk + (isFinite(d) ? d : 0)) * binHz);
      }
      frames.push({ t, pc });
      if (++tick % 10 === 0 && t >= 3) {                                       // her saniye dene, bulunca hemen göster
        const r = identifyPitches(frames);
        if (r && r.ok && r.score >= 0.7) finish(r);
      }
      if (t >= 10) finish(identifyPitches(frames));                            // 10 sn sonunda son karar
    }, 100);
  }

  micBtn.addEventListener("click", openRecognition);
  document.getElementById("recog-close").addEventListener("click", closeRecognition);
  document.getElementById("recog-retry").addEventListener("click", startRecognition);
  document.getElementById("recog-voice").addEventListener("click", () => { closeRecognition(); startVoiceSearch(); });
  document.getElementById("recog-play").addEventListener("click", () => {
    if (!recogSong) return;
    closeRecognition();
    playSong(recogSong[0], recogSong[1], "music");
  });
  document.getElementById("recog-add").addEventListener("click", () => {
    if (!recogSong) return;
    togglePlaylist(recogSong[0], recogSong[1]);
    const id = songKey(recogSong[0], recogSong[1]);
    document.getElementById("recog-add").textContent = playlist.has(id) ? "✓  " + t("recogAddList") : "+  " + t("recogAddList");
  });
  document.getElementById("recog-yt").addEventListener("click", () => { if (recogSong) openYoutube(recogSong[0], recogSong[1]); });

  /* ---------- Başlangıçta kayıtlı müzik, video, liste ve beğenileri yükle ---------- */
  async function loadLibrary() {
    const [musics, videos] = await Promise.all([dbAll("music"), dbAll("videos")]);
    musics.forEach(r => { r.url = r.blob ? URL.createObjectURL(r.blob) : ""; musicLib.set(r.id, r); });
    videos.forEach(r => { r.url = r.blob ? URL.createObjectURL(r.blob) : ""; videoLib.set(r.id, r); });
    try { JSON.parse(localStorage.getItem("playlist") || "[]").forEach(r => playlist.set(r.id, r)); } catch (e) {}
    try { JSON.parse(localStorage.getItem("liked") || "[]").forEach(r => liked.set(r.id, r)); } catch (e) {}
    try { deletedHistory = JSON.parse(localStorage.getItem("history") || "[]"); } catch (e) { deletedHistory = []; }
    try { JSON.parse(localStorage.getItem("blocked") || "[]").forEach(a => blocked.add(a)); } catch (e) {}
    try { adsSub = JSON.parse(localStorage.getItem("adsSub") || "null"); } catch (e) { adsSub = null; }
    renderMusic(); renderVideos(); renderLists(); renderFavs();
    refreshAll();
    applyBlocked(); loadPlays(); loadMembership(); renderPopular(); renderPlaylists(); renderTop(); checkAdsSub(); updateRateBadge();
    renderPlayerUI();
  }
  renderPlayerUI();

  // Başlangıç
  applyLanguage(currentLang);
  renderTab();
  loadLibrary();
  refreshForm();


  /* =====================================================================
     YÜKLENEBİLİR UYGULAMA (PWA): oturumu hatırla, yükle düğmesi, çevrimdışı çalışma
     ===================================================================== */
  // 1) Daha önce giriş yapıldıysa dil ve giriş ekranlarını atla
  (function resumeSession() {
    if (DEMO || FORCE_LANGUAGE) return;
    let user = null, lang = null;
    try { user = JSON.parse(localStorage.getItem("user") || "null"); lang = localStorage.getItem("selectedLanguage"); } catch (e) {}
    if (!user || !lang || !I18N[lang]) return;
    applyLanguage(lang);
    screens.language.classList.add("instant");
    screens.main.classList.add("instant");
    screens.language.classList.remove("active");
    enterMain(user.firstName || "");
    setTimeout(() => { screens.language.classList.remove("instant"); screens.main.classList.remove("instant"); }, 80);
  })();

  // 2) "Uygulamayı Yükle" (Chrome, Edge, Android) ve iPhone/iPad için yönerge
  let deferredInstall = null;
  const isStandalone = () => window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
  const isIOS = () => /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  function updateInstallUI() {
    const show = !isStandalone() && (!!deferredInstall || isIOS());
    document.getElementById("menu-install").classList.toggle("hidden", !show);
    document.getElementById("install-btn").classList.toggle("hidden", !show);
  }
  async function installApp() {
    if (deferredInstall) {
      deferredInstall.prompt();
      try { await deferredInstall.userChoice; } catch (e) {}
      deferredInstall = null;
      updateInstallUI();
    } else {
      showDialog({ title: t("installApp"), body: t("installIosBody"), actions: [{ label: t("ok") }] });
    }
  }
  window.addEventListener("beforeinstallprompt", e => { e.preventDefault(); deferredInstall = e; updateInstallUI(); });
  window.addEventListener("appinstalled", () => { deferredInstall = null; updateInstallUI(); showToast(t("installDone")); });
  document.getElementById("menu-install").addEventListener("click", installApp);
  document.getElementById("install-btn").addEventListener("click", installApp);
  updateInstallUI();

  // 3) Servis çalışanı: uygulama çevrimdışı da açılır (yalnızca http/https üzerinde)
  if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) {
    const registerSW = () => navigator.serviceWorker.register("sw.js").catch(err => console.warn("Service worker kaydedilemedi:", err));
    if (document.readyState === "complete") registerSW(); else window.addEventListener("load", registerSW);
  }

  document.getElementById("fp-close").addEventListener("click", closeFull);      // masaüstünde oynatıcıyı kapat

  /* ---- Gizlilik politikası ve verileri silme ---- */
  document.getElementById("menu-privacy").addEventListener("click", () => window.open("privacy.html", "_blank", "noopener"));
  document.getElementById("menu-delete").addEventListener("click", () => {
    showDialog({ title: t("deleteDataTitle"), body: t("deleteDataBody"), actions: [
      { label: t("cancel") },
      { label: t("deleteDataDo"), kind: "danger", onClick: async () => {
        let me = null; try { me = JSON.parse(localStorage.getItem("user") || "null"); } catch (e) {}
        if (FB_ON && me && me.provider === "firebase") {                 // sunucudaki hesap ve kayıt da silinir
          try { await fbDeleteAccount(); } catch (e) { showToast("⚠ " + fbError(e)); return; }
        }
        try { localStorage.clear(); sessionStorage.clear(); } catch (e) {}
        try {
          const dbs = indexedDB.databases ? await indexedDB.databases() : [{ name: "musicapp-db" }];
          await Promise.all(dbs.map(d => new Promise(r => { const q = indexedDB.deleteDatabase(d.name); q.onsuccess = q.onerror = q.onblocked = () => r(); })));
        } catch (e) {}
        try { const ks = await caches.keys(); await Promise.all(ks.map(k => caches.delete(k))); } catch (e) {}
        location.href = location.pathname;
      } }
    ] });
  });

  /* ---- Kendi müziğini ekle (ses dosyası seç, cihazda saklanır) ---- */
  const musicFile = document.getElementById("music-file");
  musicFile.addEventListener("change", async () => {
    const files = Array.from(musicFile.files || []).filter(f => /^audio\//.test(f.type) || /\.(mp3|m4a|aac|wav|ogg|oga|opus|flac|weba)$/i.test(f.name));
    musicFile.value = "";
    if (!files.length) { showToast(t("importNone")); return; }
    const artist = t("myMusicArtist");
    let added = 0, failed = 0;
    for (const f of files) {
      const base = f.name.replace(/\.[^.]+$/, "").replace(/_+/g, " ").trim() || "Untitled";
      let ttl = base, n = 2;
      while (musicLib.has(songKey(ttl, artist))) ttl = base + " (" + n++ + ")";
      const rec = { id: songKey(ttl, artist), title: ttl, artist, blob: f, mime: f.type || "audio/mpeg", ts: Date.now() + added, own: true };
      try { await dbPut("music", rec); } catch (e) { failed++; continue; }
      rec.url = URL.createObjectURL(f);
      musicLib.set(rec.id, rec);
      added++;
    }
    renderMusic();
    if (added) showToast(t("importDone").replace("{n}", added)); else if (failed) showToast(t("importFail"));
  });

  /* =====================================================================
     Firebase (isteğe bağlı): firebase-config.js doluysa hesaplar sunucuda saklanır
     ===================================================================== */
  const FB_CFG = window.MV_FIREBASE || {};
  const FB_ON = !!(FB_CFG.apiKey && FB_CFG.projectId) && /^https?:$/.test(location.protocol);
  const FB_BASE = "https://www.gstatic.com/firebasejs/10.14.1/";
  let fbLib = null;
  async function fbInit() {
    if (fbLib) return fbLib;
    const [app, auth, fs] = await Promise.all([import(FB_BASE + "firebase-app.js"), import(FB_BASE + "firebase-auth.js"), import(FB_BASE + "firebase-firestore.js")]);
    const a = app.initializeApp(FB_CFG);
    fbLib = { auth: auth.getAuth(a), db: fs.getFirestore(a), A: auth, F: fs };
    return fbLib;
  }
  function fbError(e) {
    const c = (e && e.code) || "";
    if (c.includes("email-already-in-use")) return t("fbEmailUsed");
    if (/invalid-credential|wrong-password|user-not-found|invalid-email/.test(c)) return t("fbWrongCreds");
    if (c.includes("requires-recent-login")) return t("fbRecentLogin");
    if (c.includes("network") || e instanceof TypeError) return t("fbNetwork");
    return t("fbGeneric");
  }
  async function fbRegister(u) {
    const L = await fbInit();
    const email = u.email.trim().toLowerCase();
    const cred = await L.A.createUserWithEmailAndPassword(L.auth, email, u.password);
    await L.F.setDoc(L.F.doc(L.db, "users", cred.user.uid), { firstName: u.firstName, lastName: u.lastName, email, createdAt: L.F.serverTimestamp() });
    return cred.user.uid;
  }
  async function fbLogin(email, password) {
    const L = await fbInit();
    email = email.trim().toLowerCase();
    const cred = await L.A.signInWithEmailAndPassword(L.auth, email, password);
    const snap = await L.F.getDoc(L.F.doc(L.db, "users", cred.user.uid));
    const d = snap.exists() ? snap.data() : {};
    return { uid: cred.user.uid, firstName: d.firstName || email.split("@")[0], lastName: d.lastName || "", email, provider: "firebase" };
  }
  async function fbDeleteAccount() {
    const L = await fbInit();
    if (L.auth.authStateReady) await L.auth.authStateReady();
    const u = L.auth.currentUser;
    if (!u) { const err = new Error("no-user"); err.code = "auth/requires-recent-login"; throw err; }
    await L.F.deleteDoc(L.F.doc(L.db, "users", u.uid));
    await L.A.deleteUser(u);
  }
  function openLogin() {
    const box = document.createElement("div");
    box.className = "login-form";
    const em = document.createElement("input"); em.type = "email"; em.autocomplete = "email"; em.placeholder = t("loginEmail");
    const pw = document.createElement("input"); pw.type = "password"; pw.autocomplete = "current-password"; pw.placeholder = t("loginPass");
    box.append(em, pw);
    const go = () => {
      if (!em.value.trim() || !pw.value) { showToast(t("fillAll")); return; }
      showToast(t("fbWait"));
      fbLogin(em.value, pw.value)
        .then(u => { try { localStorage.setItem("user", JSON.stringify(u)); } catch (e) {} closeDialog(); enterMain(u.firstName); })
        .catch(err => showToast("⚠ " + fbError(err)));
    };
    pw.addEventListener("keydown", e => { if (e.key === "Enter") go(); });
    showDialog({ title: t("loginTitle"), body: box, actions: [{ label: t("cancel") }, { label: t("loginBtn"), kind: "primary", onClick: () => { go(); return false; } }] });
  }
  document.getElementById("login-link").classList.toggle("hidden", !FB_ON);
  document.getElementById("login-link").addEventListener("click", openLogin);
