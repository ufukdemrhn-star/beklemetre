# Beklemetre 19

Mobil öncelikli bekleme takipçisi. Bu sürüm mevcut geçmiş koruma, takvim, analiz, rozet ve sayaç özelliklerine kariyer puanı, dokuz sayaç teması ve özgün ses efektleri ekler.

- Tamamlanmış en az bir dakikalık oturum: 30 XP.
- Geçmişte ilk kez ulaşılan her anlık eşik: 20 XP.
- Her yeni zaman rütbesi: 50 XP.
- İlk seviye için 100 XP, sonraki her seviye için önceki eşiğe göre 50 XP daha fazla gerekir.
- Aurora (3), Royal (5), Singularity (8); diğer altı tema başlangıçta kullanılabilir.
- XP tamamlanmış geçmişten türetilir, veri düzenlenince yeniden hesaplanır.

## Kullanım
PWA için bu dizini HTTPS üzerinden bütün olarak yayınlayın. Mevcut uygulamanın aynı adresinde güncelleme tarayıcıya bağlı olarak önceki açık sekmelerin kapatılıp yeniden açılmasını gerektirebilir.
İlk açılıştan önce mevcut sürümden JSON yedeği alın. Başka adresteki veya ayrı HTML kopyasındaki kayıtlar otomatik taşınmayabilir; Profil'den geri yükleyin. Sesler cihazın ilk etkileşimi sonrasında oynatılır.

## Test
Node.js 24 ile `node tests/check.cjs` çalıştırın. Gerçek cihazdaki ses ve animasyon davranışı cihaz testi gerektirir.
Fatura kes düğmesi oturum raporunda ve Beklemelerim ayrıntılarında bulunur. Tarih ve numara ilk oluşturmada kaydedilir. Zamanı değiştirilen kayıt için yeni belge oluşturulur. Numaralar cihazdaki kayıtlar için yereldir. Bu belgeler mizah amaçlıdır.
V17: Dört ek tutar ayrı ayrı hizmet bedelinden hesaplanır ve kuruşa yuvarlanır. Ara toplama %60 indirim uygulanır. Önceki sürümün belgeleri açıldığında yeni şablonda hesaplanır.

V18: Dört sabit bağlama çifti, fatura oluşturulurken rastgele seçilir ve kaydedilir. KDV, ÖTV, %40, %60 ve indirim hesapları aynı kalır. Eski belgelerde vize/final korunur. Yedi farklı ödül ve rapor sesi, Profil > Ödül efektlerini dene bölümünden ön izlenebilir.

V19: 21 rütbe, 21 anlık başarım, 21 özel rozet. Önceki aktif oturumların eşik sayaçları süreye göre taşınır. XP geçmişten yeniden hesaplandığında artabilir.
