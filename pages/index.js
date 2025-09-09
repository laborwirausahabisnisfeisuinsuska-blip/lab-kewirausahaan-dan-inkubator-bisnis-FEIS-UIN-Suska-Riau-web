import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-purple-50 text-gray-800">
      <header className="bg-purple-200 p-6 shadow-md">
        <h1 className="text-2xl font-bold text-purple-900">
          Laboratorium Kewirausahaan & Inkubator Bisnis FEIS UIN Suska Riau
        </h1>
        <nav className="mt-2 space-x-4">
          <a href="#about" className="text-purple-800 hover:underline">Beranda</a>
          <a href="#gallery" className="text-purple-800 hover:underline">Galeri</a>
          <a href="#reviews" className="text-purple-800 hover:underline">Ulasan</a>
          <a href="#contact" className="text-purple-800 hover:underline">Kontak</a>
        </nav>
      </header>

      <main className="p-8">
        <section id="about" className="mb-12">
          <h2 className="text-xl font-semibold text-purple-900 mb-4">Tentang Kami</h2>
          <p>
            Wadah pembelajaran holistik untuk melahirkan wirausahawan kreatif,
            inovatif, dan berakhlak.
          </p>
        </section>

        <section id="gallery" className="mb-12">
          <h2 className="text-xl font-semibold text-purple-900 mb-4">Galeri Kegiatan</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <Image src="/gedung.jpg" width={400} height={250} alt="Gedung Kampus" className="rounded-xl shadow" />
            <div className="flex items-center justify-center bg-purple-100 rounded-xl h-40">Foto Kegiatan</div>
            <div className="flex items-center justify-center bg-purple-100 rounded-xl h-40">Foto Kegiatan</div>
          </div>
        </section>

        <section id="reviews" className="mb-12">
          <h2 className="text-xl font-semibold text-purple-900 mb-4">Ulasan Pengunjung</h2>
          <form className="space-y-4">
            <textarea className="w-full p-2 border rounded-md" rows="4" placeholder="Tulis komentar Anda..."></textarea>
            <button className="bg-purple-600 text-white px-4 py-2 rounded-md hover:bg-purple-700">
              Kirim
            </button>
          </form>
        </section>

        <section id="contact" className="mb-12">
          <h2 className="text-xl font-semibold text-purple-900 mb-4">Hubungi Kami</h2>
          <p>Panam, Jl. HR. Soebrantas No.Km. 15, RW.15, Simpang Baru, Kota Pekanbaru, Riau 28293</p>
          <p>Email: <a href="mailto:laborwirausahabisnis@gmail.com" className="text-purple-700">laborwirausahabisnis@gmail.com</a></p>
          <p>Telp: <a href="tel:+6281378463052" className="text-purple-700">+62 813-7846-3052</a></p>
          <iframe
            className="mt-4 w-full h-64 rounded-xl"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.6761797376516!2d101.35583867496568!3d0.4819734994914086!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31d5ac0bb74e2c3f%3A0x8a0a74b6d77f68d5!2sUIN%20Sultan%20Syarif%20Kasim%20Riau!5e0!3m2!1sid!2sid!4v1693737612345!5m2!1sid!2sid"
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </section>
      </main>

      <footer className="bg-purple-200 p-4 text-center text-purple-900">
        © 2025 FEIS UIN Suska Riau - Laboratorium Kewirausahaan & Inkubator Bisnis
      </footer>
    </div>
  );
}
