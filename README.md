<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:1a1a2e,50:16213e,100:0f3460&height=200&section=header&text=SUBU%20BYS%20Extensions&fontSize=42&fontColor=e94560&fontAlignY=38&desc=Sakarya%20Uygulamalı%20Bilimler%20Üniversitesi%20BYS%20Portalı%20için%20Chrome%20Eklentileri&descAlignY=58&descSize=14&descColor=a8b2d8&animation=fadeIn" />

<br/>

[![Stars](https://img.shields.io/github/stars/alihanhoylu/subu-bys-extensions?style=for-the-badge&color=e94560&labelColor=1a1a2e)](https://github.com/alihanhoylu/subu-bys-extensions/stargazers)
[![Forks](https://img.shields.io/github/forks/alihanhoylu/subu-bys-extensions?style=for-the-badge&color=0f3460&labelColor=1a1a2e)](https://github.com/alihanhoylu/subu-bys-extensions/forks)
[![License](https://img.shields.io/badge/Lisans-MIT-e94560?style=for-the-badge&labelColor=1a1a2e)](LICENSE)
[![Chrome](https://img.shields.io/badge/Chrome-Manifest%20V3-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white&labelColor=1a1a2e)](https://developer.chrome.com/docs/extensions/)

<br/>

> **BYS portalını daha kullanışlı hale getiren 5 ücretsiz Chrome eklentisi.**
> Öğrenci hayatını kolaylaştırmak için geliştirildi. 🎓

<br/>

</div>

---

## ✨ Eklentiler

<div align="center">

| # | Eklenti | Açıklama |
|:-:|---------|----------|
| 1 | 🔍 [**Duyuru Arama**](#-duyuru-arama) | BYS duyurularında anlık arama |
| 2 | 🖼️ [**Arka Plan Fotoğrafı**](#️-arka-plan-fotoğrafı) | Giriş ekranını kişiselleştir |
| 3 | 💗 [**Ders Adı Rozeti**](#-ders-adı-rozeti) | Duyurularda ders adını göster |
| 4 | 📊 [**Not Ortalamasını Gizle**](#-not-ortalamasını-gizle) | GNO grafiğini gizle/göster |
| 5 | 🧑‍💻 [**Profil Fotoğrafı**](#-profil-fotoğrafı) | Profil fotoğrafını değiştir |

</div>

---

## 📦 Eklenti Detayları

### 🔍 Duyuru Arama
> 📁 [`bys-announcement-search`](./bys-announcement-search/)

BYS duyuru listesine anlık arama çubuğu ekler. Ders adı, hoca veya konuya göre filtrele.

- ✅ Yazarken anlık filtreleme
- ✅ Sonuç sayacı
- ✅ Temizle butonu
- ✅ Kurulum gerekmez, otomatik çalışır

---

### 🖼️ Arka Plan Fotoğrafı
> 📁 [`bys-backgroung-image`](./bys-backgroung-image/)

BYS giriş ekranının arka planını kendi fotoğrafın ya da istediğin bir renk ile değiştir.

- ✅ Görsel URL veya renk seçimi
- ✅ Canlı önizleme
- ✅ "Beni Hatırla", e-Devlet butonu gizleme seçeneği
- ✅ Ayarlar kaydedilir

---

### 💗 Ders Adı Rozeti
> 📁 [`bys-heart-extension`](./bys-heart-extension/)

Her duyurunun yanında hangi derse ait olduğunu rozet olarak gösterir. Kullanıcı ikonlarını kalp ile değiştirir.

- ✅ Ders adı rozetleri
- ✅ Mezuniyet durumu gösterimi
- ✅ Kullanıcı ikonları → 💗

---

### 📊 Not Ortalamasını Gizle
> 📁 [`bys-hide-gpa`](./bys-hide-gpa/)

Ana sayfadaki yarıyıl not ortalaması grafiğini tek tıkla gizle veya geri getir.

- ✅ Açma/kapama toggle
- ✅ Gizlenince duyuru sütunu tam genişliğe açılır
- ✅ Tercih oturumlar arasında kaydedilir

---

### 🧑‍💻 Profil Fotoğrafı
> 📁 [`bys-profile-photo`](./bys-profile-photo/)

BYS portaldaki profil fotoğrafını değiştir veya tamamen kaldır.

- ✅ Varsayılan / Özel URL / Kaldır modları
- ✅ Popup'ta yuvarlak önizleme
- ✅ Tüm BYS alt domainlerinde çalışır (`ogrenci`, `mezun`, `main`)

---

## 🚀 Kurulum

Her eklenti için aynı adımları takip et:

```
1. Bu repoyu indir veya klonla
   git clone https://github.com/alihanhoylu/subu-bys-extensions.git

2. Chrome'da aç:
   chrome://extensions/

3. Sağ üstten "Geliştirici modu"nu aç

4. "Paketlenmemiş öğe yükle" butonuna tıkla

5. İlgili eklentinin klasörünü seç
   (örn: bys-announcement-search)

6. Hazır! 🎉
```

---

## 🛠️ Teknik Detaylar

```
Manifest Versiyonu : V3
Hedef Domain       : *.bys.subu.edu.tr
Tarayıcı           : Google Chrome
İzinler            : Yalnızca storage (sadece gerekli olanlar)
```

---

## 🤝 Katkı

Her türlü katkıya açığım!

1. Repoyu fork'la
2. Yeni bir branch oluştur (`git checkout -b ozellik/yeni-ozellik`)
3. Değişikliklerini commit'le
4. Pull Request aç

---

## ⭐ Destek

Bu proje işine yaradıysa **yıldız vermeyi unutma!**
Her yıldız geliştirmeye devam etmemi sağlıyor. 🙏

<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:0f3460,50:16213e,100:1a1a2e&height=120&section=footer" />

**Sakarya Uygulamalı Bilimler Üniversitesi öğrencileri için sevgiyle yapıldı ❤️**

</div>
