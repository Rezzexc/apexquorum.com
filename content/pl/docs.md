# Dokumentacja

Zacznij od ćwiczenia. Na przykładzie wydania laptopa prześledzisz drogę od sygnału do dokumentu źródłowego i uzasadnisz swoją decyzję. Jeśli konfigurujesz serwer, przejdź do części 6.

## 1. Pierwsza sprawa w organizacji demonstracyjnej

Po pierwszym logowaniu zmień hasło tymczasowe i wybierz „Демо · Навчальний стенд” na liście organizacji. Nowa instalacja zawiera już zdarzenia do ćwiczeń. Możesz je obejrzeć przed aktywacją licencji i podłączeniem sklepu.

Pozostaw wszystkie systemy w filtrze i otwórz sprawę wydania laptopa. Wniosek REQ-42 dotyczy NB-041. W Approval Demo zatwierdzenie APR-81 wymienia ten sam sprzęt. Tymczasem dokument wydania OUT-19 w Snipe-IT Demo wskazuje NB-014. Filtr ograniczony do Approval Demo ukryłby tę różnicę.

Zapisz, co wiadomo i co trzeba wyjaśnić. Na przykład „Numery inwentarzowe są różne. Sprawdzić dokument wydania i zgodę na zamianę”. Dane ćwiczeniowe należą do osobnej organizacji i nie wpływają na statystyki sklepu. Wróć do swojej organizacji, aby kontynuować pracę.

## 2. Przegląd i Pole odchyleń

W Przeglądzie otwórz Pole odchyleń (Divergence Field). Górna oś czasu pokazuje aktywność i sygnały w wybranym okresie. Wysokość słupka odpowiada liczbie zdarzeń. Zdarzenie pojawia się w chwili wykonania operacji, a sygnał w chwili wykrycia, więc znacznik może być na prawo od szczytu. Kliknięcie pokazuje do 45 minut wokół ostatniego zdarzenia w słupku.

Ćwiczenie na pół minuty. Załóżmy, że o 09:13 zmieniono wiele cen. Najedź na wysoki słupek, sprawdź godzinę i kliknij go. Otwórz dokładny wybór przedziału, wpisz 09:13:00 oraz 09:14:00 tego samego dnia według czasu lokalnego i zastosuj przedział. Powiększenie zmienia tylko widok. Reguła pięciominutowa nadal ocenia pełne pięć minut.

Każdy system ma poniżej własny wiersz. Znajdź zmianę ceny i sprawdź, czy później zamówiono ten sam produkt. Otwórz wpis w sekcji aktywności i powiązaną sprawę w sąsiedniej kolejce, jeśli została utworzona. Rozszerz przedział, jeśli sygnał wypadł poza tę minutę. Zbieżność czasu sama nie dowodzi związku.

## 3. Od sygnału do decyzji

Wybierz zdarzenie w SIGNAL i sprawdź źródło, czas oraz produkt w inspektorze dowodów. Podejmij nową sprawę w kolejce. Przeczytaj opis, a w uzasadnieniu porównaj pomiar z progiem, na przykład dwanaście zmian w pięć minut przy progu dziesięciu.

W dowodach porównaj cenę przed zmianą i po niej. Spadek ze 100 do 10 wynosi 90%. Do oszacowania straty potrzebujesz też kosztu, liczby sztuk i stanu wysyłki. Jeśli przyczyną sygnału była częstość zmian, sam procent nie potwierdza zadziałania CCM-P01a.

Zapisz, co udało się sprawdzić, na przykład numer i daty promocji. Oznacz działanie jako bezpieczne lub podejrzane albo wskaż brak wystarczających dowodów. Jeśli zdarzenie dotarło później, porównaj rewizje przed ponownym otwarciem sprawy.

Z odpowiednimi uprawnieniami w Business lub Enterprise pobierz PDF do wydruku albo JSON do przetwarzania. Przed wysłaniem PDF do Telegrama sprawdź, kto czyta czat organizacji. Ogranicz dostęp do dziennika audytu rolami. Zwykłe czyszczenie starych zdarzeń nie usuwa dziennika.

## 4. Jak czytać MAGI w trybie Shadow

Reguła sprawdza przekroczenie ustalonej granicy. Modele oceniają, jak typowe jest zachowanie dla danego systemu. MAGI zestawia odpowiedzi dla tego samego przedziału, żeby ułatwić wybór pierwszych czynności. Nie wymaga treningu trzeciego modelu.

Rules liczy operacje według ustalonych warunków. Median/MAD porównuje pomiar z typową wartością i rozrzutem. Isolation Forest szuka nietypowych kombinacji pomiarów, które osobno wyglądają zwyczajnie. Czytaj wniosek każdej metody. Wyniki liczbowe mają różne skale i nie określają prawdopodobieństwa oszustwa.

Median/MAD porównuje pomiar z typową wartością i rozrzutem. Isolation Forest szuka nietypowych kombinacji cech. W ustawieniach analizy wybierz system i sprawdź dostępne przedziały czasu do treningu, walidacji i testu końcowego. Uruchom trening po zebraniu historii. Pusty zbiór lub za mało przedziałów może uniemożliwić ocenę. Godzina pracy nie gwarantuje wyniku.

Reguła zadziałała, lecz oba modele widzą zwykły ruch. Codziennie o drugiej w nocy konto techniczne zmienia setki cen. Przekracza próg, ale taki wolumen jest dla sklepu typowy. Porównaj konto, czas i produkty z zadaniem importu. Nawet zaplanowany import może zawierać błędną formułę.

Reguła i oba modele wskazują odchylenie. W środku dnia z konta kierownika zmieniono ceny w kilku kategoriach. Zacznij od największych obniżek, potem sprawdź zgody i późniejsze zamówienia. Zgodność ocen uzasadnia szybszą kontrolę, ale nie dowodzi nadużycia.

Jeśli modele się różnią, sprawdź poszczególne pomiary. Przy braku porównywalnych danych pozostaw sprawę otwartą. W trybie Shadow MAGI nie zamyka sprawy ani nie zmienia decyzji operatora. To Ty oceniasz, co wynika z dokumentów.

## 5. Kontrole CCM w praktyce

W ustawieniach organizacji sprawdź zakres licencji, włączone kontrole i progi. Prosta reguła może zadziałać od razu. Inne wymagają pełnego okresu. Poniżej opisano potrzebne dowody, a nie gotową treść webhooka.

Dla partii danych podaj identyfikator i czas każdego wpisu z zaufanego źródła oraz granicę przedziału. Jeśli reguła tego wymaga, potwierdź kompletność partii.

### CCM-P01a

Import zmienił cenę ze 100 na 84. Przy progu 15% taka obniżka przekracza granicę, a 100 na 85 tylko ją osiąga. Przekaż potwierdzoną zmianę z kodem produktu, dodatnią ceną poprzednią i nową ceną w ustawionej walucie.

### CCM-P02

Promocja pozostawiła zbyt mały narzut albo doprowadziła do sprzedaży poniżej kosztu. Pierwszy przypadek może dać ostrzeżenie, drugi sygnał krytyczny. Podaj kod produktu, cenę sprzedaży i obowiązujący wtedy koszt w jednej walucie i na tej samej podstawie podatkowej.

### CCM-P03

Import przecenił cały katalog. Kontrola liczy różne produkty i medianę obniżki w ciągu pięciu minut. Przekaż wszystkie zmiany jednego wykonawcy z czasem, kodami, walutą i obiema cenami. Kolejna zmiana musi zaczynać się od ostatniej ceny.

### CCM-P04

Po obniżce gwałtownie przybyło zamówień. Przekaż wszystkie zamówienia produktu z dziesięciu minut, typowy wolumen, obie ceny, walutę, czas obniżki z ostatniej doby i informację, czy przywrócono cenę.

### CCM-R01

Pracownik wyjątkowo często ręcznie wprowadza rabaty lub zwroty. Przekaż wszystkie jego operacje jednego typu, również automatyczne, oznacz ręczne i dodaj typowy udział do porównania. Pojedynczy duży rabat nie świadczy o częstości.

### CCM-S01

Ta sama osoba zgłosiła i zatwierdziła wniosek albo podzielono faktury poniżej limitu. Pierwsza kontrola wymaga potwierdzonej tożsamości obu stron. Dla drugiej przekaż pełne 24 godziny dla jednego wykonawcy i kontrahenta z kwotami, walutą oraz limitem. Oznacz zatwierdzone transze.

### CCM-A01

Magazyn wydał znacznie więcej sztuk niż zwykle. Porównanie z medianą wymaga co najmniej sześciu ruchów tego samego typu dla jednego magazynu i produktu w tej samej jednostce. Do kontroli zgłoszenia podaj też obowiązek jego posiadania, wynik wyszukiwania i kod zamawianego produktu, jeśli je znaleziono.

### CCM-A02

Pracownik wielokrotnie dokonał odpisów tuż pod limitem. Kontrola porównuje liczbę i sumę odpisów z ustawionymi granicami. Przekaż siedem pełnych dni dla jednego potwierdzonego wykonawcy i magazynu z kwotami, wspólnym limitem i walutą.

## 6. Dla administratora. Serwer, licencja i aktualizacje

Collector odbiera zdarzenia na Twoim serwerze. Worker grupuje je według czasu i sprawdza w tle. Dane i modele pozostają lokalnie. Aktywacja online przesyła klucz i identyfikator instalacji. Wysłanie raportu do Telegrama przekazuje jego treść poza serwer.

ApexQuorum nie zapisuje zmian w bazie źródłowej, nie blokuje wysyłek i nie zastępuje ERP ani systemu SIEM do analizy dzienników bezpieczeństwa. Podłączenie Shopify lub WooCommerce nie pobiera historii sprzedaży. Każdej automatyzacji lub agentowi AI przypisz osobny identyfikator konta technicznego, aby porównać zmiany z harmonogramem importów.

### Przygotowanie serwera

Na jednym stanowisku testowym w spoczynku zużycie RAM wynosiło około 286 MB. To nie jest minimum dla serwera. Podczas szczytu importu sprawdź pamięć i CPU przez „docker stats”. Zmierz dobowy przyrost bazy i czas opróżnienia kolejki. Zostaw miejsce na obrazy i kopie zapasowe.

Zainstaluj Node.js 24 i Docker Compose od 2.24.4. Sprawdź podpis ZIP zaufanym kluczem publicznym wydania. Rozpakuj i otwórz katalog ApexQuorum. Przerwij, jeśli weryfikacja images.json się nie powiedzie. Oba polecenia init wykonaj tylko raz.

```
docker load -i images.tar
node scripts/distribution-manifest.mjs --verify images.json
node scripts/init-distribution.mjs
node scripts/init-tls.mjs
```

### Test lokalny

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

### Domena i sieć zamknięta

W sieci zamkniętej przed startem ustaw w .env puste AQ_ACTIVATION_URL=, AQ_TLS_MODE=manual i AQ_DOMAIN zgodne z certyfikatem. Umieść łańcuch i klucz w certs/fullchain.pem oraz certs/privkey.pem. Zamiast startu lokalnego użyj obu plików Compose według HTTPS.md.

Dla domeny publicznej skieruj DNS na serwer, otwórz TCP 80 i 443 i ustaw AQ_DOMAIN oraz AQ_TLS_MODE=auto w .env. Caddy uzyska i odnowi certyfikat. Poniższe polecenie dotyczy obu trybów domeny.

```
docker compose -f compose.yaml -f compose.edge.yaml up -d --no-build --pull never
```

### Aktywacja i odnowienie

Wpisz klucz z account.apexquorum.com lub podaj tam Installation ID serwera i wczytaj otrzymany license.json do konsoli. Podpis Ed25519 potwierdza wystawcę. Bez aktywacji dostępne jest demo. Po wygaśnięciu płatnej licencji odbiór trwa jeszcze 7 dni. Okres próbny nie ma przedłużenia. Później odbiór rzeczywistych zdarzeń ustaje. Retencję sprawdź osobno.

### Aktualizacja z zachowaniem historii

Wstrzymaj nadawców. Zabezpiecz PostgreSQL, .env, .local/distribution i certs poza serwerem. Sprawdź odtwarzanie na kopii. Wczytaj i zweryfikuj nowe obrazy. Zachowaj nazwę projektu Compose, wolumen postgres-data i sekrety. Nie powtarzaj init ani nie uruchamiaj down -v. Sprawdź migrate, istniejącą sprawę i nowe zdarzenie przed wznowieniem.

Jeżeli baza wymaga migracji, po sprawdzeniu kopii ustaw AIS_APPLY_UPGRADE=yes tylko na czas aktualizacji. Uruchom nowy pakiet właściwym poleceniem Compose. Potem usuń opcję. W razie błędu zatrzymaj się i sprawdź dziennik migrate.

## 7. Dla administratora. Podłączenie źródła

### Wybór profilu

Utwórz organizację roboczą. W sekcji Systemy wybierz profil i zapisz osobno adres i klucz każdego źródła. Przed testem włącz kolejkę spraw dla tego systemu. Starsze sygnały nie trafią do niej automatycznie.

Dla Shopify i WooCommerce przekaż agentowi oryginalną treść, temat i podpis webhooka, czyli komunikatu HTTP o zdarzeniu. Sprawdź context.id i context.updated_at w KeyCRM, data.id i data.updatedAt w SalesDrive, order_id i date_confirmed w sekundach Unix w BaseLinker oraz id, _model i write_date w Odoo. Pozostałe pola zależą od operacji. Spadek ceny wymaga również poprzedniej ceny.

Odszukaj operację w CONNECTORS.md. Zapisz agent.json i przekaż agentowi BRIDGE_SECRET + COLLECTOR_KEY. Skieruj HTTPS na 127.0.0.1:8787/events. Dla BAS dostosuj bas-export.mjs. Dla Subiekt GT / InsERT nexo i Comarch ERP Optima dopasuj subiekt.sql lub optima.sql do widoków raportowych swojej wersji. Nadaj wyłącznie odczyt. To szablony w bridge-agent. Konsola nie łączy się bezpośrednio z bazą ERP.

```
node bridge-agent/agent.mjs /etc/apexquorum/agent.json
```

### Przykład własnego JSON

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

## 8. Zdarzenie dotarło, ale sprawa nie powstała

202 potwierdza odbiór. W dzienniku sprawdź organizację, system, czas UTC, ID, działanie, wynik i wersję mapowania. Uruchomienie kontenera nie jest sprzedażą. Webhook bez trasy ani statusu HTTP nie opisuje ruchu aplikacji.

W diagnostyce sprawdź ostatni sygnał Worker, kolejki zdarzeń i okien oraz błędy. Poczekaj na koniec przedziału. Sprawdź próg, uprawnienia, licencję i czas włączenia kolejki. W odizolowanym teście przy progu 10 wyślij w pięć minut 12 udanych zmian jednego wykonawcy z różnymi ID. Szukaj sygnału częstych zmian. Przy jednym zdarzeniu sprawdź, czy ID się nie powtarza.
