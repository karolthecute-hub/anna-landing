# BrAVery · лендинг Анны Бруевой

Статическая страница на HTML, CSS и vanilla JS. Express нужен только для production-раздачи файлов и gzip на Railway.

## Локальный просмотр

```bash
npm install
```

Задайте `PORT` и запустите:

```bash
PORT=3000 npm start
```

Откройте `http://localhost:3000`.

## Ручной деплой на Railway

1. Добавьте этот каталог в подключённый Git-репозиторий и отправьте commit в удалённый репозиторий.
2. В Railway создайте Service из репозитория. Railway обнаружит `Dockerfile`.
3. Проверьте build/run settings: сборка выполняет `npm install --omit=dev`, запуск — `npm start`.
4. В настройках Networking нажмите **Generate Domain**.

Дополнительные переменные не нужны: Railway передаёт `PORT`. Сервер слушает `0.0.0.0`.
