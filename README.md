# Faxriyor — masofaviy bo'limlar to'plami

Bu papkani alohida GitHub repoga qo'ying va **GitHub Pages**ni yoqing
(Settings → Pages → Branch: `main`, folder: `/root`).

- `faxriyor.json` — kengaytma tekshirib turadigan asosiy fayl: bo'limlar ro'yxati, papkalar, sozlamalar.
- `faxriyor-sdk.js` — bo'lim sahifalari kengaytma bilan gaplashishi uchun.
- `aksiya.html` — namuna bo'lim.

## Ulash
Kengaytmada: **Boshqaruv markazi → Yangilanish** → havola:
`https://faxriyor542-ctrl.github.io/faxriyor-sections/faxriyor.json` → Saqlash.

## Yangi bo'lim qo'shish
1. Yangi `xxx.html` yarating (`aksiya.html` dan nusxa oling), `faxriyor-sdk.js` ni ulang.
2. `faxriyor.json` → `"sections"` ga yozuv qo'shing (`id`, `name`, `url`, `icon`, `accent`).
3. Push qiling. Menyuda keyingi tekshiruvda (yoki "Hozir yangilash" bosilganda) paydo bo'ladi.

Bo'lim sahifasidagi o'zgarishlar esa darhol ko'rinadi — u har ochilishda yangidan yuklanadi.

## SDK metodlari
| Metod | Nima qiladi |
|---|---|
| `Faxriyor.library.list()` | Papkalar ro'yxati |
| `Faxriyor.library.addItems(papka, items)` | Emoji / matn / rasm havolasi qo'shish (papka bo'lmasa yaratiladi) |
| `Faxriyor.library.removeItem(papka, itemId)` | Elementni o'chirish |
| `Faxriyor.library.setFolderActive(papka, true/false)` | Papkani yoqish/o'chirish |
| `Faxriyor.library.setOptions({mode, imageCount, textCount})` | Kutubxona rejimi |
| `Faxriyor.snow.getSettings()` / `setSettings({...})` | Qor sozlamalari |
| `Faxriyor.snow.command('start' \| 'stop' \| 'burst' \| 'wind' \| 'clearEffects', params)` | Joriy saytda qorni boshqarish |
| `Faxriyor.storage.get()` / `set(obj)` | Bo'limning o'z xotirasi (512 KB) |
| `Faxriyor.apiKeys.get(nom)` | API kalit — faqat `faxriyor.json` da shu bo'limga `"apiKeys": ["nom"]` deb ruxsat berilgan bo'lsa |
| `Faxriyor.ui.openTab(url)` / `ui.close()` | Yangi tab ochish / bo'limni yopish |

## Cheklov
Bo'lim — bu veb-sahifa: menyu ichidagi interfeys va yuqoridagi amallar. Saytlar ustida qor qanday
chizilishi kabi kengaytmaning ichki kodi o'zgarsa, kengaytmaning yangi versiyasi kerak
(Chrome Web Store orqali avtomatik keladi).
