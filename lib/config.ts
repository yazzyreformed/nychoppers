/* ═══════════════════════════════════════════════════════════════
   NEW YORK CHOPPERS — SITE CONFIG
   Kimlik: agent-dosyalari/kimlik.md (KİLİTLİ)
   Her section component CONFIG'i buradan okur.
═══════════════════════════════════════════════════════════════ */
const CONFIG = {

  /* ─── Global ─── */
  marka:    "New York Choppers",
  slogan:   "New York usulü chopped sandwich — Have a Choppers.",
  sehir:    "Ankara",
  telefon:  "0312 427 27 06",
  whatsapp: "903124272706",
  adres:    "Güvenevler, Güvenlik Cd. No:70/A, Çankaya / Ankara",
  saat:     "Her gün 12:00 – 22:00",
  instagram: "https://instagram.com/ny.choppers",
  googleMapsUrl:   "https://maps.app.goo.gl/4cYcDNPWztTpUfNN7",
  googleMapsEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3060.939013596347!2d32.8533624!3d39.8979977!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14d34f4a1e87d70f%3A0xd6dd15a931d76754!2sNY%20Choppers!5e0!3m2!1str!2str!4v1784836775711!5m2!1str!2str",
  email:    "",
  ctaLink:  "https://maps.app.goo.gl/4cYcDNPWztTpUfNN7",
  ctaMetin: "Yol Tarifi",

  navLinks: [
    { label: "Anasayfa",   href: "/" },
    { label: "Menümüz",    href: "/menu" },
    { label: "Hakkımızda", href: "/hakkimizda" },
    { label: "İletişim",   href: "/iletisim" },
  ],

  /* ─── Hero ── (kompozisyon S3'te; afiş elementleri şeffaf PNG olarak) ── */
  hero: {
    baslik:  "Have a\nChoppers.",
    altMetin: "New York · Ankara",
    buton:   "Menüyü Keşfet",
    gorseller: [] as string[],
    placeholderRenkler: ["#e1decc", "#d8d4c0", "#e6e2d2"],
  },

  /* ─── Karşılama ─── */
  karsilama: {
    etiket:  "Hikayemiz",
    baslik:  "Bir teknik değil,\nbir _kültür_.",
    vurgu:   "kültür.",
    metin:   "New York'un köşe bodega'larında doğdu: et, soğan, peynir üst üste dizilmez — birlikte doğranır, karışır, çıtır susamlı hero'nun içine öyle dolar. Şimdi Türkiye'de ilk kez Ankara'da. Sipariş gelir, chop başlar.",
    donguRenkler: [
      "#2b2320", "#76120c", "#054467", "#3a2a1c",
      "#2b2320", "#054467", "#76120c", "#241e18",
    ],
  },

  /* ─── Müşteri Yorumları — kaynak: config/temiz_yorumlar.json (Google 4.2 / 100) ─── */
  musteriYorumlari: {
    googleOrtalaması: 4.2,
    yorumSayisi: 100,
    googleYorumUrl: "https://maps.app.goo.gl/4cYcDNPWztTpUfNN7",
    yorumlar: [
      { isim: "Yigit Tarci", sure: "2 ay önce", puan: 5, yorum: "Ankara'da uzun zamandır böyle başarılı bir yer görmemiştim. Dekorasyon, temizlik, kalite seviyesi gerçekten üst düzey. Sandwichler aşırı lezzetli ama içini o kadar doldurmuşlar ki bitirirken zorlandım 😂 Bir kere deneyen tekrar gelir." },
      { isim: "Bahar Nivbagheri", sure: "1 hafta önce", puan: 5, yorum: "Hayatımda yediğim en iyi sandviç, artık başka hiçbir yerde sandviç yemem. Mutlaka denenmeli." },
      { isim: "Aybige E.", sure: "4 gün önce", puan: 5, yorum: "Sandviç konusunda Ankara'daki favorilerim arasına girdi. Özellikle Louisiana Chicken tek kelimeyle efsaneydi; sosunun lezzeti tam kıvamındaydı. Mekânın dekorasyonu çok sıcak ve samimi." },
      { isim: "İlayda Kaya", sure: "3 hafta önce", puan: 5, yorum: "Atmosferi, konsepti ve ambiyansı Ankara'daki birçok mekandan farklı ve oldukça keyifliydi. Sandviçlerin içi gerçekten çok doluydu, malzeme konusunda hiç cimri davranılmamış. Kesinlikle tekrar geleceğimiz bir mekan." },
      { isim: "Akınalp Fidan", sure: "4 hafta önce", puan: 5, yorum: "Güzel konsepte sahip bir yer. Sahibinin önerisiyle honey chicken ve lamb cotto denedik, ikisini de çok beğendim. Sosları farklı ve başarılı. Çalışanlar ve işletme sahibi gerçekten ilgili." },
      { isim: "Harun Kazan", sure: "2 hafta önce", puan: 5, yorum: "Chop cheese burger denedim, tadı damağımda kaldı. Farklı bir şey yiyelim denildiğinde aklıma gelecek tek yer. Fazla fazla doyurucuydu, restoranın ambiansı da harika." },
      { isim: "Emre Oral", sure: "3 hafta önce", puan: 5, yorum: "Kullandıkları etler ve soslar çok lezzetli. Chopper's cheese steak ve the new yorker denedim, ikisi de çok başarılı. Ayrancı'ya yakışan bir sandviç mekanı olmuş." },
      { isim: "Çağın Batuhan Tüysüz", sure: "1 ay önce", puan: 5, yorum: "Sloppy Joe ve The New Yorker'ı denedik; çok lezzetli ve malzemesi de boldu. Susamlı ekmek artı bir lezzet katmış. Siparişimiz çok hızlı geldi, personel kibar ve güler yüzlüydü, mutfağı tertemizdi." },
      { isim: "Cem Benli", sure: "1 hafta önce", puan: 5, yorum: "Louisiana Honey Chicken ile No:1 Chopped Peperoni denedik. Ekmekler yumuşacık, iç malzemesi ve sosları yeterli. Özellikle No:1 pesto sosuyla yemesi çok zevkli. Tüm menü denenesi." },
      { isim: "betül sayın", sure: "2 ay önce", puan: 5, yorum: "Bugün denedik ve tadına bayıldık. Sandviç o kadar doyurucu, lezzetli ve büyük ki inanılmaz ❣️ Hem çalışanlar hem mekan sahibi çok ilgili." },
      { isim: "Ayça Kutlu", sure: "1 ay önce", puan: 5, yorum: "Salmon gravlax ve honey chicken denedik. İnanılmaz taze ve lezzetli her şey. Çalışanlar çok kibar ve çok temiz çalışıyorlar." },
      { isim: "Alper Erturk", sure: "1 ay önce", puan: 5, yorum: "Lezzetli, doyurucu ve özenle hazırlanmış sandviçler. Malzemeler oldukça taze, porsiyonlar yeterli ve servis çok ilgili. Ellerinize sağlık, tekrar uğrayacağım." },
    ],
  },

  /* ─── Sosyal Medya — kaynak: medya/reels/reels_meta.json (view sıralı) ─── */
  sosyalMedya: {
    instagramHandle: "@ny.choppers",
    instagramUrl: "https://instagram.com/ny.choppers",
    yazılar: [
      "New York'un sokak ruhu, katman katman. CHOPPERS imzasıyla, Ankara'da.",
      "Chopped sandwich'in olayı sadece adı değil. Her lokmada aynı lezzeti yakalamak.",
      "Bugün ne yiyeceğini bilmiyorsan, sorun değil. Biz biliyoruz.",
      "Paylaşması kolay. Vazgeçmesi zor.",
      "Bazı lezzetler bir kez denenir. Bazıları tekrar tekrar istenir.",
      "Bugün kendine Ny Choppers ısmarla. Aç geldiğine pişman olmazsın!",
      "Bugün kendini ödüllendirmek için bir sebep arıyorsan, buldun bile.",
      "New York'tan Ankara'ya uzanan bir teknik. Tazeler chop edilir, hero'ya doldurulur.",
      "Sıcak sıcak doğranır, hero'ya doldurulur, kâğıda sarılır. Kap, ısır, devam et.",
      "New York'un en ikonik lezzet kültürlerinden biri, şimdi Ankara'da. Have a Choppers.",
    ],
    /* Gerçek reels — public/reels (view sıralı, 720p CRF28 web sıkıştırması).
       Sıra config.sosyalMedya.yazılar ile birebir (reel01=yazı[0]…). */
    videolar: [
      "/reels/reel01_105514v_DZP-36DtX9r.mp4",
      "/reels/reel02_97700v_DZmgD15jkX2.mp4",
      "/reels/reel03_31916v_DZ7JAzSN2Y1.mp4",
      "/reels/reel04_5430v_DazzWNao5KB.mp4",
      "/reels/reel05_4976v_DaPxTAANRHc.mp4",
      "/reels/reel06_3321v_DbFqnl2oryl.mp4",
      "/reels/reel07_2536v_DaaRq5Gt-Yf.mp4",
      "/reels/reel08_1719v_DZKdTOLtVG-.mp4",
      "/reels/reel09_1529v_DZSwBfitSMr.mp4",
      "/reels/reel10_481v_DahuRYCIQmc.mp4",
    ] as string[],
    placeholderRenkler: [
      "#76120c", "#054467", "#2b2320", "#3a2a1c",
      "#054467", "#76120c", "#241e18", "#3a2a1c",
    ],
  },

} as const;

export default CONFIG;
