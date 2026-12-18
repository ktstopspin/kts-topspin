# Strona KTS TOPSPIN – wersja startowa

Prosta strona statyczna bez opłat za serwer i bez zewnętrznych bibliotek. Przygotowana do uruchomienia na GitHub Pages.

## Pliki
- `index.html` – układ strony (zwykle bez potrzeby zmian).
- `styles.css` – wygląd i układ na telefonach i komputerach.
- `dane.js` – **tu aktualizujemy treść**: treningi, aktualności, dokumenty, galerię, kontakt.
- `strona.js` – odczytuje dane i buduje sekcje.
- `zdjecia/` – zdjęcia zaakceptowane do publicznego udostępnienia.
- `dokumenty/` – aktualne PDF-y, regulaminy i formularze.

## Publikacja za 0 zł – GitHub Pages
1. Utwórz konto/repozytorium GitHub należące do klubu; można użyć darmowego konta.
2. Repozytorium dla GitHub Free musi być publiczne (bez prywatnych danych).
3. Prześlij pliki z tego folderu do głównego katalogu repozytorium.
4. W repozytorium otwórz `Settings → Pages → Build and deployment → Deploy from a branch`, wybierz `main` i `/ (root)`, następnie zapisz.
5. Po opublikowaniu GitHub udostępni adres `https://NAZWA_UZYTKOWNIKA.github.io/NAZWA_REPO/`.
6. Można następnie podłączyć własną domenę `.pl` w ustawieniach Pages i u rejestratora domeny. Zakup domeny jest opcjonalny.

## Jak dodawać zmiany
Zmieniaj tylko `dane.js` (lub zlecaj modyfikację asystentowi z dostępem do repozytorium). Po zapisaniu zmiany w głównej gałęzi GitHub automatycznie publikuje nową wersję.

### Przykład – nowy komunikat
W tablicy `aktualnosci` dodaj obiekt:
```js
{data: "16 GRUDNIA 2026", ikona: "🏓", tytul: "Zmiana godzin treningu", opis: "Informacja o nowych godzinach treningów."}
```

### Dodawanie zdjęcia
Wgraj za zgodą osób przedstawionych plik np. `zdjecia/turniej-2026.jpg` i wpisz tę ścieżkę w odpowiednim elemencie `galeria`, pole `plik`.

### Dodawanie regulaminu PDF
Wgraj zatwierdzony dokument np. `dokumenty/regulamin-klubu.pdf` i wpisz tę ścieżkę w pozycji `dokumenty`, pole `plik`. Dopóki pole jest puste, na stronie widać napis „W przygotowaniu” (brak niedziałającego linku).

## Organizacja pracy z ChatGPT
- Konto i repozytorium należą do klubu; nie podawaj hasła w rozmowie.
- Daj ChatGPT uprawnienia wyłącznie poprzez obsługiwaną integrację GitHub lub tryb Work, jeśli może zapisywać zmiany w repozytorium.
- Zlecasz np. „Zmień godziny seniorów” / „Dodaj 2 zdjęcia do galerii” / „Opublikuj nowy PDF”.
- Narzędzie z dostępem do zapisu aktualizuje `dane.js` i odpowiednie pliki, zapisuje zmianę w repozytorium. GitHub Pages następnie publikuje automatycznie.
- Monitoring działania strony i linków można osobno zaplanować po publikacji, podając adres URL.
- Wszystkie publikowane materiały, dane i wizerunki powinny zostać zatwierdzone przez klub. Nie publikować danych dzieci bez właściwych zgód.

## Stan projektu
Wersja startowa ma treści klubowe i poglądowe miejsca na fotografie. Nie zawiera jeszcze oryginalnego herbu, zatwierdzonych zdjęć, aktualnych plików PDF ani zweryfikowanego adresu kontaktowego. Nie jest obecnie opublikowana w internecie.
