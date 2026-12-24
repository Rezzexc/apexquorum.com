# Швидкий старт

Потрібні Node.js 24, Docker із Compose від 2.24.4, довірені сертифікати TLS і місце для образів, журналів бази даних та резервних копій.

## 1. Створіть обліковий запис

[Спробувати безкоштовно на 14 днів](https://account.apexquorum.com) Після реєстрації ви автоматично отримаєте пробний ключ Business. Завантажте комплект, перевірте підпис і образи за інструкцією постачання.

Якщо архіву немає в кабінеті, запитайте тестову збірку на support@apexquorum.com.

## 2. Підготуйте новий сервер

Завантажте образи в Docker. У каталозі комплекту один раз виконайте команди нижче. Обмежте доступ до `.local/distribution`. Перевірте імена в сертифікатах і довіру до них.

```sh
node scripts/init-distribution.mjs
node scripts/init-tls.mjs
```

## 3. Запустіть служби

Для локального доступу виконайте команду й відкрийте https://127.0.0.1:24332 з довіреним сертифікатом.

```sh
docker compose up -d --no-build --pull never
docker compose ps -a
```

Для публічного домену спрямуйте DNS на сервер, відкрийте вхідні TCP 80 і 443 та вихід до ACME. Укажіть свій домен у `.env`. Замість локального запуску використайте обидва файли Compose.

```ini
AQ_DOMAIN=monitor.example.org
AQ_TLS_MODE=auto
```

```sh
docker compose -f compose.yaml -f compose.edge.yaml up -d --no-build --pull never
docker compose -f compose.yaml -f compose.edge.yaml ps -a
```

Перевірте, чи завершилася служба `migrate` з кодом 0.

## 4. Активуйте ліцензію

`.local/distribution/activation/admin.password`

Увійдіть як admin із паролем із цього файлу. Змініть пароль і ввійдіть знову. Власник інсталяції вводить ключ або обирає підписаний файл. Для онлайн-активації вкажіть повну HTTPS-адресу сервісу активації в `AQ_ACTIVATION_URL`.

До активації доступні лише навчальні дані. Створіть організацію, оберіть бізнес-комплекси та перевірте в System Bridge підписану подію з кожного джерела.

```ini
AQ_ACTIVATION_URL=https://account.apexquorum.com/v1/activate
```
