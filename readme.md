# Discord Logger Bot

Discord sunucusunda gerçekleşen olayları seçtiğin log kanallarına gönderen Node.js tabanlı bir bot. Mesaj silme/düzenleme, üye giriş-çıkış, ban, rol, kanal ve ses olaylarını loglayabilir. Web panelinden her log türünü açıp kapatabilir, kanalını ve embed rengini değiştirebilirsin.

## Özellikler

- Silinen, düzenlenen ve toplu silinen mesajları loglar.
- Üye katılma, ayrılma, atılma, ban ve ban kaldırma olaylarını loglar.
- Kanal oluşturma, silme ve güncelleme olaylarını loglar.
- Rol oluşturma, silme, güncelleme, ekleme ve kaldırma olaylarını loglar.
- Ses kanalına girme, çıkma ve ses durumu değişikliklerini loglar.
- Web paneli üzerinden log ayarlarını yönetir.
- Türkçe dil dosyası `src/lang/tr.json` içindedir.

## Komutlar

Bu bot slash komut kullanmaz. Bot çalıştığında olayları otomatik dinler ve `settings.js` içindeki ayarlara göre log gönderir.

Web panelinde bulunan log ayarları:

- `deleteMessage`: Silinen mesajları loglar.
- `editMessage`: Düzenlenen mesajları loglar.
- `messageBulkDeleteLog`: Toplu silinen mesajları loglar.
- `joinMember`: Sunucuya katılan üyeleri loglar.
- `leaveMember`: Sunucudan ayrılan üyeleri loglar.
- `kickMember`: Sunucudan atılan üyeleri loglar.
- `banMember`: Banlanan üyeleri loglar.
- `unbanMember`: Banı kaldırılan kullanıcıları loglar.
- `changeNickname`: Takma ad değişikliklerini loglar.
- `channelCreate`: Oluşturulan kanalları loglar.
- `channelDelete`: Silinen kanalları loglar.
- `channelUpdate`: Güncellenen kanalları loglar.
- `roleCreate`: Oluşturulan rolleri loglar.
- `roleDelete`: Silinen rolleri loglar.
- `roleUpdate`: Güncellenen rolleri loglar.
- `roleAdd`: Üyeye eklenen rolleri loglar.
- `roleRemove`: Üyeden kaldırılan rolleri loglar.
- `joinVoice`: Ses kanalına giren üyeleri loglar.
- `leftVoice`: Ses kanalından çıkan üyeleri loglar.
- `statsVoice`: Ses durumu değişikliklerini loglar.

## Ubuntu Kurulumu

### 1. Sunucuyu güncelle

```bash
sudo apt update && sudo apt upgrade -y
```

### 2. Node.js kur

Discord.js v14 için Node.js 18 veya üzeri önerilir.

```bash
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs git
node -v
npm -v
```

### 3. Projeyi sunucuya yükle

GitHub kullanıyorsan:

```bash
git clone https://github.com/kullanici-adin/discord-bot-logger.git
cd discord-bot-logger
```

Dosyaları FTP/SFTP ile attıysan direkt proje klasörüne gir:

```bash
cd /dosyanin/bulundugu/klasor
```

### 4. Paketleri kur

```bash
npm install
```

### 5. `config.js` dosyasını düzenle

```js
module.exports = {
  token: 'DISCORD_BOT_TOKENIN',
  clientId: 'BOT_CLIENT_ID',
  guildId: 'SUNUCU_ID',
  dashboardPort: 8000
};
```

Discord Developer Portal'da bot için şu intentleri aç:

- Server Members Intent
- Message Content Intent
- Presence intent şart değil, bu bot için gerekmez.

Botu sunucuya eklerken gerekli izinleri ver:

- View Audit Log
- View Channels
- Send Messages
- Embed Links
- Read Message History

### 6. Botu başlat

```bash
npm start
```

Dashboard varsayılan olarak şu adreste çalışır:

```text
http://SUNUCU_IP:8000
```

Sunucuda firewall açıksa portu izinli hale getir:

```bash
sudo ufw allow 8000/tcp
```

### 7. PM2 ile sürekli açık tut

```bash
sudo npm install -g pm2
pm2 start index.js --name discord-logger
pm2 save
pm2 startup
```

`pm2 startup` komutunun verdiği `sudo ...` komutunu ayrıca çalıştır. Sonra kontrol etmek için:

```bash
pm2 status
pm2 logs discord-logger
```

## Notlar

- Dil ayarı `settings.js` içinde `"language": "tr"` olarak ayarlandı.
- Dashboard portunu `config.js` içindeki `dashboardPort` değerinden değiştirebilirsin.
- Bot tokenını kimseyle paylaşma. Token daha önce herkese açık bir yere yüklendiyse Discord Developer Portal üzerinden yenile.
