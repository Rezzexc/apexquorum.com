# Szybki start

Przygotuj Node.js 24, Docker z Compose w wersji co najmniej 2.24.4, zaufane certyfikaty TLS oraz miejsce na obrazy, dzienniki bazy danych i kopie zapasowe.

## 1. Załóż konto

[Wypróbuj bezpłatnie przez 14 dni](https://account.apexquorum.com) W panelu wybierz „Wypróbuj Business przez 14 dni”. Pobierz pakiet i sprawdź podpis oraz obrazy zgodnie z instrukcją.

Jeśli w panelu nie ma pakietu, poproś o wersję próbną pod adresem support@apexquorum.com.

## 2. Przygotuj nowy serwer

Załaduj obrazy. W katalogu pakietu wykonaj poniższe polecenia tylko raz. Ogranicz dostęp do `.local/distribution`. Sprawdź nazwy w certyfikatach i łańcuch zaufania.

```sh
node scripts/init-distribution.mjs
node scripts/init-tls.mjs
```

## 3. Uruchom usługi

Dla dostępu lokalnego wykonaj polecenie i otwórz https://127.0.0.1:24332 z zaufanym certyfikatem.

```sh
docker compose up -d --no-build --pull never
docker compose ps -a
```

Dla domeny publicznej skieruj DNS na serwer. Zezwól na ruch przychodzący TCP na portach 80 i 443 oraz wychodzący do ACME. Wpisz własną nazwę hosta w `.env`. Zamiast polecenia lokalnego użyj obu plików Compose.

```ini
AQ_DOMAIN=monitor.example.org
AQ_TLS_MODE=auto
```

```sh
docker compose -f compose.yaml -f compose.edge.yaml up -d --no-build --pull never
docker compose -f compose.yaml -f compose.edge.yaml ps -a
```

Sprawdź, czy `migrate` zakończył działanie z kodem 0.

## 4. Aktywuj licencję

`.local/distribution/activation/admin.password`

Zaloguj się jako admin hasłem z tego pliku. Zmień hasło i zaloguj się ponownie. Właściciel instalacji wpisuje klucz lub wybiera podpisany plik. Do aktywacji online podaj pełny adres HTTPS usługi w `AQ_ACTIVATION_URL`.

Przed aktywacją dostępne są tylko dane szkoleniowe. Utwórz organizację, wybierz pakiety biznesowe i sprawdź w System Bridge podpisane zdarzenie z każdego źródła.

```ini
AQ_ACTIVATION_URL=https://account.apexquorum.com/v1/activate
```

## Podłącz systemy przez System Bridge

Dla KeyCRM, SalesDrive, BaseLinker, Shopify, WooCommerce, Odoo wybierz profil, wpisz adres HTTPS agenta w ustawieniach webhooka i skonfiguruj podpis lub token dostępu. Zmień zamówienie testowe i sprawdź je w SIGNAL.

Dla BAS użyj szablonu eksportu HTTP. W systemach Subiekt GT i Comarch Optima administrator dopasowuje szablon SQL do widoków raportowych. Agent ma tylko dostęp do odczytu. Dla pozostałych systemów przypisz pola JSON w `generic_webhook`.

Otwórz CONNECTORS.md w pakiecie. Utwórz oddzielny klucz dla każdego źródła i zapisz go na serwerze agenta. Sprawdź czas zdarzenia i numer zamówienia.
