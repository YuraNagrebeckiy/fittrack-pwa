# Push-сигнал об окончании отдыха (Cloudflare Worker)

Нужен один раз. Бесплатного тарифа Cloudflare хватает.

1. Установите Node.js (LTS) на компьютер: https://nodejs.org
2. Скачайте папку `push-worker` из репозитория и откройте в ней терминал.
3. Создайте ключи: `npx web-push generate-vapid-keys`. Появятся Public Key и Private Key.
4. В `wrangler.toml` замените `ВСТАВЬТЕ_ПУБЛИЧНЫЙ_КЛЮЧ` на Public Key.
5. `npx wrangler login` (откроется браузер, войдите в Cloudflare, аккаунт бесплатный).
6. `npx wrangler deploy`. В конце будет адрес вида `https://fittrack-push.<имя>.workers.dev`.
7. `npx wrangler secret put VAPID_PRIVATE`, вставьте Private Key.
8. В репозитории откройте `pushcfg.js` и впишите адрес воркера (`api`) и Public Key (`key`).
9. На iPhone: откройте приложение с иконки «На экране Домой», нажмите «🔕 Сигнал отдыха» вверху справа, разрешите уведомления.

Private Key никому не отправляйте и в репозиторий не кладите.
