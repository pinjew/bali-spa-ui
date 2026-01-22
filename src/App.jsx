import React from "react";

export default function MassageBusinessUI() {
  return (
    <div className="font-sans text-gray-800 bg-[#FAF8F4]">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-4 shadow-md bg-white sticky top-0 z-50">
        <h1 className="text-xl font-bold">RelaxCare</h1>
        <ul className="flex gap-6 text-sm">
          <li>Home</li>
          <li>About</li>
          <li>Services</li>
          <li>Cabang</li>
          <li>Reservasi</li>
          <li>Contact</li>
        </ul>
      </nav>

      {/* Hero Section with Slider */}
      <section className="relative h-[85vh] overflow-hidden">
        {/* Slides */}
        <div className="absolute inset-0">
          <img 
          src="/images/hero-spa.jpg"
          alt="Bali Spa"
          className="w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-black/20" />
        </div>

        {/* Content */}
        <div className="relative z-10 h-full flex items-center justify-center">
          <div className="text-center max-w-2xl px-6">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Sentuhan Tradisional Bali
              <br />untuk Relaksasi Sejati
            </h2>
            <p className="text-white/90 mb-8">
              Pengalaman pijat dan spa dengan nuansa Bali yang hangat dan menenangkan.
            </p>
            <div className="flex justify-center">
              <button className="px-10 py-4 bg-amber-500 hover:bg-amber-600 text-white rounded-full shadow-lg text-lg">
                Reservasi Sekarang
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="px-10 py-20 bg-white">
        <h3 className="text-2xl font-bold text-center mb-10">Layanan Kami</h3>
        <div className="grid md:grid-cols-3 gap-6">
          {['Pijat Tradisional', 'Refleksi', 'Aromatherapy'].map(service => (
            <div key={service} className="p-6 border rounded-2xl shadow-md">
              <h4 className="font-semibold mb-2">{service}</h4>
              <p className="text-sm text-gray-600">Membantu meredakan pegal, stres, dan meningkatkan relaksasi tubuh.</p>
            </div>
          ))}
        </div>
      </section>

      {/* Company Profile */}
      <section className="px-10 py-20 bg-gray-50">
        <h3 className="text-2xl font-bold text-center mb-10">Reservasi / Booking</h3>
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
          {/* Info */}
          <div className="md:col-span-1 bg-white p-6 rounded-2xl shadow text-sm">
            <h4 className="font-semibold mb-3">Informasi Cabang</h4>
            <p>RelaxCare Cabang Utama</p>
            <p className="text-gray-600">Jl. Contoh Alamat No.1</p>
            <hr className="my-4" />
            <p className="font-semibold mb-2">Layanan</p>
            <ul className="space-y-1 text-gray-600">
              <li>Pijat Tradisional</li>
              <li>Refleksi</li>
              <li>Aromatherapy</li>
            </ul>
          </div>

          {/* Booking */}
          <div className="md:col-span-2 bg-white p-6 rounded-2xl shadow">
            <h4 className="font-semibold mb-4">Pesan Sekarang</h4>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <input type="date" className="border p-3 rounded" />
              <select className="border p-3 rounded">
                <option>Pilih Pegawai</option>
                <option>Terapis A</option>
                <option>Terapis B</option>
                <option>Terapis C</option>
              </select>
            </div>

            <div className="grid grid-cols-4 gap-3 text-xs">
              {["08:00","09:00","10:00","11:00","12:00","13:00","14:00","15:00"].map(jam => (
                <button key={jam} className="border rounded py-2 hover:bg-[#C89B3C] hover:text-white">{jam}</button>
              ))}
            </div>

            <textarea className="w-full border p-3 rounded mt-4" placeholder="Catatan tambahan" />
            <button className="w-full mt-4 py-3 bg-[#C89B3C] text-white rounded">Pesan</button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#6B4F2A] text-white py-10">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-8 text-sm">
          <div>
            <h4 className="font-bold mb-2">RelaxCare Massage</h4>
            <p>Layanan pijat profesional untuk relaksasi dan kesehatan tubuh Anda.</p>
          </div>
          <div>
            <h4 className="font-bold mb-2">Kontak</h4>
            <p>WhatsApp: 08xxxxxxxxxx</p>
            <p>Email: relaxcare@email.com</p>
          </div>
          <div>
            <h4 className="font-bold mb-2">Jam Operasional</h4>
            <p>Senin – Minggu</p>
            <p>09.00 – 22.00</p>
          </div>
        </div>
        <p className="text-center text-xs mt-8">© 2026 RelaxCare Massage. All rights reserved.</p>
      </footer>
    </div>
  );
}
