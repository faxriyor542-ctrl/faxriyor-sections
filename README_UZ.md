# Faxriyor — masofaviy bo'limlar to'plami

**O'zbekcha** | [Русский](./README_RU.md) | [English](./README.md)

Bu papka Faxriyor kengaytmasi uchun ochiq `faxriyor-sections` repozitoriysining
shabloni. Uni alohida GitHub repoga qo'ying va **GitHub Pages** ni yoqing
(Settings → Pages → Branch: `main`, papka: `/ (root)`).

| Fayl | Vazifasi |
|---|---|
| `faxriyor.json` | Kengaytma tekshirib turadigan asosiy fayl: bo'limlar, papkalar, sozlamalar. |
| `faxriyor-sdk.js` | Bo'lim sahifalari kengaytma bilan gaplashishi uchun SDK. |
| `aksiya.html` | Namuna bo'lim (o'zbek, rus va ingliz tillarida). |

## Ulash

Kengaytmada: **Boshqaruv markazi → Yangilanish** → havola
`https://faxriyor542-ctrl.github.io/faxriyor-sections/faxriyor.json` → **Saqlash**.

## Yangi bo'lim qo'shish

1. Yangi `xxx.html` yarating (`aksiya.html` dan nusxa oling) va `faxriyor-sdk.js` ni ulang.
2. `faxriyor.json` → `"sections"` ga yozuv qo'shing (`id`, `name`, `url`, `icon`, `accent`).
3. O'zgarishni yuklang (commit/push). Bo'lim keyingi tekshiruvda yoki
   "Hozir yangilash" bosilganda menyuda paydo bo'ladi.

Bo'lim sahifasidagi o'zgarishlar darhol ko'rinadi — u har ochilganda yangidan yuklanadi.

## SDK metodlari

| Metod | Nima qiladi |
|---|---|
| `Faxriyor.library.list()` | Papkalar ro'yxati |
| `Faxriyor.library.addItems(papka, items)` | Emoji / matn / rasm havolasini qo'shish (papka bo'lmasa yaratiladi) |
| `Faxriyor.library.removeItem(papka, itemId)` | Elementni o'chirish |
| `Faxriyor.library.setFolderActive(papka, true/false)` | Papkani yoqish/o'chirish |
| `Faxriyor.library.setOptions({mode, imageCount, textCount})` | Kutubxona rejimi |
| `Faxriyor.snow.getSettings()` / `setSettings({...})` | Qor sozlamalari |
| `Faxriyor.snow.command('start' \| 'stop' \| 'burst' \| 'wind' \| 'clearEffects', params)` | Joriy saytda qorni boshqarish |
| `Faxriyor.storage.get()` / `set(obj)` | Bo'limning o'z xotirasi (512 KB) |
| `Faxriyor.apiKeys.get(nom)` | API kalit — faqat `faxriyor.json` da shu bo'limga `"apiKeys": ["nom"]` deb ruxsat berilgan bo'lsa |
| `Faxriyor.ui.openTab(url)` / `ui.close()` | Yangi tab ochish / bo'limni yopish |

To'liq qo'llanma: kengaytma repozitoriysidagi `docs/FAXRIYOR_UZ.md`.

## Cheklov

Bo'lim — bu veb-sahifa: menyu ichidagi interfeys va yuqoridagi amallar.
Saytlar ustida qor qanday chizilishi kabi kengaytmaning ichki kodi o'zgarsa,
kengaytmaning yangi versiyasi kerak (Chrome Web Store orqali avtomatik keladi).
