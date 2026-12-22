# Uygulama Yedekleri

Uygulama Yedekleri, geliştiricisinin kendi Android telefonunda kullandığı kişisel uygulamaların (bütçe, not, takvim ve benzeri) kayıtlarını, kullanıcının **kendi Google Drive hesabına** yedekleyen küçük bir araçtır.

## Ne yapar?

- Kullanıcı Google hesabıyla bir kez giriş yapar ve izin verir.
- Uygulama, Drive'da "Uygulama Yedekleri" adlı bir klasör açar ve yedek dosyalarını oraya kaydeder.
- Kullanıcı isterse bu yedekleri uygulamaya geri yükler.

## Hangi izni ister?

Yalnızca `drive.file` iznini ister. Bu izinle uygulama, Drive'da sadece kendi oluşturduğu dosyaları görebilir; diğer dosyalara erişemez.

## Gizlilik

[Gizlilik Politikası](https://github.com/1453-55/uygulama-yedekleri/blob/main/GIZLILIK.md)

---

**English:** Uygulama Yedekleri ("App Backups") backs up the records of its developer's personal Android apps to the user's own Google Drive and restores them on request. It uses only the `drive.file` scope, so it can access only the files it creates. See the [Privacy Policy](https://github.com/1453-55/uygulama-yedekleri/blob/main/GIZLILIK.md).
