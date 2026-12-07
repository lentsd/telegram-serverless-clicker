# Telegram Serverless Clicker

Mini App с одной кнопкой `+1`. У каждого пользователя свой счётчик в SQLite, который сохраняется между запусками.

## Как устроен

- `web/index.html` — экран на HTML, CSS и JS. Вызывает `getCount` и `incrementCount` через `Telegram.WebApp.Serverless.call`.
- `tgcloud/endpoints/` — чтение и атомарное увеличение счётчика. ID пользователя берётся из `ctx.initData.user.id` после проверки `initData` на стороне Telegram.
- `tgcloud/schema.js` — таблица SQLite с одной строкой на пользователя.
- `tgcloud.jsonc` — указывает Telegram раздавать статику из `web/`.

## Как запустить

Нужны Node.js 18+ и бот с доступом к Serverless. Включи Serverless у бота в [@BotFather](https://t.me/BotFather) и возьми токен в разделе **CLI Access**. Из корня репозитория выполни:

```sh
npx --package=@tgcloud/cli@0.2.0 -- tgcloud login
npx --package=@tgcloud/cli@0.2.0 -- tgcloud push
npx --package=@tgcloud/cli@0.2.0 -- tgcloud migrate
```

`push` выкладывает код и HTML, `migrate` создаёт таблицу. Укажи адрес `*.tgcloud.ai` из вывода `push` в настройках **Main Mini App** бота, затем открой приложение из его профиля.

[Telegram Serverless](https://core.telegram.org/bots/serverless/) · [Запуск Main Mini App](https://core.telegram.org/bots/webapps#launching-the-main-mini-app)
