# Atabey27 — Ultimate Edition v3.0 — Neon

## Açılış
ZIP'i bir klasöre çıkar ve index.html dosyasına çift tıkla. Kurulum, npm veya derleme gerekmez.

Yerel HTTP sunucusu tercih edersen bu klasörde çalıştır:

    python -m http.server 8765 --bind 127.0.0.1

Ardından http://127.0.0.1:8765 adresini aç.

## Bu sürümde
- Mavi / mor / pembe neon renk paleti, büyük tipografi, özgün yörünge ve monogram tasarımı.
- Projeye özel CSS önizlemeleri: mobil uygulama, sunucu paneli ve mini portföy.
- 320 pikselden geniş masaüstüne uyarlanan düzen ve mobil menü.
- Bütün bölümlerde açık / koyu tema ve yerel tema tercihi.
- Kategori filtreleri ve ihtiyaç / yaklaşım / özellikler içeren proje detayları.
- Ctrl+K veya Cmd+K hızlı menüsü, Türkçe arama, ok tuşları ve Enter desteği.
- Native dialog ile klavye odağı yönetimi, Escape ile kapatma ve odağı geri verme.
- E-posta adresi kopyalama ve doğru URL kodlamasıyla e-posta taslağı hazırlama.
- Kaydırma ilerlemesi, aktif bölüm, hafif giriş animasyonları ve masaüstü eğim efekti.
- Azaltılmış hareket tercihi, görünmeyen sekmede duraklatılan yazı animasyonu.
- JavaScript kapalıyken de görünen ana içerik; kütüphanesiz HTML/CSS/JS.
- Meta açıklamaları, Open Graph başlık/açıklaması ve SVG favicon.

## Dosyalar ve düzenleme
- index.html: içerik, proje kartları, iletişim bilgileri.
- style.css: renk değişkenleri, tasarım ve ekran boyutlarına göre düzenler.
- script.js: projects nesnesiyle detay içerikleri ve tüm etkileşimler.
- favicon.svg: tarayıcı simgesi.

E-posta adresini değiştirmek için index.html içindeki iletişim bağlantısını ve script.js içindeki emailAddress değerini değiştir. Proje kartının kısa metni index.html, ayrıntıları script.js içindeki projects nesnesindedir. Renkler style.css dosyasının başındaki :root değişkenlerinden değiştirilir.

## İletişim ve yayınlama
Form bir sunucuya mesaj göndermez. Kullanıcının e-posta uygulamasında doldurulmuş taslak açar; son gönderimi kullanıcı yapar. E-posta uygulaması yoksa adres kopyalanabilir. hello@atabey27.dev ve GitHub adresi kaynak projeden korunmuştur; yayına almadan önce sana ait çalışan adresler olduklarını kontrol et.

Mobil uygulama ve sunucu kartındaki önizlemeler CSS ile hazırlanmış temsili tasarımlardır. Tutarlar ve Online durumları gerçek zamanlı veri değildir. Kaynakta olmayan mağaza, canlı demo veya depo bağlantısı uydurulmamıştır.

Dosyalar herhangi bir statik barındırma servisine yüklenebilir. GitHub Pages yayın adresi: https://atabey27.github.io/ — kaynak dalı main, klasör / (root). Fontlar Google Fonts üzerinden yüklenir; internet olmadığında sistem fontlarıyla çalışır. Başka bir çalışma zamanı bağımlılığı yoktur.

## Doğrulama
Chromium tarayıcısında masaüstü, 1024, 768, 700, 390 ve 320 piksel genişliklerinde yatay taşma; filtreler; üç proje penceresi; klavye odağı; Türkçe komut araması; tema kalıcılığı; mobil menü; form doğrulaması; azaltılmış hareket ve doğrudan dosya açılışı kontrol edildi. Masaüstü, mobil ve açık tema ekran görüntüleri incelendi.

Ek kontroller: e-posta panoya kopyalama; Türkçe karakterler, &, #, %, + ve satır sonlarıyla mailto kodlaması; localStorage kapalıyken etkileşimlerin devam etmesi. Toplam 26 kontrol başarılı.

