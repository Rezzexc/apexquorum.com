# Dokumentacja

Podłącz pierwsze źródło, sprawdź zmianę ceny i przekaż wnioski współpracownikowi. Polecenia dotyczą nowej instalacji ApexQuorum w systemie Linux.

## 1. Od zamówienia do weryfikacji

Po nocnym imporcie produkt za 100 sprzedaje się za 10. Odszukaj kod produktu (SKU) w dzienniku, porównaj czas zmiany z czasem sprzedaży i sprawdź zgodę na promocję. Jeśli magazyn przekazał koszt jednostkowy, porównaj go z ceną sprzedaży. Sama różnica nie dowodzi nadużycia.

Collector odbiera zdarzenia na Twoim serwerze. Worker grupuje je według czasu i sprawdza w tle. Dane i modele pozostają lokalnie. Aktywacja online przesyła klucz i identyfikator instalacji. Wysłanie raportu do Telegrama przekazuje jego treść poza serwer.

ApexQuorum nie zapisuje zmian w bazie źródłowej, nie blokuje wysyłek i nie zastępuje ERP ani systemu SIEM do analizy dzienników bezpieczeństwa. Podłączenie Shopify lub WooCommerce nie pobiera historii sprzedaży. Każdej automatyzacji lub agentowi AI przypisz osobny identyfikator konta technicznego, aby porównać zmiany z harmonogramem importów.

## 2. Instalacja, licencja i aktualizacje

Na jednym stanowisku testowym w spoczynku zużycie RAM wynosiło około 286 MB. To nie jest minimum dla serwera. Podczas szczytu importu sprawdź pamięć i CPU przez „docker stats”. Zmierz dobowy przyrost bazy i czas opróżnienia kolejki. Zostaw miejsce na obrazy i kopie zapasowe.

Zainstaluj Node.js 24 i Docker Compose od 2.24.4. Sprawdź podpis ZIP zaufanym kluczem publicznym wydania. Rozpakuj i otwórz katalog ApexQuorum. Przerwij, jeśli weryfikacja images.json się nie powiedzie. Oba polecenia init wykonaj tylko raz.

```
docker load -i images.tar
node scripts/distribution-manifest.mjs --verify images.json
node scripts/init-distribution.mjs
node scripts/init-tls.mjs
```

Sprawdź uprawnienia użytkowników kontenerów w FIRST-RUN.uk.md. Do testu lokalnego użyj poniższych poleceń. Poczekaj na kod wyjścia 0 usługi migrate. Zweryfikuj certyfikat https://127.0.0.1:24332. Zaloguj się jako admin hasłem z .local/distribution/activation/admin.password i od razu je zmień.

Na Linux z UID właściciela 1000, standardowym Dockerem i pakietem acl przyznaj Worker dostęp do pliku logowania i modeli. Przy innym UID lub rootless Docker sprawdź mapowanie użytkowników. Nie udostępniaj sekretów wszystkim.

```
id -u
setfacl -m u:65532:r .local/distribution/sm_feature_login
setfacl -m u:65532:rwx .local/distribution/models
```

```
docker compose up -d --no-build --pull never
docker compose ps -a
```

W sieci zamkniętej przed startem ustaw w .env puste AQ_ACTIVATION_URL=, AQ_TLS_MODE=manual i AQ_DOMAIN zgodne z certyfikatem. Umieść łańcuch i klucz w certs/fullchain.pem oraz certs/privkey.pem. Zamiast startu lokalnego użyj obu plików Compose według HTTPS.md.

Dla domeny publicznej skieruj DNS na serwer, otwórz TCP 80 i 443 i ustaw AQ_DOMAIN oraz AQ_TLS_MODE=auto w .env. Caddy uzyska i odnowi certyfikat. Poniższe polecenie dotyczy obu trybów domeny.

```
docker compose -f compose.yaml -f compose.edge.yaml up -d --no-build --pull never
```

Wpisz klucz z account.apexquorum.com lub podaj tam Installation ID serwera i wczytaj otrzymany license.json do konsoli. Podpis Ed25519 potwierdza wystawcę. Bez aktywacji dostępne jest demo. Po wygaśnięciu płatnej licencji odbiór trwa jeszcze 7 dni. Okres próbny nie ma przedłużenia. Później odbiór rzeczywistych zdarzeń ustaje. Retencję sprawdź osobno.

Wstrzymaj nadawców. Zabezpiecz PostgreSQL, .env, .local/distribution i certs poza serwerem. Sprawdź odtwarzanie na kopii. Wczytaj i zweryfikuj nowe obrazy. Zachowaj nazwę projektu Compose, wolumen postgres-data i sekrety. Nie powtarzaj init ani nie uruchamiaj down -v. Sprawdź migrate, istniejącą sprawę i nowe zdarzenie przed wznowieniem.

Jeżeli baza wymaga migracji, po sprawdzeniu kopii ustaw AIS_APPLY_UPGRADE=yes tylko na czas aktualizacji. Uruchom nowy pakiet właściwym poleceniem Compose. Potem usuń opcję. W razie błędu zatrzymaj się i sprawdź dziennik migrate.

## 3. Podłączanie źródła przez System Bridge

Utwórz organizację roboczą. W sekcji Systemy wybierz profil i zapisz osobno adres i klucz każdego źródła. Przed testem włącz kolejkę spraw dla tego systemu. Starsze sygnały nie trafią do niej automatycznie.

Dla Shopify i WooCommerce przekaż agentowi oryginalną treść, temat i podpis webhooka, czyli komunikatu HTTP o zdarzeniu. Sprawdź context.id i context.updated_at w KeyCRM, data.id i data.updatedAt w SalesDrive, order_id i date_confirmed w sekundach Unix w BaseLinker oraz id, _model i write_date w Odoo. Pozostałe pola zależą od operacji. Spadek ceny wymaga również poprzedniej ceny.

Odszukaj operację w CONNECTORS.md. Zapisz agent.json i przekaż agentowi BRIDGE_SECRET + COLLECTOR_KEY. Skieruj HTTPS na 127.0.0.1:8787/events. Dla BAS dostosuj bas-export.mjs. Dla Subiekt GT / InsERT nexo i Comarch ERP Optima dopasuj subiekt.sql lub optima.sql do widoków raportowych swojej wersji. Nadaj wyłącznie odczyt. To szablony w bridge-agent. Konsola nie łączy się bezpośrednio z bazą ERP.

```
node bridge-agent/agent.mjs /etc/apexquorum/agent.json
```

Dla własnego JSON wybierz Universal HTTP Webhook. Przypisz ID zdarzenia do event_id i czas UTC do occurred_at. W przykładzie przypisz wykonawcę do actor_id, działanie do action, wynik do result, obiekt i produkt do sku, typ do operation oraz ceny i walutę do odpowiednich pól. Wstaw bieżący czas. Każde zdarzenie otrzymuje nowy ID. Przy ponowieniu zachowaj ten sam.

```
{
  "event_id": "price-001", "occurred_at": "<UTC ISO 8601>",
  "actor_id": "operator-01", "action": "update", "result": "success",
  "operation": "price.update", "sku": "QA-12",
  "old_price": 100, "new_price": 10, "currency": "UAH"
}
```

Przy wysyłce bezpośrednio do Collector użyj adresu z kreatora. Podpis HMAC-SHA256 wykrywa zmianę wiadomości. Oblicz go pełnym kluczem integracji dla dokładnych bajtów UTF-8 dokumentu JSON. Zapisz jako 64 małe znaki szesnastkowe i wyślij te same bajty. Pomiń dane kontaktowe klientów.

```
POST /v1/webhooks/<integration_id>
Content-Type: application/json
Authorization: Bearer <integration_key>
X-Hub-Signature: sha256=<hex>
```

## 4. Reguły, modele i MAGI

Rules sprawdza progi bez treningu. Dla zwykłego webhooka Worker może policzyć udane zmiany w ciągu pięciu minut. Cena 100 → 10 w dowodach opisuje zdarzenie. Nie oznacza jeszcze uruchomienia CCM-P01a.

Median/MAD porównuje pomiar z typową wartością i rozrzutem. Isolation Forest szuka nietypowych kombinacji cech. W ustawieniach analizy wybierz system i sprawdź dostępne przedziały czasu do treningu, walidacji i testu końcowego. Uruchom trening po zebraniu historii. Pusty zbiór lub za mało przedziałów może uniemożliwić ocenę. Godzina pracy nie gwarantuje wyniku.

MAGI porównuje wynik reguły z dostępnymi ocenami obu modeli dla tego samego przedziału. Nie trzeba trenować trzeciego modelu. W trybie Shadow obserwacja nie zmienia decyzji operatora. Jeśli tylko reguła sygnalizuje anomalię, sprawdź harmonogram importu. Bez porównywalnych danych pozostaw sprawę otwartą.

## 5. Kontrole biznesowe CCM

CCM sprawdza operacje według zasad organizacji. Sprawdź licencję i progi w ustawieniach. Pola opisują dowody, a nie gotowy webhook. Paczka wymaga zaufanego źródła, ID i czasu każdego wpisu, końca przedziału oraz w razie potrzeby potwierdzenia kompletności. Sama nazwa pola nie potwierdza wiarygodności.

### CCM-P01a

Gwałtowna zmiana ceny produktu. Potrzebna jest potwierdzona zmiana, SKU, dodatnia cena poprzednia i nowa cena w ustawionej walucie. Przy progu 15% zmiana 100 → 85 osiąga granicę, a 100 → 84 ją przekracza.

### CCM-P02

Sprzedaż poniżej kosztu jest krytyczna, niski narzut daje ostrzeżenie. Przekaż sku, after (cenę sprzedaży), cost oraz currency na tej samej podstawie podatkowej, z kosztem aktualnym przy sprzedaży.

### CCM-P03

Sprawdza liczbę różnych produktów i medianę spadku ceny. Przekaż pełne pięć minut dla jednego actor z sku, before, after i currency. Kolejne zmiany produktu muszą zachować ciągłość cen.

### CCM-P04

Wykrywa skok zamówień po obniżce. Dla jednego sku przekaż pełne dziesięć minut zamówień, before, after, currency, dropAt (obniżka w ostatniej dobie), restored (czy cenę przywrócono) oraz baseline (typowy wolumen).

### CCM-R01

Bada udział ręcznych rabatów lub zwrotów dla jednego actor. Przekaż pełną próbkę z kind i manual dla każdej operacji, także automatycznej, oraz baseline do porównania. Jeden duży rabat nie określa częstości.

### CCM-S01

Tożsamość potwierdzonych initiator i approver wskazuje na samodzielne zatwierdzenie. Dla podzielonych faktur przekaż pełne 24 godziny dla jednego actor i counterparty z amount, limit i currency. Uzgodnione raty oznacz approvedTranche.

### CCM-A01

Porównuje ostatnią ilość z medianą poprzednich ruchów. Przekaż co najmniej sześć porównywalnych wpisów z warehouse, sku, kind, unit i quantity. Kontrola wydania według zgłoszenia wymaga też pełnego ticketCheck z zasadą i wynikiem wyszukiwania.

### CCM-A02

Szuka serii odpisów tuż pod limitem, których suma przekracza ustaloną wielokrotność limitu. Przekaż siedem pełnych dni dla jednego potwierdzonego actor i warehouse z amount oraz wspólnymi limit i currency.

## 6. Weryfikacja i raport

Wybierz zdarzenie w SIGNAL. W inspektorze dowodów sprawdź źródło, czas i produkt. Podejmij nową sprawę w kolejce. Przeczytaj opis, potem porównaj pomiar z progiem w uzasadnieniu. Sprawdź starą i nową cenę. Zmiana ze 100 na 10 oznacza spadek o 90%, a nie potwierdzoną stratę 90.

Zapisz uzasadnienie, np. numer i daty promocji. Wybierz wynik — działanie bezpieczne, podejrzane lub brak wystarczających dowodów. Przy opóźnionych zdarzeniach porównaj rewizje przed ponownym otwarciem. Z uprawnieniami w Business lub Enterprise pobierz PDF do wydruku albo JSON do przetwarzania. Sprawdź czat przed wysłaniem do Telegrama. Ogranicz dostęp do dziennika audytu rolami. Zwykłe usuwanie zdarzeń go nie czyści.

## 7. HTTP 202, ale brak sprawy

202 potwierdza odbiór. W dzienniku sprawdź organizację, system, czas UTC, ID, działanie, wynik i wersję mapowania. Uruchomienie kontenera nie jest sprzedażą. Webhook bez trasy ani statusu HTTP nie opisuje ruchu aplikacji.

W diagnostyce sprawdź ostatni sygnał Worker, kolejki zdarzeń i okien oraz błędy. Poczekaj na koniec przedziału. Sprawdź próg, uprawnienia, licencję i czas włączenia kolejki. W odizolowanym teście przy progu 10 wyślij w pięć minut 12 udanych zmian jednego wykonawcy z różnymi ID. Szukaj sygnału częstych zmian. Przy jednym zdarzeniu sprawdź, czy ID się nie powtarza.
