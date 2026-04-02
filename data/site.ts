export const siteData = {

  // 🔹 GENEL SİTE BİLGİLERİ (logo, marka adı vs)
  genel: {
    isim: "Dönüş Tan",
    slogan: "Biz sana yakışanı tasarlarız.",
    aciklama: "Tokat’ta herkes saç keser…",
    altBaslik: "Coiffure & Beauty",
  },

  // 🔹 MENÜ (header + footer kullanıyor)
  menu: [
    { label: "Hizmetler", link: "#hizmetler" },
    { label: "Galeri", link: "#galeri" },
    { label: "Yorumlar", link: "#yorumlar" }
  ],

  // 🔹 HERO (ilk ekran - en önemli alan)
  hero: {
    baslik: "Dönüş Tan Coiffure & Beauty",
    aciklama: "Tokat’ta herkes saç keser…",
    vurgu: "Biz sana yakışanı tasarlarız.",
    buton1: "Hemen Ara",
    buton2: "WhatsApp",
    arkaPlan: "/salon1.jpg"
  },

  // 🔹 STATS (hemen hero altındaki sayılar)
 stats: [
  {
    deger: "10.000+",
    label: "Müşteri",
    aciklama: "Yıllardır bizi tercih eden binlerce kişi"
  },
  {
    deger: "21+",
    label: "Yıl",
    aciklama: "Sektörde edinilmiş güçlü deneyim"
  },
  {
    deger: "100%",
    label: "Memnuniyet",
    aciklama: "Her müşteride aynı kalite hedefi"
  },
  {
    deger: "20+",
    label: "Hizmet",
    aciklama: "Geniş ve profesyonel hizmet yelpazesi"
  }
],

  // 🔹 HİZMETLER (satış alanı)
hizmetler: [
  { title: "Saç Kesimi", desc: "Yüz tipinize ve tarzınıza özel kesimler" },
  { title: "Boya & Ombre", desc: "Doğal geçişli renkler" },
  { title: "Gelin Saçı", desc: "Özel gün tasarımları" },
  { title: "Keratin", desc: "Onarıcı bakım" },
  { title: "Styling", desc: "Profesyonel şekillendirme" },
  { title: "Onarım", desc: "Derin bakım" }
],

// ✅ SADECE BUNU EKLE
hizmetlerMeta: {
  baslik: "Hizmetlerimiz",
  aciklama: "Size özel profesyonel hizmetlerimizle fark yaratıyoruz."
},

  // 🔹 ABOUT (işletme sahibi bölümü)
  about: {
    isim: "Dönüş Tan",
    aciklama: "Tokat’da hizmet veren Dönüş Tan Coiffure & Beauty’nun kurucusu olan Dönüş Tan, modern saç tasarımını kişiye özel dokunuşlarla birleştirir. Her müşteri için özel stil oluşturur ve fark yaratır.",
    gorsel: "/person1.jpg"
  },

  // 🔹 NEDEN BİZ (ikna alanı)
  nedenBiz: {
    baslik: "Neden Dönüş Tan Coiffure & Beauty",
    aciklama: "Sadece saç kesimi değil, sana özel bir stil deneyimi sunuyoruz.",
    maddeler: [
      {
        title: "Kişiye Özel Tasarım",
        desc: "Yüz hatlarına ve tarzına göre özel kesim ve tasarım uygulanır."
      },
      {
        title: "Profesyonel Deneyim",
        desc: "Yılların deneyimiyle modern teknikler bir araya gelir."
      },
      {
        title: "%100 Memnuniyet",
        desc: "Her müşterinin mutlu ayrılması bizim için en önemli kriterdir."
      }
    ]
  },

  // 🔹 GALERİ (görseller)
  galeri: {
    baslik: "Çalışmalarımız",
    aciklama: "Gerçek müşterilerimizden örnek saç tasarımları",
    gorseller: [
      "/gorsel1.jpg",
      "/gorsel2.jpg",
      "/gorsel3.jpg",
      "/gorsel4.jpg",
      "/gorsel5.jpg",
      "/gorsel6.jpg",
      "/gorsel7.jpg",
      "/gorsel8.jpg"
    ]
  },

  // 🔹 YORUMLAR (sosyal kanıt)
  yorumlar: {
    baslik: "Müşteri Yorumları",
    puan: "4.9 / 5 Google",
    liste: [
      { name: "Ayşe K.", yorum: "Saç rengim tam istediğim gibi oldu..." },
      { name: "Elif D.", yorum: "Uzun zamandır böyle düzgün kesim..." },
      { name: "Zeynep T.", yorum: "Düğünüm için yaptırdım..." },
      { name: "Merve A.", yorum: "İlk kez geldim ama çok memnun..." },
      { name: "Cansu Y.", yorum: "Fiyat performans çok iyi..." },
      { name: "Selin G.", yorum: "İnce telli saçımı çok iyi yaptılar..." }
    ]
  },

  // 🔹 CTA (en alttaki çağrı)
  cta: {
    baslik: "Yeni tarzına hazır mısın?",
    buton: "Randevu Al"
  },

  // 🔹 İLETİŞİM (global)
  iletisim: {
    telefon: "905342674798",
    whatsapp: "905342674798",
    adres: "Tokat Merkez",
    instagram: "https://www.instagram.com/d.t_coiffure_beauty",
  },

  // 🔹 FOOTER (en alt alan)
  footer: {
    aciklama: "Tokat’da profesyonel saç tasarımı.",
    menuBaslik: "Menü",
    iletisimBaslik: "İletişim",
    harita: "https://www.google.com/maps/search/Bosna...",
    instagram: "https://www.instagram.com/d.t_coiffure_beauty",
    copyright: "© 2026 Dönüş Tan Coiffure & Beauty"
  }

}