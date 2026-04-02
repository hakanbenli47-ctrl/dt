"use client"
import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { FaWhatsapp } from "react-icons/fa"
import { themes } from "@/theme/themes"

export default function Home() {
const theme = themes.soft

  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10)
    }

    handleScroll()
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

useEffect(() => {
  setTimeout(() => {
    const elements = document.querySelectorAll(".reveal")

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active")
          }
        })
      },
      { threshold: 0.15 }
    )

    elements.forEach((el) => observer.observe(el))
  }, 100)
}, [])

  return (
<main style={{ background: theme.bg, color: theme.text }} className="overflow-hidden page-fade">

{/* HEADER */}
<header
  style={{
    background: scrolled ? theme.bgSoft + "cc" : "transparent",
    borderBottom: scrolled ? `1px solid ${theme.primary}20` : "none",
    backdropFilter: "blur(12px)"
  }}
  className="fixed top-0 w-full z-50 transition-all duration-300"
>
  <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">

    {/* LOGO */}
    <div className="leading-tight">
      <h1
        style={{ color: theme.text }}
        className="font-bold text-lg tracking-widest"
      >
        Dönüş Tan
      </h1>

      <p
        style={{ color: theme.text + "80" }}
        className="text-xs tracking-[0.25em]"
      >
        Coiffure & Beauty
      </p>
    </div>

    {/* MENU */}
    <nav
      style={{ color: theme.text }}
      className="hidden md:flex gap-8 text-xs uppercase tracking-widest"
    >
      <a href="#hizmetler" className="hover:opacity-70 transition">Hizmetler</a>
      <a href="#galeri" className="hover:opacity-70 transition">Galeri</a>
      <a href="#yorumlar" className="hover:opacity-70 transition">Yorumlar</a>
    </nav>

    {/* ACTIONS */}
    <div className="flex items-center gap-3">

      {/* WHATSAPP */}
      <a
        href="https://wa.me/905342674798"
        style={{
          border: `1px solid ${theme.primary}`,
          color: theme.primary
        }}
        className="w-10 h-10 flex items-center justify-center rounded-full hover:scale-105 hover:opacity-80 transition"
      >
        <FaWhatsapp />
      </a>

      {/* CTA */}
      <a
        href="tel:905342674798"
        style={{
          background: theme.primary,
          color: "#fff"
        }}
        className="px-5 py-2 rounded-lg text-sm font-semibold shadow-md hover:opacity-90 hover:scale-105 transition"
      >
        Randevu Al
      </a>

    </div>

  </div>
</header>

{/* HERO */}
<section className="relative h-screen flex items-center justify-center text-center px-6 overflow-hidden">

  {/* BACKGROUND */}
  <div className="absolute inset-0 z-0">
    <motion.img
      src="/salon1.jpg"
      initial={{ scale: 1 }}
      animate={{ scale: 1.1 }}
      transition={{ duration: 20, ease: "linear", repeat: Infinity, repeatType: "reverse" }}
      className="w-full h-full object-cover opacity-70"
    />

    <div
      style={{
        background: `linear-gradient(to bottom, transparent, ${theme.bgSoft})`
      }}
      className="absolute inset-0"
    />
  </div>

  {/* CONTENT */}
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 1 }}
    className="relative z-30 max-w-2xl"
  >

    {/* BAŞLIK */}
    <motion.h1
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2, duration: 0.8 }}
      style={{ color: theme.text }}
      className="text-5xl md:text-7xl font-bold"
    >
      Dönüş Tan Coiffure & Beauty
    </motion.h1>

    {/* AÇIKLAMA */}
    <motion.p
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4, duration: 0.8 }}
      style={{ color: theme.text + "cc" }}
      className="mt-6 text-lg"
    >
      Tokat’ta herkes saç keser…<br />
      <span style={{ color: theme.primary }}>
        Biz sana yakışanı tasarlarız.
      </span>
    </motion.p>

    {/* BUTONLAR */}
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6, duration: 0.8 }}
      className="mt-10 flex gap-4 justify-center"
    >

      <a
        href="tel:905342674798"
        style={{ background: theme.primary, color: "#fff" }}
        className="px-8 py-4 rounded-lg shadow-lg hover:opacity-90 transition"
      >
        Hemen Ara
      </a>

      <a
        href="https://wa.me/905342674798"
        style={{
          border: `1px solid ${theme.primary}`,
          color: theme.primary
        }}
        className="px-8 py-4 rounded-lg hover:opacity-80 transition"
      >
        WhatsApp
      </a>

    </motion.div>

  </motion.div>

</section>

{/* STATS */}
<section style={{ background: theme.bgSoft }} className="py-20 px-6 reveal">
<div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
{[
["10.000+", "Müşteri"],
["21+", "Yıl"],
["100%", "Memnuniyet"],
["20+", "Hizmet"],
].map((item, i) => (
<div key={i} className="bg-white/10 p-6 rounded-xl border border-white/10">
<h3 style={{ color: theme.primary }} className="text-2xl font-bold">{item[0]}</h3>
<p className="text-sm" style={{ color: theme.text }}>{item[1]}</p>
</div>
))}
</div>
</section>

{/* SERVICES */}
<section id="hizmetler" className="py-24 px-6 reveal">
<div className="max-w-6xl mx-auto">

<h2 style={{ color: theme.primary }} className="text-3xl font-bold text-center mb-12">
Hizmetlerimiz
</h2>

<div className="grid md:grid-cols-3 gap-6">
{[
{title:"Saç Kesimi",desc:"Yüz tipinize ve tarzınıza özel kesimler"},
{title:"Boya & Ombre",desc:"Doğal geçişli renkler"},
{title:"Gelin Saçı",desc:"Özel gün tasarımları"},
{title:"Keratin",desc:"Onarıcı bakım"},
{title:"Styling",desc:"Profesyonel şekillendirme"},
{title:"Onarım",desc:"Derin bakım"}
].map((item,i)=>(
<motion.div key={i} whileHover={{ scale: 1.05 }}
style={{ border:`1px solid ${theme.primary}20` }}
className="p-6 rounded-xl">
<h3 className="font-semibold mb-2">{item.title}</h3>
<p className="text-sm" style={{ color: theme.text }}>{item.desc}</p>
</motion.div>
))}
</div>

</div>
</section>


      {/* İŞLETME SAHİBİ */}
     <section
  style={{ background: theme.bgSoft }}
  className="py-24 px-6 reveal"
>
  <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

    <div className="relative">
      <img
        src="/person1.jpg"
        className="rounded-2xl shadow-xl object-cover w-full h-[450px]"
      />
      <div
        style={{ background: theme.primary + "20" }}
        className="absolute -bottom-10 -left-10 w-[200px] h-[200px] blur-[100px] rounded-full"
      />
    </div>

    <div>
      <h2
        style={{ color: theme.primary }}
        className="text-3xl font-bold mb-4"
      >
        Dönüş Tan
      </h2>

      <p
        style={{ color: theme.text }}
        className="text-sm"
      >
        Tokat’da hizmet veren Dönüş Tan Coiffure & Beauty’nun kurucusu olan 
        Dönüş Tan, modern saç tasarımını kişiye özel dokunuşlarla birleştirir.
        Her müşteri için özel stil oluşturur ve fark yaratır.
      </p>
    </div>

  </div>
</section>
{/* HAKKIMIZDA / NEDEN BİZ */}
<section
  style={{ background: theme.bgSoft }}
  className="py-24 px-6 reveal"
>
  <div className="max-w-6xl mx-auto">

    {/* BAŞLIK */}
    <div className="text-center mb-16">
      <h2
        style={{ color: theme.primary }}
        className="text-3xl font-bold mb-4"
      >
        Neden Dönüş Tan Coiffure & Beauty
      </h2>

      <p
        style={{ color: theme.text }}
        className="max-w-xl mx-auto"
      >
        Sadece saç kesimi değil, sana özel bir stil deneyimi sunuyoruz.
      </p>
    </div>

    {/* 3 KART */}
<div className="grid md:grid-cols-3 gap-6">

  {/* 1 */}
  <div
    style={{
      background: theme.bg,
      border: `1px solid ${theme.primary}20`
    }}
    className="p-6 rounded-xl text-center shadow-md transition hover:shadow-lg"
  >
    <h3
      style={{ color: theme.primary }}
      className="font-semibold mb-3"
    >
      Kişiye Özel Tasarım
    </h3>

    <p style={{ color: theme.text + "cc" }} className="text-sm">
      Yüz hatlarına ve tarzına göre özel kesim ve tasarım uygulanır.
    </p>
  </div>

  {/* 2 */}
  <div
    style={{
      background: theme.bg,
      border: `1px solid ${theme.primary}20`
    }}
    className="p-6 rounded-xl text-center shadow-md transition hover:shadow-lg"
  >
    <h3
      style={{ color: theme.primary }}
      className="font-semibold mb-3"
    >
      Profesyonel Deneyim
    </h3>

    <p style={{ color: theme.text + "cc" }} className="text-sm">
      Yılların deneyimiyle modern teknikler bir araya gelir.
    </p>
  </div>

  {/* 3 */}
  <div
    style={{
      background: theme.bg,
      border: `1px solid ${theme.primary}20`
    }}
    className="p-6 rounded-xl text-center shadow-md transition hover:shadow-lg"
  >
    <h3
      style={{ color: theme.primary }}
      className="font-semibold mb-3"
    >
      %100 Memnuniyet
    </h3>

    <p style={{ color: theme.text + "cc" }} className="text-sm">
      Her müşterinin mutlu ayrılması bizim için en önemli kriterdir.
    </p>
  </div>

</div>

  </div>
</section>
{/* GALERİ */}
<section
  id="galeri"
  style={{ background: theme.bg }}
  className="py-24 px-6 reveal"
>
  <div className="max-w-6xl mx-auto">

    {/* BAŞLIK */}
    <div className="text-center mb-16">
      <h2
        style={{ color: theme.primary }}
        className="text-3xl font-bold mb-4"
      >
        Çalışmalarımız
      </h2>

      <p
        style={{ color: theme.text }}
        className="max-w-xl mx-auto"
      >
        Gerçek müşterilerimizden örnek saç tasarımları
      </p>
    </div>

    {/* GRID */}
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

      {[1,2,3,4,5,6,7,8].map((i) => (
        <div
          key={i}
          className="relative overflow-hidden rounded-xl group"
        >
          <img
            src={`/gorsel${i}.jpg`}
            className="w-full h-40 object-cover transition duration-500 group-hover:scale-110"
          />

          {/* overlay */}
          <div
            style={{ background: theme.primary + "33" }}
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition"
          ></div>

        </div>
      ))}

    </div>

  </div>
</section>
      {/* YORUMLAR */}
    <section
  id="yorumlar"
  style={{ background: theme.bgSoft }}
  className="py-24 px-6 reveal"
>
  <div className="max-w-6xl mx-auto">

    {/* BAŞLIK */}
    <div className="text-center mb-16">
      <h2
        style={{ color: theme.primary }}
        className="text-3xl font-bold mb-4"
      >
        Müşteri Yorumları
      </h2>

      <div className="flex justify-center items-center gap-2 text-lg">
        <span style={{ color: theme.primary }}>★★★★★</span>

        <span
          style={{ color: theme.text }}
          className="text-sm ml-2"
        >
          4.9 / 5 Google
        </span>
      </div>
    </div>

    {/* YORUMLAR */}
    <div className="grid md:grid-cols-3 gap-6">
      {[
        { 
          name: "Ayşe K.", 
          yorum: "Saç rengim tam istediğim gibi oldu. Önceden çok yıpranmıştı ama işlemden sonra daha sağlıklı duruyor, gerçekten içime sindi." 
        },
        { 
          name: "Elif D.", 
          yorum: "Uzun zamandır böyle düzgün bir kesim yaptırmamıştım. Hem hızlıydı hem de tam tarif ettiğim gibi oldu." 
        },
        { 
          name: "Zeynep T.", 
          yorum: "Düğünüm için saç ve makyaj yaptırdım, gün boyu hiç bozulmadı. Fotoğraflarda da çok güzel çıktı." 
        },
        { 
          name: "Merve A.", 
          yorum: "İlk kez geldim ama çalışanlar çok ilgiliydi. Ne istediğimi anlayıp ona göre yönlendirdiler." 
        },
        { 
          name: "Cansu Y.", 
          yorum: "Fiyat performans olarak bence gayet iyi. Hem kaliteli iş çıkıyor hem de gereksiz işlem önermiyorlar." 
        },
        { 
          name: "Selin G.", 
          yorum: "Saçım ince telli olduğu için hep zorlanıyordum ama burada gerçekten güzel bir şekil verdiler." 
        }
      ].map((item, i) => (
        <div
          key={i}
          style={{
            background: theme.bg,
            border: `1px solid ${theme.primary}20`
          }}
          className="p-6 rounded-xl shadow-md hover:shadow-lg transition"
        >
          <div className="flex justify-between mb-3">
            <h4 style={{ color: theme.text }}>{item.name}</h4>

            <span style={{ color: theme.primary }}>
              ★★★★★
            </span>
          </div>

          <p style={{ color: theme.text + "cc" }} className="text-sm">
            {item.yorum}
          </p>
        </div>
      ))}
    </div>

  </div>
</section>

      {/* CTA */}
     <section
  style={{
    background: `linear-gradient(to bottom, ${theme.bg}, ${theme.bgSoft})`
  }}
  className="py-24 text-center reveal"
>
  <h2
    style={{ color: theme.primary }}
    className="text-3xl font-bold mb-4"
  >
    Yeni tarzına hazır mısın?
  </h2>

  <a
    href="tel:905342674798"
    style={{
      background: theme.primary,
      color: "#fff"
    }}
    className="px-10 py-4 rounded-lg hover:scale-105 transition shadow-lg"
  >
    Randevu Al
  </a>
</section>

      {/* FOOTER */}
      <footer
  style={{
    background: theme.bg,
    borderTop: `1px solid ${theme.primary}20`
  }}
  className="py-20 px-6"
>
  <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12">

    {/* LOGO */}
    <div>
      <h3
        style={{ color: theme.primary }}
        className="text-2xl font-bold mb-4"
      >
        Dönüş Tan Coiffure & Beauty
      </h3>

      <p style={{ color: theme.text }}>
        Tokat’da profesyonel saç tasarımı.
      </p>
    </div>

    {/* MENU */}
    <div>
      <h4
        style={{ color: theme.primary }}
        className="text-sm mb-4"
      >
        Menü
      </h4>

      <div
        style={{ color: theme.text }}
        className="flex flex-col gap-2 text-sm"
      >
        <a href="#hizmetler" className="hover:text-pink-400 transition">Hizmetler</a>
        <a href="#galeri" className="hover:text-pink-400 transition">Galeri</a>
        <a href="#yorumlar" className="hover:text-pink-400 transition">Yorumlar</a>
      </div>
    </div>

    {/* İLETİŞİM */}
    <div>
      <h4
        style={{ color: theme.primary }}
        className="text-sm mb-4"
      >
        İletişim
      </h4>

      <div
        style={{ color: theme.text }}
        className="flex flex-col gap-2 text-sm"
      >
        <a href="tel:905342674798">0534 267 47 98</a>
        <a href="https://wa.me/905342674798">WhatsApp</a>
        <a href="https://www.google.com/maps/search/Bosna%204.%20Sk.%2010A%2C%2060100%20Tokat%2C%20Tokat%20Merkez%20T%C3%BCrkiye/@40.3337,36.5481,17z?hl=tr">Harita</a>
        <a href="https://www.instagram.com/d.t_coiffure_beauty?igsh=b2l5aGg1Mm52bmY2">Instagram</a>
      </div>
    </div>

    {/* CTA */}
    <div>
      <h4
        style={{ color: theme.primary }}
        className="text-sm mb-4"
      >
        Randevu
      </h4>

      <a
        href="tel:905342674798"
        style={{
          border: `1px solid ${theme.primary}`,
          color: theme.primary
        }}
        className="px-8 py-4 rounded-lg hover:scale-105 transition inline-block"
      >
        Randevu Al
      </a>
    </div>

  </div>

  {/* ALT */}
  <div
    style={{ color: theme.text + "99" }}
    className="text-center mt-10 text-xs"
  >
    © 2026 Dönüş Tan Coiffure & Beauty
  </div>
</footer>
    </main>
  )
}