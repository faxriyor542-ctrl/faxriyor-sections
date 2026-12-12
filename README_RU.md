# Faxriyor — набор удалённых разделов

[O'zbekcha](./README_UZ.md) | **Русский** | [English](./README.md)

Эта папка — шаблон открытого репозитория `faxriyor-sections` для расширения
Faxriyor. Положите её в отдельный репозиторий GitHub и включите **GitHub Pages**
(Settings → Pages → Branch: `main`, папка: `/ (root)`).

| Файл | Назначение |
|---|---|
| `faxriyor.json` | Главный файл, который проверяет расширение: разделы, папки, настройки. |
| `faxriyor-sdk.js` | SDK, через который страницы разделов общаются с расширением. |
| `aksiya.html` | Пример раздела (на узбекском, русском и английском). |

## Подключение

В расширении: **Центр управления → Обновление** → ссылка
`https://faxriyor542-ctrl.github.io/faxriyor-sections/faxriyor.json` → **Сохранить**.

## Новый раздел

1. Создайте `xxx.html` (скопируйте `aksiya.html`) и подключите `faxriyor-sdk.js`.
2. Добавьте запись в `faxriyor.json` → `"sections"` (`id`, `name`, `url`, `icon`, `accent`).
3. Загрузите изменения (commit/push). Раздел появится в меню при следующей
   проверке или после «Обновить сейчас».

Изменения страницы раздела видны сразу — она загружается заново при каждом открытии.

## Методы SDK

| Метод | Что делает |
|---|---|
| `Faxriyor.library.list()` | Список папок |
| `Faxriyor.library.addItems(папка, items)` | Добавить эмодзи / текст / ссылку на картинку (папка создаётся при необходимости) |
| `Faxriyor.library.removeItem(папка, itemId)` | Удалить элемент |
| `Faxriyor.library.setFolderActive(папка, true/false)` | Включить/выключить папку |
| `Faxriyor.library.setOptions({mode, imageCount, textCount})` | Режим библиотеки |
| `Faxriyor.snow.getSettings()` / `setSettings({...})` | Настройки снега |
| `Faxriyor.snow.command('start' \| 'stop' \| 'burst' \| 'wind' \| 'clearEffects', params)` | Управление снегом на текущем сайте |
| `Faxriyor.storage.get()` / `set(obj)` | Собственное хранилище раздела (512 КБ) |
| `Faxriyor.apiKeys.get(имя)` | API-ключ — только если в `faxriyor.json` разделу разрешено `"apiKeys": ["имя"]` |
| `Faxriyor.ui.openTab(url)` / `ui.close()` | Открыть новую вкладку / закрыть раздел |

Полное руководство: `docs/FAXRIYOR_RU.md` в репозитории расширения.

## Ограничение

Раздел — это веб-страница: интерфейс внутри меню и действия выше. Если меняется
внутренний код расширения (например, как рисуется снег на сайтах), нужна новая
версия расширения (через Chrome Web Store она приходит автоматически).
