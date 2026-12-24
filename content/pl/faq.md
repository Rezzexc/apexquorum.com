# Najczęstsze pytania

## Jakie dane trafiają do dostawcy?

Operacje i modele pozostają na Twoim serwerze. Aktywacja online przekazuje klucz i Installation ID.

## Jak dobrać wydajność serwera?

W trakcie testu zmierz wykorzystanie procesora i pamięci, przyrost danych i opóźnienia kolejek przy zwykłym i szczytowym obciążeniu. Uwzględnij kopie zapasowe. Nie opublikowano uniwersalnych minimów sprzętowych.

## Co zyskam obok logów i SIEM?

Log rejestruje zmianę ceny. ApexQuorum pozwala zestawić cenę zatwierdzoną z cenami w zamówieniach. Równolegle możesz korzystać z SIEM.

## Czy system działa bez internetu?

Tak. Przenieś pakiet i podpisany plik license.json do sieci wewnętrznej. System sprawdzi podpis Ed25519 lokalnie. Użyj wewnętrznego certyfikatu z AQ_TLS_MODE=manual.

## Jak podłączyć własną aplikację?

Wysyłaj zdarzenia przez webhook HTTP z kluczem integracji. Przy ponownej wysyłce zachowaj event_id i treść. Sprawdź ceny, identyfikatory produktów i odwołania do zgód.

## Ile trwa podłączenie? Czy trzeba pisać kod?

Zaplanuj około 15 minut na pierwsze zdarzenie, jeśli agent już działa, a pola i uwierzytelnianie pasują do profilu. Nie musisz pisać parsera. W lokalnym ERP uzyskanie dostępu do eksportu i przypisanie pól może potrwać dłużej. Webhook przesyła nowe zdarzenia bez pobierania historii.

## Czy profil Shopify pobiera historię?

Profile Shopify i WooCommerce odbierają webhooki. Skonfiguruj wysyłkę u źródła lub przez integrację. Sam profil nie pobiera historii.

## Dlaczego model jeszcze nie zwrócił wyniku?

Odbiór potwierdza dostawę. Model wymaga też odpowiednich pól i wystarczającej historii. Przy braku dowodów wynik kontroli może pozostać nierozstrzygnięty. Przy wystarczającej historii dostępne są metody Median/MAD, Isolation Forest, MAGI.

## Czy dziennik audytu jest niezmienny?

Rutynowe czyszczenie go pomija. Niezmienne archiwum wymaga osobnego eksportu, sum kontrolnych i próby odtworzenia. Archiwizacja odbywa się ręcznie.

## Jak zaktualizować instalację?

Zabezpiecz kopie bazy, sekretów, kluczy TLS i modeli. Postępuj według instrukcji wydania, zachowaj woluminy i pomiń pierwszą inicjalizację. Sprawdź migrację i odbiór zdarzeń.

## Jak uzyskać zwrot?

Przed zakupem [wypróbuj Business przez 14 dni](https://account.apexquorum.com). Sprawdź [warunki](refund.md) i w przypadku zakupów przez Paddle złóż wniosek w [Paddle](https://paddle.net).
