import { Anchor, Waves, AlertTriangle, FileBarChart, Activity, Shield, Radio, Cpu, Award, Mail, Phone, User, Upload, LineChart, Monitor, Smartphone, BarChart3, FileText, MessageSquare, Camera, Menu, X, Twitter, Linkedin, Youtube, MapPin, Check } from 'lucide-react';
import { useState } from 'react';

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const analyticsImages = [
    {
      src: '/65732866149b738e0347420a_corrosion_manager.webp',
      alt: 'Corrosion Manager Dashboard'
    },
    {
      src: '/electrolyte-potential-coated-propeller.png',
      alt: 'Electrolyte Potential Coated Propeller Analysis'
    },
    {
      src: '/electrolyte-potential-variation.png',
      alt: 'Electrolyte Potential Variation Graph'
    },
    {
      src: '/plantweb-insight-inline-continuous-corrosion-monitoring-scaled-1.webp',
      alt: 'Inline Continuous Corrosion Monitoring'
    },
    {
      src: '/shaft-and-uncoated-propeller-local-current-density.png',
      alt: 'Shaft and Propeller Current Density Analysis'
    }
  ];
  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 bg-slate-900 shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img
              src="/301525878_571994158049537_5811308629808018954_n.png"
              alt="MareTech Logo"
              className="h-12 brightness-0 invert"
            />
          </div>
          <div className="flex items-center gap-8">
            <nav className="hidden md:flex gap-8">
              <a href="#" className="text-white hover:text-emerald-400 transition font-normal">Hakkımızda</a>
              <a href="#solutions" className="text-white hover:text-emerald-400 transition font-normal">Çözümler</a>
              <a href="#" className="text-white hover:text-emerald-400 transition font-normal">Fiyatlandırma</a>
              <a href="#" className="text-white hover:text-emerald-400 transition font-normal">Vaka Çalışmaları</a>
              <a href="#" className="text-white hover:text-emerald-400 transition font-normal">Ortaklarımız</a>
              <a href="#" className="text-white hover:text-emerald-400 transition font-normal">Destek</a>
              <a href="#contact" className="text-white hover:text-emerald-400 transition font-normal">İletişim</a>
            </nav>
            <a
              href="#contact"
              className="hidden md:block bg-white hover:bg-gray-100 text-slate-900 px-6 py-2.5 rounded-lg transition font-medium"
            >
              Bize Ulaşın
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-white hover:text-emerald-400 transition"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-slate-800 border-t border-slate-700">
            <nav className="flex flex-col px-6 py-4 space-y-4">
              <a href="#" onClick={() => setMobileMenuOpen(false)} className="text-white hover:text-emerald-400 transition font-normal">Hakkımızda</a>
              <a href="#solutions" onClick={() => setMobileMenuOpen(false)} className="text-white hover:text-emerald-400 transition font-normal">Çözümler</a>
              <a href="#" onClick={() => setMobileMenuOpen(false)} className="text-white hover:text-emerald-400 transition font-normal">Fiyatlandırma</a>
              <a href="#" onClick={() => setMobileMenuOpen(false)} className="text-white hover:text-emerald-400 transition font-normal">Vaka Çalışmaları</a>
              <a href="#" onClick={() => setMobileMenuOpen(false)} className="text-white hover:text-emerald-400 transition font-normal">Ortaklarımız</a>
              <a href="#" onClick={() => setMobileMenuOpen(false)} className="text-white hover:text-emerald-400 transition font-normal">Destek</a>
              <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="text-white hover:text-emerald-400 transition font-normal">İletişim</a>
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="bg-white hover:bg-gray-100 text-slate-900 px-6 py-2.5 rounded-lg transition font-medium text-center"
              >
                Bize Ulaşın
              </a>
            </nav>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 min-h-[600px] flex items-center">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(/2adc77_a2decc375d054039a8ed7285c681875b~mv2_d_1734_1500_s_2.jpg)' }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/70 via-slate-900/60 to-slate-900/80"></div>
        </div>
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <p className="text-3xl md:text-4xl text-white mb-8 font-bold">
            Hasar Oluşmadan Deniz Varlıklarını Koruma
          </p>
          <div className="flex items-center justify-center gap-6 text-2xl md:text-3xl text-emerald-300 font-semibold">
            <span>Tahmin Et.</span>
            <span>Önle.</span>
            <span>Koru.</span>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6">
                Sorun
              </h2>
              <p className="text-xl text-slate-600 mb-6">
                Korozyon marinalarda sessizce ilerler ve zamanında müdahale edilmezse maliyetli sonuçlara yol açar.
              </p>
              <p className="text-xl text-slate-600 mb-6">
                Birçok marina, korozyon riskini önceden tahmin etmekte zorlanır ve bu da ani ve pahalı bakım maliyetlerine neden olur.
              </p>
              <p className="text-xl text-slate-600">
                Maretech, malzeme israfını azaltmak, varlık ömrünü uzatmak, korozyonla ilgili yenilemeleri düşürmek, operasyonel verimliliği artırmak ve sürdürülebilirlik raporlamasını desteklemek için hizmetler sunmaktadır.
              </p>
            </div>
            <div className="flex justify-center">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="/foto-4.jpeg"
                  alt="Marina pier infrastructure showing potential corrosion areas"
                  className="w-full h-auto"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Solution Introduction */}
      <section className="py-20 px-6 bg-gradient-to-b from-emerald-50 to-white">
        <div className="max-w-7xl mx-auto text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold text-slate-800 mb-6">
            Çözümlerimiz
          </h2>
          <p className="text-2xl text-slate-600 max-w-3xl mx-auto">
            MareTech, marinalar, yat limanları, balık çiftlikleri ve bireysel yatlar için üç farklı çözüm sunan bir Deniz Sağlığı İstihbarat şirketidir.
          </p>
        </div>

        {/* Three Solutions */}
        <div id="solutions" className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8">
          {/* MareTech 1 */}
          <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition">
            <div className="bg-emerald-100 w-16 h-16 rounded-full flex items-center justify-center mb-6">
              <FileBarChart className="w-8 h-8 text-emerald-700" />
            </div>
            <h3 className="text-3xl font-bold text-slate-800 mb-3">Maretech Uno</h3>
            <div className="mb-6">
              <p className="text-emerald-700 font-semibold text-xl mb-1">Temel Risk İncelemesi:</p>
              <p className="text-slate-600 italic text-lg">Marinanızın mevcut sağlığını anlayın.</p>
            </div>
            <p className="text-slate-600 mb-6 text-lg">
              Korozyon riskini ve diğer çevresel riskleri açık, dijital bir formatta ortaya çıkarmak için mevcut manuel verileri kullanan donanımsız bir yazılım çözümü.
            </p>

            <h4 className="font-semibold text-slate-800 mb-3 text-lg">Temel Özellikler:</h4>
            <ul className="space-y-2 text-slate-600 mb-6 text-lg">
              <li className="flex items-start gap-2">
                <span className="text-emerald-700 mt-1">•</span>
                <span>Marina Sağlık Skoru</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-700 mt-1">•</span>
                <span>İskele tabanlı korozyon risk haritalaması</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-700 mt-1">•</span>
                <span>Gecikme maliyet tahmini</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-700 mt-1">•</span>
                <span>Aylık PDF raporları ve alarm sistemi</span>
              </li>
            </ul>

            <h4 className="font-semibold text-slate-800 mb-3 text-lg">Faydalar:</h4>
            <ul className="space-y-2 text-slate-600 text-lg">
              <li className="flex items-start gap-2">
                <span className="text-emerald-700 mt-1">✓</span>
                <span>Önleyici bakım</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-700 mt-1">✓</span>
                <span>Maliyet tasarrufu</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-700 mt-1">✓</span>
                <span className="font-bold text-emerald-700">Entegrasyon yok - ek donanım yok</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-700 mt-1">✓</span>
                <span>Mevzuata uygunluk</span>
              </li>
            </ul>
          </div>

          {/* MareTech 2 */}
          <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition border-2 border-emerald-700">
            <div className="bg-emerald-100 w-16 h-16 rounded-full flex items-center justify-center mb-6">
              <Activity className="w-8 h-8 text-emerald-700" />
            </div>
            <h3 className="text-3xl font-bold text-slate-800 mb-3">Maretech Duo</h3>
            <div className="mb-6">
              <p className="text-emerald-700 font-semibold text-xl mb-1">Sürekli Risk İzleme:</p>
              <p className="text-slate-600 italic text-lg">Korozyon riskinin zaman içinde nasıl evrildiğini takip edin.</p>
            </div>
            <p className="text-slate-600 mb-6 text-lg">
              Otomatik sensör entegrasyonları aracılığıyla marinanızdaki korozyon riskini gerçek zamanlı ve sürekli olarak izler. Otomatik korozyon izleme ve karar desteği ile marinanız artık daha güvenli.
            </p>

            <h4 className="font-semibold text-slate-800 mb-3 text-lg">Teknoloji Entegrasyonu:</h4>
            <ul className="space-y-2 text-slate-600 mb-6 text-lg">
              <li className="flex items-start gap-2">
                <span className="text-emerald-700 mt-1">•</span>
                <span>Otomatik korozyon sensörleri (örn. NexSens, Emerson probları)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-700 mt-1">•</span>
                <span>Su kalitesi ve iletkenlik izleme cihazları</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-700 mt-1">•</span>
                <span>Hava durumu ve deniz koşulları API entegrasyonu</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-700 mt-1">•</span>
                <span>Mevcut IoT platformlarıyla sorunsuz entegrasyon (AWS IoT, Azure IoT)</span>
              </li>
            </ul>

            <h4 className="font-semibold text-slate-800 mb-3 text-lg">Faydalar:</h4>
            <ul className="space-y-2 text-slate-600 text-lg">
              <li className="flex items-start gap-2">
                <span className="text-emerald-700 mt-1">✓</span>
                <span>Gerçek zamanlı izleme</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-700 mt-1">✓</span>
                <span>Daha az manuel çalışma</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-700 mt-1">✓</span>
                <span>Mobil veya web üzerinden uzaktan erişim</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-700 mt-1">✓</span>
                <span>Tahmine dayalı bakım</span>
              </li>
            </ul>
          </div>

          {/* MareTech 3 */}
          <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition">
            <div className="bg-emerald-100 w-16 h-16 rounded-full flex items-center justify-center mb-6">
              <Cpu className="w-8 h-8 text-emerald-700" />
            </div>
            <h3 className="text-3xl font-bold text-slate-800 mb-3">Maretech Trio</h3>
            <div className="mb-6">
              <p className="text-emerald-700 font-semibold text-xl mb-1">Tahmine Dayalı Varlık Koruma:</p>
              <p className="text-slate-600 italic text-lg">Maliyetlerin nerede ve ne zaman oluşacağını öngörün.</p>
            </div>
            <p className="text-slate-600 mb-6 text-lg">
              MareTech'in tescilli gümüş elektrot sensör setleriyle tamamen entegre korozyon ve çevresel izleme. Baştan sona tam kontrolümüz altında ölçüm tabanlı bir çözüm.
            </p>

            <h4 className="font-semibold text-slate-800 mb-3 text-lg">Donanım Detayları:</h4>
            <ul className="space-y-2 text-slate-600 mb-6 text-lg">
              <li className="flex items-start gap-2">
                <span className="text-emerald-700 mt-1">•</span>
                <span>Yüksek iletkenlik ve stabiliteye sahip tescilli gümüş elektrot teknolojisi</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-700 mt-1">•</span>
                <span>Deniz suyunda uzun ömürlü ve düşük bakım</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-700 mt-1">•</span>
                <span>Korozyon, su kalitesi ve çevresel veriler için hepsi bir arada sensör setleri</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-700 mt-1">•</span>
                <span>Kablosuz veri iletimi ve kolay kurulum</span>
              </li>
            </ul>

            <h4 className="font-semibold text-slate-800 mb-3 text-lg">Faydalar:</h4>
            <ul className="space-y-2 text-slate-600 text-lg">
              <li className="flex items-start gap-2">
                <span className="text-emerald-700 mt-1">✓</span>
                <span>Tam kontrol - uçtan uca entegre çözüm</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-700 mt-1">✓</span>
                <span>Uzun vadede maliyet optimizasyonu</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-700 mt-1">✓</span>
                <span>Tutarlı ve güvenilir hizmetle marka güveni</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-700 mt-1">✓</span>
                <span>Daha düşük hata payı ile daha yüksek doğruluk</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Corrosion Risk Analytics Dashboard Grid */}
        <div className="max-w-7xl mx-auto mt-20 px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-12 text-center">
            Korozyon Risk Analiz Gösterge Paneli
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {analyticsImages.map((image, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition">
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        {/* AI Live Data Analysis */}
        <div className="max-w-7xl mx-auto mt-20 px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6 text-center">
            Yapay Zeka Canlı Veri Analizi
          </h2>
          <p className="text-2xl text-slate-600 text-center mb-12 max-w-3xl mx-auto">
            Gerçek zamanlı yapay zeka destekli analiz, karmaşık sensör verilerini uygulanabilir içgörülere dönüştürerek tahmine dayalı bakım ve anlık korozyon risk değerlendirmesini mümkün kılar
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition">
              <img
                src="/65464565 copy.jpg"
                alt="AI Live Data Analysis Dashboard"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition">
              <img
                src="/dpr_service_pic copy copy copy copy.jpg"
                alt="AI Processing Real-Time Data"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition">
              <img
                src="/quick_compare_function copy.png"
                alt="Quick Compare Function with AI Analysis"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Maretech Uno Steps - Phase 1 */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold text-slate-800 mb-6">
              Maretech Uno Adımları (Faz 1)
            </h2>
            <p className="text-2xl text-slate-600 max-w-3xl mx-auto">
              Temel Risk İncelemesi
            </p>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto mt-4">
              Anket veya sertifikasyon iddiası olmaksızın erken aşama deniz riski görünürlüğü.
            </p>
          </div>

          {/* Core Capabilities */}
          <div className="mb-16">
            <h3 className="text-4xl font-bold text-slate-800 mb-10 text-center">
              Temel Yetenekler (Faz 1)
            </h3>

            <div className="grid md:grid-cols-2 gap-8">
              {/* 1. Baseline Marina & Asset Risk Assessment */}
              <div className="bg-gradient-to-br from-emerald-50 to-white rounded-2xl shadow-lg p-8 border-2 border-emerald-200">
                <div className="flex items-start gap-4 mb-4">
                  <div className="bg-emerald-700 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg flex-shrink-0">
                    1
                  </div>
                  <h4 className="text-2xl font-bold text-slate-800">
                    Temel Marina ve Varlık Risk Değerlendirmesi
                  </h4>
                </div>

                <div className="ml-14">
                  <div className="mb-4">
                    <p className="text-emerald-700 font-semibold text-lg mb-2">MareTech Intelligence Uygulaması (dahil)</p>
                    <ul className="space-y-2 text-slate-700">
                      <li className="flex items-start gap-2">
                        <span className="text-emerald-600 mt-1">•</span>
                        <span>İlk marina durum görüntüsü</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-emerald-600 mt-1">•</span>
                        <span>İskele tabanlı korozyon risk haritalaması</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-emerald-600 mt-1">•</span>
                        <span>Manuel veri girişi ve saha gözlemleri</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-emerald-600 mt-1">•</span>
                        <span>Aylık yönetici özet raporu</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* 2. Underwater Visual Analysis */}
              <div className="bg-gradient-to-br from-emerald-50 to-white rounded-2xl shadow-lg p-8 border-2 border-emerald-200">
                <div className="flex items-start gap-4 mb-4">
                  <div className="bg-emerald-700 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg flex-shrink-0">
                    2
                  </div>
                  <h4 className="text-2xl font-bold text-slate-800">
                    Sualtı Görsel Analizi (Kamera Tabanlı)
                  </h4>
                </div>

                <div className="ml-14">
                  <p className="text-slate-600 mb-3">Kısa sualtı video çekimi (nokta başına 5-10 saniye)</p>

                  <p className="font-semibold text-slate-800 mb-2">Görsel denetim:</p>
                  <ul className="space-y-2 text-slate-700 mb-4">
                    <li className="flex items-start gap-2">
                      <span className="text-emerald-600 mt-1">•</span>
                      <span>İskele alt yapıları</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-emerald-600 mt-1">•</span>
                      <span>Su ile temas eden metal bileşenler</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-emerald-600 mt-1">•</span>
                      <span>Yüksek riskli korozyon bölgeleri</span>
                    </li>
                  </ul>

                  <ul className="space-y-2 text-slate-700">
                    <li className="flex items-start gap-2">
                      <span className="text-emerald-600 mt-1">•</span>
                      <span>Yapay zeka destekli görsel patern analizi</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-emerald-600 mt-1">•</span>
                      <span>Risk sınıflandırması (Düşük / Orta / Yüksek)</span>
                    </li>
                  </ul>

                  <p className="text-sm text-slate-500 italic mt-4">
                    Yalnızca görsel tespit — tahribatlı test veya sertifikasyon yok.
                  </p>
                </div>
              </div>

              {/* 3. Pre-Survey Intelligence */}
              <div className="bg-gradient-to-br from-emerald-50 to-white rounded-2xl shadow-lg p-8 border-2 border-emerald-200">
                <div className="flex items-start gap-4 mb-4">
                  <div className="bg-emerald-700 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg flex-shrink-0">
                    3
                  </div>
                  <h4 className="text-2xl font-bold text-slate-800">
                    Survey Öncesi İnceleme (Bağlayıcı Değil)
                  </h4>
                </div>

                <div className="ml-14">
                  <p className="text-slate-600 mb-4 font-medium">Bir karar destek katmanı, teknik anket değil</p>

                  <p className="font-semibold text-slate-800 mb-2">Kapsar:</p>
                  <ul className="space-y-2 text-slate-700 mb-4">
                    <li className="flex items-start gap-2">
                      <span className="text-emerald-600 mt-1">•</span>
                      <span>Erken korozyon göstergeleri</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-emerald-600 mt-1">•</span>
                      <span>Yüzey bozulma desenleri</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-emerald-600 mt-1">•</span>
                      <span>Görünür arızadan önce anomali tespiti</span>
                    </li>
                  </ul>

                  <p className="font-semibold text-slate-800 mb-2">Amaç:</p>
                  <ul className="space-y-2 text-slate-700 mb-4">
                    <li className="flex items-start gap-2">
                      <span className="text-emerald-600 mt-1">•</span>
                      <span>Bakım planlamasını destekleme</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-emerald-600 mt-1">•</span>
                      <span>Denetim alanlarına öncelik verme</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-emerald-600 mt-1">•</span>
                      <span>Gereksiz anket veya onarım maliyetlerini azaltma</span>
                    </li>
                  </ul>

                  <p className="text-sm text-red-600 font-semibold italic">
                    Bu bir anket, sertifikasyon veya düzenleyici denetim değildir.
                  </p>
                </div>
              </div>

              {/* 4. Individual Yacht Pre-Survey Intelligence */}
              <div className="bg-gradient-to-br from-emerald-50 to-white rounded-2xl shadow-lg p-8 border-2 border-emerald-200">
                <div className="flex items-start gap-4 mb-4">
                  <div className="bg-emerald-700 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg flex-shrink-0">
                    4
                  </div>
                  <h4 className="text-2xl font-bold text-slate-800">
                    Bireysel Yat Survey Öncesi İnceleme (Opsiyonel Eklenti)
                  </h4>
                </div>

                <div className="ml-14">
                  <p className="text-emerald-700 font-semibold text-lg mb-3">Yapay Zeka Destekli Görsel Risk Tespiti</p>

                  <ul className="space-y-2 text-slate-700 mb-4">
                    <li className="flex items-start gap-2">
                      <span className="text-emerald-600 mt-1">•</span>
                      <span>Gövde yüzeyi görsel analizi</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-emerald-600 mt-1">•</span>
                      <span>Erken ozmoz risk göstergeleri (yalnızca görsel desenler)</span>
                    </li>
                  </ul>

                  <p className="font-semibold text-slate-800 mb-2">Sintine durumu analizi:</p>
                  <ul className="space-y-2 text-slate-700 mb-4">
                    <li className="flex items-start gap-2">
                      <span className="text-emerald-600 mt-1">•</span>
                      <span>Durgun su</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-emerald-600 mt-1">•</span>
                      <span>Yağ veya kirlenme belirtileri</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-emerald-600 mt-1">•</span>
                      <span>Korozyona eğilimli temas alanları</span>
                    </li>
                  </ul>

                  <p className="font-semibold text-slate-800 mb-2">Aracılığıyla:</p>
                  <ul className="space-y-2 text-slate-700 mb-4">
                    <li className="flex items-start gap-2">
                      <span className="text-emerald-600 mt-1">•</span>
                      <span>Sualtı kamera görüntüleri</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-emerald-600 mt-1">•</span>
                      <span>Mobil uygulama görüntü/video yüklemeleri</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-emerald-600 mt-1">•</span>
                      <span>Yapay zeka destekli risk etiketleme</span>
                    </li>
                  </ul>

                  <p className="text-sm text-slate-600 italic">
                    Erken uyarı sinyalleri sağlar — profesyonel anketörlerin yerini almaz.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Measurement & Reporting Methodology */}
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-3xl shadow-2xl p-10 text-white">
            <h3 className="text-4xl font-bold mb-8 text-center">
              Ölçüm ve Raporlama Metodolojisi (Faz 1)
            </h3>

            <div className="max-w-4xl mx-auto">
              <div className="mb-6">
                <h4 className="text-2xl font-bold text-emerald-400 mb-4">Ölçüm Sıklığı:</h4>
                <ul className="space-y-3 text-lg">
                  <li className="flex items-start gap-3">
                    <span className="text-emerald-400 font-bold mt-1">→</span>
                    <span>Temel ölçüm</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-emerald-400 font-bold mt-1">→</span>
                    <span>Ay 1 takibi</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-emerald-400 font-bold mt-1">→</span>
                    <span>Ay 2 takibi</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white/10 rounded-xl p-6 backdrop-blur-sm">
                <p className="text-xl font-semibold text-center">
                  <span className="text-emerald-400">Toplam:</span> 2 ay boyunca 3 ölçüm
                </p>
                <p className="text-lg text-center mt-3 text-emerald-200">
                  Çıktı: Eğilim tabanlı temel istihbarat raporu
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-bold text-slate-800 mb-16 text-center">Nasıl Çalışır</h2>
          <div className="grid md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="flex items-center justify-center mb-6">
                <Upload className="w-20 h-20 text-emerald-600" strokeWidth={1.5} />
              </div>
              <h3 className="text-2xl font-bold text-emerald-700 mb-4 uppercase tracking-wide">Veri Toplama</h3>
              <p className="text-slate-600 leading-relaxed text-lg">
                Mevcut kaynaklardan veri toplar (CP günlükleri, çevre raporları)
              </p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center mb-6">
                <LineChart className="w-20 h-20 text-emerald-600" strokeWidth={1.5} />
              </div>
              <h3 className="text-2xl font-bold text-emerald-700 mb-4 uppercase tracking-wide">Analiz</h3>
              <p className="text-slate-600 leading-relaxed text-lg">
                Korozyon risk skorları ve bakım öncelik listeleri oluşturmak için verileri analiz eder
              </p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center mb-6">
                <Monitor className="w-20 h-20 text-emerald-600" strokeWidth={1.5} />
              </div>
              <h3 className="text-2xl font-bold text-emerald-700 mb-4 uppercase tracking-wide">Sonuçlar</h3>
              <p className="text-slate-600 leading-relaxed text-lg">
                Sonuçları sezgisel bir gösterge paneli ve kapsamlı raporlar aracılığıyla sunar
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* MareTech Intelligence App */}
      <section className="py-20 px-6 bg-gradient-to-b from-emerald-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold text-slate-800 mb-4">MareTech Intelligence Uygulaması</h2>
            <p className="text-2xl text-slate-600 max-w-3xl mx-auto mb-12">
              Üç fazla uyumlu Mobil Uygulama: Maretech Uno, Duo, Trio
            </p>

            {/* App Screenshots */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-6xl mx-auto mb-16">
              <div className="rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition">
                <img
                  src="/ccccc.png"
                  alt="MareTech App - AI Powered Fouling Detection"
                  className="w-full h-auto"
                />
              </div>
              <div className="rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition">
                <img
                  src="/bbbb.png"
                  alt="MareTech App - AI Powered Corrosion Detection"
                  className="w-full h-auto"
                />
              </div>
              <div className="rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition">
                <img
                  src="/app_screen_01.png"
                  alt="MareTech App - High Corrosion Risk Alert"
                  className="w-full h-auto"
                />
              </div>
              <div className="rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition">
                <img
                  src="/aaaa.png"
                  alt="MareTech App - Temperature History"
                  className="w-full h-auto"
                />
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {/* AI Detection */}
            <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition">
              <div className="flex items-center gap-4 mb-3">
                <div className="bg-emerald-100 w-12 h-12 rounded-full flex items-center justify-center">
                  <Camera className="w-6 h-6 text-emerald-700" />
                </div>
                <h3 className="text-2xl font-bold text-slate-800">Yapay Zeka Destekli Tespit</h3>
              </div>
              <p className="text-slate-600 text-lg">
                Yapay zeka, korozyonu otomatik olarak tespit etmek için fotoğrafları analiz eder
              </p>
            </div>

            {/* Dashboard */}
            <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition">
              <div className="flex items-center gap-4 mb-3">
                <div className="bg-emerald-100 w-12 h-12 rounded-full flex items-center justify-center">
                  <BarChart3 className="w-6 h-6 text-emerald-700" />
                </div>
                <h3 className="text-2xl font-bold text-slate-800">Gösterge Paneli</h3>
              </div>
              <p className="text-slate-600 text-lg">
                Gerçek zamanlı sağlık skorları, risk seviyeleri ve anlık uyarılar
              </p>
            </div>

            {/* Reports */}
            <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition">
              <div className="flex items-center gap-4 mb-3">
                <div className="bg-slate-100 w-12 h-12 rounded-full flex items-center justify-center">
                  <FileText className="w-6 h-6 text-slate-600" />
                </div>
                <h3 className="text-2xl font-bold text-slate-800">Raporlar</h3>
              </div>
              <p className="text-slate-600 text-lg">
                Detaylı analitik ve önerilerle aylık PDF raporları
              </p>
            </div>

            {/* Live Help Chat */}
            <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition">
              <div className="flex items-center gap-4 mb-3">
                <div className="bg-emerald-100 w-12 h-12 rounded-full flex items-center justify-center">
                  <MessageSquare className="w-6 h-6 text-emerald-700" />
                </div>
                <h3 className="text-2xl font-bold text-slate-800">Canlı Yardım Sohbeti</h3>
              </div>
              <p className="text-slate-600 text-lg">
                Korozyon uzmanlarından anlık destek ve teknik yardım
              </p>
            </div>
          </div>

          <div className="mt-16 text-center">
            <div className="inline-flex items-center gap-3 bg-white rounded-2xl shadow-lg px-8 py-4">
              <Award className="w-8 h-8 text-emerald-700" />
              <p className="text-xl font-semibold text-slate-800">
                Maretech Uno, Duo ve Trio çözümleriyle uyumlu
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Marine Health Platform & App Benefits */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          {/* Hero Image */}
          <div className="rounded-3xl overflow-hidden shadow-2xl mb-16">
            <img
              src="/bd27345af4c5e78674a63ca1978e0c09_l.jpg"
              alt="Marina aerial view"
              className="w-full h-auto"
            />
          </div>

          {/* Title */}
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold text-slate-800 mb-6">
              Deniz Sağlığı Platformu ve Uygulama Avantajları
            </h2>
          </div>

          {/* Main Features */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            <div className="bg-gradient-to-br from-emerald-50 to-white rounded-xl p-6 border border-emerald-100">
              <p className="text-slate-700 leading-relaxed text-lg">
                <span className="text-emerald-600 font-bold">🔹</span> Marinalar ve marina altyapısı (iskeleler, metal yapılar, bağlantı noktaları, açık yüzeyler) genelinde korozyon riskini değerlendirmek için yapay zeka destekli analiz ve veri modellemesi kullanır
              </p>
            </div>
            <div className="bg-gradient-to-br from-emerald-50 to-white rounded-xl p-6 border border-emerald-100">
              <p className="text-slate-700 leading-relaxed text-lg">
                <span className="text-emerald-600 font-bold">🔹</span> Fotoğraflar, çevresel veriler ve manuel saha gözlemlerinin kombinasyonunu kullanarak korozyon ve yüzey bozulma eğilimlerini takip eder
              </p>
            </div>
            <div className="bg-gradient-to-br from-emerald-50 to-white rounded-xl p-6 border border-emerald-100">
              <p className="text-slate-700 leading-relaxed text-lg">
                <span className="text-emerald-600 font-bold">🔹</span> Korozyonun hızlandığı alanları belirlemek için iskele tabanlı risk haritaları oluşturur
              </p>
            </div>
            <div className="bg-gradient-to-br from-emerald-50 to-white rounded-xl p-6 border border-emerald-100">
              <p className="text-slate-700 leading-relaxed text-lg">
                <span className="text-emerald-600 font-bold">🔹</span> Korozyon riskinin artıp artmadığını, sabitlenip sabitlenmediğini veya iyileşip iyileşmediğini anlamak için zamana dayalı karşılaştırmalar sağlar
              </p>
            </div>
            <div className="bg-gradient-to-br from-emerald-50 to-white rounded-xl p-6 border border-emerald-100">
              <p className="text-slate-700 leading-relaxed text-lg">
                <span className="text-emerald-600 font-bold">🔹</span> Ertelenen bakımın potansiyel mali etkisini tahmin ederek veriye dayalı karar almayı mümkün kılar
              </p>
            </div>
            <div className="bg-gradient-to-br from-emerald-50 to-white rounded-xl p-6 border border-emerald-100">
              <p className="text-slate-700 leading-relaxed text-lg">
                <span className="text-emerald-600 font-bold">🔹</span> Yönetime varlık durumunun tek ve anlaşılması kolay bir genel görünümünü sunan net bir Marina Sağlık Skoru sağlar
              </p>
            </div>
          </div>

          {/* Advanced Dashboard & Analytics */}
          <div className="bg-gradient-to-br from-slate-50 to-white rounded-3xl p-10 mb-12 shadow-lg">
            <h3 className="text-4xl font-bold text-slate-800 mb-8 flex items-center gap-3">
              <BarChart3 className="w-8 h-8 text-emerald-700" />
              Gelişmiş Gösterge Paneli ve Analitik
            </h3>

            <div className="grid md:grid-cols-3 gap-8">
              <div>
                <h4 className="text-2xl font-bold text-emerald-700 mb-4">🔹 Güncel Risk Genel Görünümü</h4>
                <ul className="space-y-2 text-slate-700 text-lg">
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 mt-1">•</span>
                    <span>Sıcaklık</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 mt-1">•</span>
                    <span>Nem / Rutubet</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 mt-1">•</span>
                    <span>Tuzluluk / İletkenlik</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 mt-1">•</span>
                    <span>Genel korozyon risk seviyesi (Düşük / Orta / Yüksek)</span>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="text-2xl font-bold text-emerald-700 mb-4">🔹 Geçmiş ve Eğilim Analizi</h4>
                <ul className="space-y-2 text-slate-700 text-lg">
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 mt-1">•</span>
                    <span>Günlük, aylık ve mevsimsel eğilim grafikleri</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 mt-1">•</span>
                    <span>Tarihsel risk seviyelerinin karşılaştırması</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 mt-1">•</span>
                    <span>Anormal bozulma paternlerinin erken tespiti</span>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="text-2xl font-bold text-emerald-700 mb-4">🔹 İskele Tabanlı Görselleştirme</h4>
                <ul className="space-y-2 text-slate-700 text-lg">
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 mt-1">•</span>
                    <span>İskele seviyesi segmentasyon (İskele A, B, C, vb.)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 mt-1">•</span>
                    <span>Yerelleştirilmiş korozyon risk yoğunluğu</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 mt-1">•</span>
                    <span>Önceliklendirilmiş bakım bölgeleri</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* AI-Assisted Analysis */}
          <div className="bg-gradient-to-br from-emerald-600 to-emerald-700 rounded-3xl p-10 text-white mb-12 shadow-xl">
            <h3 className="text-4xl font-bold mb-8 flex items-center gap-3">
              <Cpu className="w-8 h-8" />
              Yapay Zeka Destekli Analiz ve Karar Desteği
            </h3>

            <div className="grid md:grid-cols-3 gap-8">
              <div>
                <h4 className="text-2xl font-bold mb-4">🔹 Korozyon Risk Sınıflandırması</h4>
                <p className="text-emerald-50 leading-relaxed text-lg">
                  Yüzey durumu, çevresel maruz kalma ve tarihsel paternlere dayalı olarak korozyon riskini otomatik olarak sınıflandırır.
                </p>
              </div>

              <div>
                <h4 className="text-2xl font-bold mb-4">🔹 Eğilim Tabanlı Erken Uyarı</h4>
                <p className="text-emerald-50 leading-relaxed text-lg">
                  Görünür hasar kritik hale gelmeden önce bile hızlanan bozulmayı tespit eder.
                </p>
              </div>

              <div>
                <h4 className="text-2xl font-bold mb-4">🔹 Eylem Önerileri</h4>
                <ul className="space-y-2 text-emerald-50 text-lg">
                  <li>"İzleme önerilir"</li>
                  <li>"Bakım planlanmalı"</li>
                  <li>"Ertelenen eylem artan maliyete yol açabilir"</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Reporting & Communication */}
          <div className="bg-gradient-to-br from-slate-50 to-white rounded-3xl p-10 mb-12 shadow-lg">
            <h3 className="text-4xl font-bold text-slate-800 mb-8 flex items-center gap-3">
              <FileText className="w-8 h-8 text-emerald-700" />
              Raporlama ve İletişim
            </h3>

            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h4 className="text-2xl font-bold text-emerald-700 mb-4">🔹 Otomatik Aylık PDF Raporları</h4>
                <ul className="space-y-2 text-slate-700 text-lg">
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 mt-1">•</span>
                    <span>Marina yönetimi için tasarlanmış</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 mt-1">•</span>
                    <span>Belediyeler, denetçiler ve sigorta paydaşları için uygun</span>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="text-2xl font-bold text-emerald-700 mb-4">🔹 Yönetici Özet Görünümü</h4>
                <ul className="space-y-2 text-slate-700 text-lg">
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 mt-1">•</span>
                    <span>Teknik olmayan, karar odaklı içgörüler</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 mt-1">•</span>
                    <span>Riskler ve önceliklerin net açıklaması</span>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="text-2xl font-bold text-emerald-700 mb-4">🔹 Otomatik E-posta Bildirimleri</h4>
                <ul className="space-y-2 text-slate-700 text-lg">
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 mt-1">•</span>
                    <span>Risk seviyeleri değiştiğinde uyarılar</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 mt-1">•</span>
                    <span>Kritik eşikler aşıldığında bildirimler</span>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="text-2xl font-bold text-emerald-700 mb-4">🔹 Çevrimdışı Saha Operasyonu (Faz 1 / Pilot)</h4>
                <ul className="space-y-2 text-slate-700 text-lg">
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 mt-1">•</span>
                    <span>Yerinde veri ve fotoğraf yakalama</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 mt-1">•</span>
                    <span>Manuel notlar ve gözlemler</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 mt-1">•</span>
                    <span>Çevrimiçi olunduğunda veri senkronizasyonu</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Additional Capabilities */}
          <div className="bg-gradient-to-br from-emerald-50 to-white rounded-3xl p-10 shadow-lg border-2 border-emerald-200">
            <h3 className="text-4xl font-bold text-slate-800 mb-8 flex items-center gap-3">
              <Award className="w-8 h-8 text-emerald-700" />
              Ek Yetenekler
            </h3>

            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h4 className="text-2xl font-bold text-emerald-700 mb-4">🔹 Marina Kıyaslama</h4>
                <p className="text-slate-700 italic text-lg">
                  "Marinamın korozyon riski benzer marinalara kıyasla nasıl?"
                </p>
              </div>

              <div>
                <h4 className="text-2xl font-bold text-emerald-700 mb-4">🔹 Bakım Karar Günlüğü</h4>
                <ul className="space-y-2 text-slate-700 text-lg">
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 mt-1">•</span>
                    <span>Yürütülen müdahaleleri kaydetme</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 mt-1">•</span>
                    <span>Bakım eylemlerinden sonra risk azalmasını ölçme</span>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="text-2xl font-bold text-emerald-700 mb-4">🔹 Büyüyen Korozyon İstihbarat Kütüphanesi</h4>
                <ul className="space-y-2 text-slate-700 text-lg">
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 mt-1">•</span>
                    <span>Her yeni marina referans veri setini güçlendirir</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 mt-1">•</span>
                    <span>Malzeme, çevre ve zaman arasında daha derin korelasyonlar</span>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="text-2xl font-bold text-emerald-700 mb-4">🔹 Sigorta ve Yatırıma Hazır Çıktılar (Gelecek Fazlar)</h4>
                <ul className="space-y-2 text-slate-700 text-lg">
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 mt-1">•</span>
                    <span>Risk azaltma özetleri</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 mt-1">•</span>
                    <span>Uzun vadeli altyapı koruma göstergeleri</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Plans */}
      <section className="py-20 px-6 bg-gradient-to-b from-emerald-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold text-slate-800 mb-6">
              Fiyatlandırma — Faz 1
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {/* MareTech UNO */}
            <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition border border-slate-200">
              <h3 className="text-3xl font-bold text-slate-800 mb-2">MareTech UNO</h3>
              <p className="text-emerald-700 font-semibold mb-4 text-xl">Temel Risk İncelemesi</p>

              <div className="mb-6 pt-6 border-t border-slate-200">
                <p className="text-3xl font-bold text-slate-800 mb-2">$1,500'den başlayan<span className="text-lg font-normal text-slate-600">/ay</span></p>
                <p className="text-base text-slate-600 font-medium mt-4 mb-2">Şunlara göre ölçeklenir:</p>
                <ul className="space-y-1 text-slate-600 text-sm ml-4">
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600">•</span>
                    <span>Marina büyüklüğü</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600">•</span>
                    <span>İskele sayısı</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600">•</span>
                    <span>Denetim kapsamı</span>
                  </li>
                </ul>
              </div>

              <div className="mb-6">
                <h4 className="font-semibold text-slate-800 mb-3 text-lg">İçerir:</h4>
                <ul className="space-y-2 text-slate-600 text-base">
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>MareTech Intelligence Uygulaması</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>Faz 1 temel değerlendirme</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>Kamera tabanlı görsel analiz</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>Aylık raporlama</span>
                  </li>
                </ul>
              </div>

              <a
                href="#contact"
                className="block w-full bg-emerald-700 hover:bg-emerald-800 text-white text-center font-semibold py-3 rounded-lg transition"
              >
                Ücretsiz Demo — Faz 1 Pilot
              </a>
            </div>

            {/* MareTech DUO */}
            <div className="bg-white rounded-2xl shadow-xl p-8 hover:shadow-2xl transition border-2 border-emerald-700 relative">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-emerald-700 text-white px-4 py-1 rounded-full text-sm font-semibold">
                En Popüler
              </div>

              <h3 className="text-3xl font-bold text-slate-800 mb-2 mt-2">MareTech DUO</h3>
              <p className="text-emerald-700 font-semibold mb-4 text-xl">Sürekli Risk İzleme</p>

              <div className="mb-6">
                <p className="text-base text-slate-600 font-medium mb-4">En uygun: Sürekli risk görünürlüğü gerektiren büyüyen marinalar</p>
              </div>

              <div className="mb-6">
                <h4 className="font-semibold text-slate-800 mb-3 text-lg">İçerikler:</h4>
                <ul className="space-y-2 text-slate-600 text-base">
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>UNO'daki her şey</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>MareTech Intelligence Uygulaması (dahil)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>Sürekli risk eğilimi izleme</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>Hibrit veri alımı (manuel + mevcut sensörler)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>Otomatik uyarılar ve eşik bildirimleri</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>Gelişmiş raporlama ve geçmiş karşılaştırmalar</span>
                  </li>
                </ul>
              </div>

              <div className="mb-6 pt-6 border-t border-slate-200">
                <h4 className="font-semibold text-slate-800 mb-2">Fiyatlandırma:</h4>
                <p className="text-3xl font-bold text-slate-800 mb-2">Konuşalım</p>
                <p className="text-sm text-slate-600">Marina ölçeği ve izleme kapsamına göre özelleştirilmiş</p>
              </div>

              <a
                href="#contact"
                className="block w-full bg-emerald-700 hover:bg-emerald-800 text-white text-center font-semibold py-3 rounded-lg transition"
              >
                Ücretsiz Demo (Faz 2)
              </a>
            </div>

            {/* MareTech TRIO */}
            <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition border border-slate-200">
              <h3 className="text-3xl font-bold text-slate-800 mb-2">MareTech TRIO</h3>
              <p className="text-emerald-700 font-semibold mb-4 text-xl">Tahmine Dayalı Varlık Koruma</p>

              <div className="mb-6">
                <p className="text-base text-slate-600 font-medium mb-4">En uygun: Büyük marinalar, yat limanları ve varlık yoğun operasyonlar</p>
              </div>

              <div className="mb-6">
                <h4 className="font-semibold text-slate-800 mb-3 text-lg">İçerikler:</h4>
                <ul className="space-y-2 text-slate-600 text-base">
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>DUO'daki her şey</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>MareTech Intelligence Uygulaması (dahil)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>Tahmine dayalı bakım içgörüleri</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>Uzun vadeli varlık koruma modellemesi</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>Marina kıyaslama ve risk tahmini</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>Yönetici seviyesi karar gösterge panelleri</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>Özel işe alım ve destek</span>
                  </li>
                </ul>
              </div>

              <div className="mb-6 pt-6 border-t border-slate-200">
                <h4 className="font-semibold text-slate-800 mb-2">Fiyatlandırma:</h4>
                <p className="text-3xl font-bold text-slate-800 mb-2">Konuşalım</p>
                <p className="text-sm text-slate-600">Özelleştirilmiş kurumsal fiyatlandırma</p>
              </div>

              <a
                href="#contact"
                className="block w-full bg-emerald-700 hover:bg-emerald-800 text-white text-center font-semibold py-3 rounded-lg transition"
              >
                Ücretsiz Demo (Faz 3)
              </a>
            </div>
          </div>

          {/* Individual Yacht Owners Mini Pricing Card */}
          <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl shadow-lg p-8 mb-12 border-2 border-blue-200">
            <div className="max-w-4xl mx-auto">
              <h3 className="text-3xl font-bold text-slate-800 mb-2">Survey Öncesi İnceleme (Faz 1)</h3>
              <p className="text-blue-700 font-semibold mb-6 text-lg">Bireysel Yat Sahipleri İçin</p>

              <div className="mb-6">
                <p className="text-base text-slate-600 font-medium">
                  <span className="font-bold text-slate-800">En uygun:</span> Resmi anketlerden önce erken risk görünürlüğü arayan sahipler
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8 mb-6">
                <div>
                  <h4 className="font-semibold text-slate-800 mb-3 text-lg">İçerir:</h4>
                  <ul className="space-y-2 text-slate-600 text-base">
                    <li className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                      <span>Yapay zeka destekli gövde görsel analizi</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                      <span>Erken ozmoz risk göstergeleri (bağlayıcı değil)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                      <span>Sintine durumu görsel değerlendirmesi</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                      <span>MareTech Intelligence Uygulaması aracılığıyla dijital risk özeti</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-white rounded-xl p-6 border border-blue-200">
                  <h4 className="font-semibold text-slate-800 mb-3 text-lg">Fiyatlandırma:</h4>
                  <div className="mb-4">
                    <p className="text-3xl font-bold text-slate-800 mb-1">$149'dan başlayan</p>
                    <p className="text-sm text-slate-600">değerlendirme başına</p>
                  </div>
                  <div className="pt-4 border-t border-slate-200">
                    <p className="text-base text-slate-600 mb-2">veya</p>
                    <p className="text-2xl font-bold text-slate-800 mb-1">$29<span className="text-base font-normal text-slate-600">/ay</span></p>
                    <p className="text-sm text-slate-600">devam eden temel takip için</p>
                  </div>
                </div>
              </div>

              <a
                href="#contact"
                className="inline-block bg-blue-700 hover:bg-blue-800 text-white text-center font-semibold px-8 py-3 rounded-lg transition"
              >
                Survey Öncesi İncelemeı Deneyin
              </a>
            </div>
          </div>

          {/* Important Pricing Note */}
          <div className="bg-slate-50 rounded-xl p-6 mb-8 border border-slate-200">
            <p className="text-base text-slate-600 leading-relaxed">
              <span className="font-semibold text-slate-800 text-lg">Önemli:</span> Tüm planlar MareTech Intelligence Uygulamasına erişim içerir.
              UNO fiyatlandırması, ilk pilot aşamasından sonra marina büyüklüğüne göre ölçeklenir.
              DUO ve TRIO planları, operasyonel kapsam ve veri entegrasyon ihtiyaçlarına göre özelleştirilir.
            </p>
          </div>

          {/* Micro CTA */}
          <div className="text-center bg-white rounded-2xl shadow-lg p-8 border border-emerald-100">
            <p className="text-xl text-slate-700 mb-4">
              Marinanız için hangi planın uygun olduğundan emin değil misiniz?
            </p>
            <a
              href="#contact"
              className="inline-block bg-emerald-700 hover:bg-emerald-800 text-white font-semibold px-8 py-3 rounded-lg transition"
            >
              Pilot programımıza katılın ve ücretsiz demo ile başlayın
            </a>
          </div>
        </div>
      </section>

      {/* Standards & Industry References */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-5xl md:text-6xl font-bold text-slate-800 mb-4">
              Standartlar ve Endüstri Referansları
            </h2>
            <p className="text-2xl text-slate-600 max-w-3xl mx-auto">
              Çözümlerimiz, deniz korozyonu yönetiminde uluslararası kabul görmüş standartlar ve en iyi uygulamalarla uyumludur
            </p>
          </div>

          <div className="bg-gradient-to-br from-slate-50 to-white rounded-3xl shadow-xl p-12 border border-slate-200">
            <img
              src="/basliksiz-1.png"
              alt="Industry Standards and References - World Corrosion Organization, RYA, ABYC, IMCA, TYF"
              className="w-full h-auto"
            />
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 bg-gradient-to-b from-emerald-50 to-emerald-100">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-5xl font-bold text-slate-800 mb-4">İletişime Geçin</h2>
            <p className="text-2xl text-slate-600">Pilot programımıza katılın ve MareTech İstihbaratı deneyimleyin</p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl overflow-hidden grid md:grid-cols-2 gap-0">
            {/* Image Column */}
            <div className="hidden md:block bg-slate-50">
              <img
                src="/osmosis-treatment-service-mallorca-analysis.png"
                alt="Marina with luxury yachts"
                className="w-full h-full object-contain"
              />
            </div>

            {/* Form Column */}
            <div className="p-8 md:p-10">
              <form className="space-y-5">
              <div>
                <label className="block text-base font-medium text-slate-700 mb-2">
                  Adınız
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
                  <input
                    type="text"
                    className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-700 focus:border-transparent outline-none"
                    placeholder="Ahmet Yılmaz"
                  />
                </div>
              </div>

              <div>
                <label className="block text-base font-medium text-slate-700 mb-2">
                  E-posta Adresi
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
                  <input
                    type="email"
                    className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-700 focus:border-transparent outline-none"
                    placeholder="ahmet@ornek.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-base font-medium text-slate-700 mb-2">
                  Telefon Numarası
                </label>
                <div className="relative">
                  <Phone className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
                  <input
                    type="tel"
                    className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-700 focus:border-transparent outline-none"
                    placeholder="+90 (555) 123-4567"
                  />
                </div>
              </div>

              <div>
                <label className="block text-base font-medium text-slate-700 mb-2">
                  Mesaj
                </label>
                <textarea
                  rows={3}
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-700 focus:border-transparent outline-none resize-none"
                  placeholder="Lütfen marinanız hakkındaki önemli detayları paylaşın."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-emerald-900 text-white font-semibold py-4 rounded-lg hover:bg-emerald-800 transition"
              >
                Sorgulama Gönder
              </button>
            </form>

            <div className="mt-8 pt-6 border-t border-slate-200">
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-slate-800 mb-2 flex items-center gap-2 text-lg">
                    <Shield className="w-5 h-5 text-emerald-700" />
                    Pilot Program
                  </h3>
                  <p className="text-slate-600 text-base">
                    Pilot programımıza başvurun ve 2 haftalık ücretsiz deneme sürümüne özel erişim kazanın.
                  </p>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-emerald-700" />
                    <div>
                      <p className="text-sm text-slate-500">Demo sorguları için</p>
                      <a href="mailto:demo@maretech.co" className="text-emerald-700 hover:text-emerald-800 font-medium text-base">
                        demo@maretech.co
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-emerald-700" />
                    <div>
                      <p className="text-sm text-slate-500">Satış ekibi</p>
                      <a href="mailto:sales@maretech.co" className="text-emerald-700 hover:text-emerald-800 font-medium text-base">
                        sales@maretech.co
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-16 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Footer Logo */}
          <div className="flex items-center justify-center mb-12">
            <img
              src="/301525878_571994158049537_5811308629808018954_n.png"
              alt="MareTech Logo"
              className="h-14 brightness-0 invert"
            />
          </div>

          {/* Footer Columns */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            {/* Column 1: Quick Links */}
            <div>
              <h3 className="text-xl font-bold text-white mb-4">Hızlı Bağlantılar</h3>
              <ul className="space-y-3 text-base">
                <li>
                  <a href="#" className="text-slate-400 hover:text-emerald-400 transition">Hakkımızda</a>
                </li>
                <li>
                  <a href="#solutions" className="text-slate-400 hover:text-emerald-400 transition">Çözümler</a>
                </li>
                <li>
                  <a href="#" className="text-slate-400 hover:text-emerald-400 transition">Fiyatlandırma</a>
                </li>
                <li>
                  <a href="#" className="text-slate-400 hover:text-emerald-400 transition">Ortaklarımız</a>
                </li>
                <li>
                  <a href="#" className="text-slate-400 hover:text-emerald-400 transition">Destek</a>
                </li>
                <li>
                  <a href="#contact" className="text-slate-400 hover:text-emerald-400 transition">İletişim</a>
                </li>
              </ul>
              {/* Social Icons */}
              <div className="flex items-center gap-4 mt-6">
                <a href="#" className="text-slate-400 hover:text-emerald-400 transition" aria-label="Twitter">
                  <Twitter className="w-5 h-5" />
                </a>
                <a href="#" className="text-slate-400 hover:text-emerald-400 transition" aria-label="LinkedIn">
                  <Linkedin className="w-5 h-5" />
                </a>
                <a href="#" className="text-slate-400 hover:text-emerald-400 transition" aria-label="YouTube">
                  <Youtube className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Column 2: Resources */}
            <div>
              <h3 className="text-xl font-bold text-white mb-4">Kaynaklar</h3>
              <ul className="space-y-3 text-base">
                <li>
                  <a href="#" className="text-slate-400 hover:text-emerald-400 transition">Vaka Çalışmaları</a>
                </li>
                <li>
                  <a href="#" className="text-slate-400 hover:text-emerald-400 transition">Haklar ve İzinler</a>
                </li>
                <li>
                  <a href="#" className="text-slate-400 hover:text-emerald-400 transition">Gizlilik Politikası</a>
                </li>
                <li>
                  <a href="#" className="text-slate-400 hover:text-emerald-400 transition">Hizmet Şartları</a>
                </li>
                <li>
                  <a href="#" className="text-slate-400 hover:text-emerald-400 transition">Çerez Politikası</a>
                </li>
              </ul>
            </div>

            {/* Column 3: Empty column for spacing */}
            <div className="hidden lg:block"></div>

            {/* Column 4: Contact Us */}
            <div>
              <h3 className="text-xl font-bold text-white mb-4">Bize Ulaşın</h3>
              <div className="space-y-4 text-slate-400">
                <div>
                  <p className="font-semibold text-white mb-2 text-lg">Maretech Ofis</p>
                  <p className="text-base leading-relaxed flex items-start gap-2">
                    <MapPin className="w-4 h-4 mt-1 flex-shrink-0" />
                    <span>Balmumcu, Barbaros Blv. İba Blokları No:2 32-2, 34349 Beşiktaş/İstanbul</span>
                  </p>
                </div>
                <div className="text-base">
                  <p className="flex items-center gap-2">
                    <Phone className="w-4 h-4" />
                    <span>(0212) 258 90 01</span>
                  </p>
                  <p className="mt-1 text-slate-500">V.N: 2710369691</p>
                </div>
                <div className="text-base space-y-2">
                  <div>
                    <p className="text-slate-500 text-xs">Demo Sorguları:</p>
                    <a href="mailto:demo@maretech.co" className="text-emerald-400 hover:text-emerald-300 transition flex items-center gap-2">
                      <Mail className="w-4 h-4" />
                      demo@maretech.co
                    </a>
                  </div>
                  <div>
                    <p className="text-slate-500 text-xs">Anket Ekibi:</p>
                    <a href="mailto:surveys@maretech.co" className="text-emerald-400 hover:text-emerald-300 transition flex items-center gap-2">
                      <Mail className="w-4 h-4" />
                      surveys@maretech.co
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Legal Disclaimer */}
          <div className="pt-8 border-t border-slate-800">
            <div className="bg-slate-800 rounded-lg p-6 mb-8">
              <h4 className="text-emerald-400 font-semibold mb-3 text-lg">Yasal Feragatname</h4>
              <p className="text-slate-400 text-sm leading-relaxed">
                MareTech UNO yalnızca görsel risk istihbaratı ve erken göstergeler sağlar.
                Profesyonel anketlerin, sertifikaların veya düzenleyici denetimlerin yerini almaz.
              </p>
            </div>
          </div>

          {/* Footer Bottom */}
          <div className="pt-4 text-center">
            <p className="text-slate-500 text-sm">© 2025 Maretech. Tüm hakları saklıdır.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
