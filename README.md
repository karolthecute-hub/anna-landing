# BrAVery — лендинг Анны Бруевой

Статический лендинг на HTML, CSS и vanilla JavaScript; Express используется для production-раздачи файлов и gzip.

## Локальный запуск

```sh
npm install
npm start
```

Сервер использует `PORT` и слушает `0.0.0.0`.

## Railway

Подключите этот репозиторий к сервису Railway. Сборка использует корневой `Dockerfile`; сервер запускается командой `npm start`. Railway передаёт `PORT` автоматически. Публичный домен создаётся в настройках Networking.
