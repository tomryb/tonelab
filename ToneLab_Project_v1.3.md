# ToneLab

## Projekt produktu i specyfikacja wstępna

**Wersja:** 1.3\
**Data:** 2026-12-28\
**Status:** Koncepcja produktu / baza do przygotowania MVP

------------------------------------------------------------------------

## 1. Wizja produktu

ToneLab to cyfrowe centrum gitarzysty, łączące zarządzanie sprzętem z
tworzeniem, zapisywaniem i odtwarzaniem brzmień.

Aplikacja pomaga użytkownikowi odpowiedzieć na trzy pytania:

1.  **Co posiadam?** --- katalog sprzętu, dokumentacja i prywatne
    informacje o urządzeniach.
2.  **Jak to połączyć?** --- konfiguracje pedalboardów, kolejność
    sygnału i kontrola zasilania.
3.  **Jak uzyskać konkretne brzmienie?** --- receptury brzmieniowe
    dopasowane do posiadanego sprzętu.

**Główna obietnica produktu:**

> Wiesz, co posiadasz, jak to połączyć i jak wykorzystać swój sprzęt,
> żeby uzyskać brzmienie, którego szukasz.

ToneLab nie ma być wyłącznie katalogiem efektów ani kolejnym edytorem
pedalboardów. Zarządzanie sprzętem stanowi fundament, natomiast
tworzenie brzmień jest najważniejszą funkcją wyróżniającą produkt.

**Hasło robocze:**\
*Know your gear. Build your setup. Create your tone.*

------------------------------------------------------------------------

## 2. Problem, który rozwiązujemy

Informacje o sprzęcie gitarowym są rozproszone pomiędzy stronami
producentów, instrukcjami, forami, filmami, sklepami i prywatnymi
notatkami.

Gitarzysta często:

-   nie pamięta ustawień efektów, które wcześniej dobrze brzmiały;
-   nie wie, w jakiej kolejności połączyć posiadane urządzenia;
-   nie ma pewności, czy zasilacz obsłuży cały zestaw;
-   znajduje presety przeznaczone dla sprzętu, którego nie posiada;
-   nie wie, jak zbliżyć się do określonego brzmienia przy użyciu
    własnego zestawu;
-   przechowuje zdjęcia, paragony, instrukcje i notatki w różnych
    miejscach;
-   kupuje kolejny efekt, chociaż podobny rezultat być może da się
    osiągnąć obecnym sprzętem.

ToneLab porządkuje te informacje i łączy je z praktycznym wykorzystaniem
sprzętu.

------------------------------------------------------------------------

## 3. Grupa docelowa i zakres

### Główna grupa docelowa

Gitarzyści elektryczni grający w domu, salach prób i na koncertach,
którzy używają efektów gitarowych i chcą lepiej kontrolować swój sprzęt
oraz brzmienie.

### Grupy dodatkowe

-   początkujący użytkownicy efektów gitarowych;
-   gitarzyści eksperymentujący z brzmieniem;
-   osoby posiadające rozbudowane pedalboardy;
-   muzycy dokumentujący swój sprzęt;
-   osoby planujące rozbudowę zestawu.

### Zakres pierwszej wersji

Pierwsza wersja produktu koncentruje się na gitarzystach i efektach typu
stompbox.

Model danych powinien jednak od początku umożliwiać rozszerzenie
katalogu o:

-   gitary;
-   wzmacniacze;
-   kolumny i głośniki;
-   zasilacze;
-   multiefekty;
-   kontrolery i przełączniki;
-   inne urządzenia występujące w gitarowym torze sygnałowym.

Nie oznacza to, że wszystkie te kategorie muszą być w pełni obsługiwane
w MVP.

------------------------------------------------------------------------

## 4. Główne moduły produktu

### 4.1. GearBook --- mój sprzęt

Prywatny katalog urządzeń należących do użytkownika.

Użytkownik może dodawać sprzęt z globalnej bazy albo utworzyć własny
wpis, jeżeli urządzenie nie istnieje jeszcze w katalogu.

Informacje o egzemplarzu użytkownika:

-   model i producent;
-   data i cena zakupu;
-   stan urządzenia;
-   numer seryjny --- opcjonalnie, widoczny wyłącznie dla właściciela;
-   własne zdjęcia;
-   prywatne notatki;
-   dokumenty zakupu i gwarancji;
-   historia napraw i serwisu;
-   status posiadania, np. posiadany, sprzedany, pożyczony.

GearBook przechowuje informacje o konkretnym egzemplarzu, a nie kopię
całej specyfikacji modelu.

### 4.2. Global Gear Database --- globalna baza sprzętu

Publiczny katalog modeli urządzeń wykorzystywany przez wszystkie moduły
ToneLab.

Dane modelu mogą obejmować:

-   producenta i nazwę modelu;
-   kategorię i typ urządzenia;
-   opis i podstawowe parametry;
-   rodzaj efektu;
-   kontrolki oraz ich funkcje;
-   wymagania dotyczące zasilania;
-   złącza wejściowe i wyjściowe;
-   informacje o torze sygnału;
-   instrukcje i odnośniki do dokumentacji producenta;
-   zdjęcia referencyjne, jeżeli istnieje odpowiednia licencja lub
    zgoda.

Baza powinna rozróżniać dane potwierdzone przez producenta, dane
pochodzące ze społeczności oraz informacje niezweryfikowane.

Użytkownicy mogą zgłaszać poprawki i proponować nowe urządzenia. Zmiany
w katalogu powinny podlegać moderacji lub mechanizmowi weryfikacji.

**Ważne:** ToneLab nie powinien zakładać, że może kopiować zdjęcia,
opisy i kompletne katalogi z innych serwisów. Dane należy pozyskiwać z
legalnych źródeł, dokumentacji producentów, własnych opracowań i źródeł
o odpowiednich licencjach.

### 4.3. Pedalboard Builder --- kreator pedalboardów

Wizualny edytor pozwalający budować konfiguracje z urządzeń zapisanych w
GearBook.

Funkcjonalności docelowe:

-   dodawanie urządzeń z własnej kolekcji;
-   zmiana kolejności efektów;
-   wizualne przedstawienie połączeń;
-   rozróżnienie toru sygnału i zasilania;
-   zapisywanie wielu konfiguracji;
-   opisywanie zastosowania konfiguracji;
-   przypisywanie ustawień do urządzeń;
-   kopiowanie i modyfikowanie istniejącego pedalboardu.

Przykładowe konfiguracje:

-   Home Setup;
-   Recording Setup;
-   Fuzz Experiments;
-   Classic Rock;
-   Clean Ambient.

Pedalboard nie powinien być tylko obrazkiem. Musi przechowywać
urządzenia, ich pozycje, kolejność i relacje pomiędzy połączeniami.

Edytor może być zbudowany jako dedykowany komponent React. Nie należy
ograniczać go do standardowych komponentów biblioteki UI.

### 4.4. Power Manager --- zarządzanie zasilaniem

Moduł sprawdzający kompatybilność zasilania urządzeń.

Analizowane parametry:

-   napięcie;
-   AC/DC;
-   polaryzacja;
-   rodzaj i rozmiar złącza;
-   pobór prądu;
-   dostępny budżet prądowy wyjścia;
-   izolacja wyjść zasilacza;
-   ograniczenia połączeń typu daisy chain.

Przykładowy scenariusz:

Użytkownik dodaje efekty do pedalboardu i przypisuje im posiadany
zasilacz. ToneLab sprawdza parametry urządzeń i zasilacza, wskazuje
niezgodności oraz ostrzega przed konfiguracjami, których bezpieczeństwa
nie da się potwierdzić.

Wyniki powinny rozróżniać:

-   zgodność potwierdzoną;
-   niezgodność;
-   brak wystarczających danych;
-   konfigurację wymagającą dodatkowej weryfikacji.

Nie należy przedstawiać samego zsumowania poboru prądu jako pełnej
gwarancji bezpieczeństwa. Istotne są także izolacja wyjść, napięcie,
polaryzacja, typ zasilania i zalecenia producenta.

### 4.5. Tone Recipes --- tworzenie brzmień

Najważniejszy moduł wyróżniający ToneLab.

Użytkownik określa brzmienie, które chce uzyskać. Może wybrać gotową
kategorię, gatunek lub opisać cel własnymi słowami.

Przykładowe cele:

-   klasyczny bluesowy overdrive;
-   vintage fuzz;
-   psychodeliczne brzmienie;
-   ciężki distortion;
-   shoegaze;
-   przestrzenny clean;
-   brzmienie inspirowane określonym gatunkiem lub artystą.

ToneLab analizuje:

1.  Sprzęt dostępny w GearBook.
2.  Typy efektów potrzebne do uzyskania danego charakteru brzmienia.
3.  Możliwą kolejność urządzeń.
4.  Ustawienia początkowe dla konkretnych modeli.
5.  Ograniczenia sprzętowe i brakujące elementy.
6.  Alternatywne sposoby uzyskania zbliżonego rezultatu.

Przykładowy wynik receptury:

**Cel: psychodeliczny fuzz**

-   Fuzz --- ustawienia początkowe dobrane do konkretnego modelu.
-   Phaser --- umiarkowana szybkość modulacji.
-   Delay --- opcjonalny, z umiarkowanym feedbackiem.
-   Proponowana kolejność: Fuzz → Phaser → Delay.

Wartości pokręteł powinny być prezentowane zgodnie z rzeczywistym
zakresem konkretnego urządzenia. Nie wolno zakładać, że ustawienie „5"
oznacza to samo w różnych efektach.

Każda receptura powinna wyjaśniać, dlaczego zaproponowano dane
ustawienia i które elementy są eksperymentalnym punktem wyjścia.

### 4.6. Preset Library --- biblioteka presetów

Miejsce przechowywania ustawień pojedynczych efektów i całych
konfiguracji.

Preset może zawierać:

-   nazwę i opis;
-   charakter brzmienia;
-   gatunek lub zastosowanie;
-   wymagane urządzenia;
-   kolejność efektów;
-   ustawienia kontrolek;
-   dodatkowe wskazówki;
-   autora i źródło;
-   informację o sprzęcie, na którym preset został sprawdzony.

Presety mogą być prywatne, publiczne lub redakcyjne. W przyszłości
użytkownicy będą mogli udostępniać i oceniać konfiguracje.

Należy rozróżnić preset konkretnego urządzenia od receptury opisującej
całe brzmienie. Receptura może wykorzystywać wiele urządzeń i dopuszczać
alternatywy.

### 4.7. Manuals & Maintenance --- dokumentacja i serwis

Moduł uzupełniający GearBook:

-   przechowywanie instrukcji i dokumentów;
-   odnośniki do oficjalnej dokumentacji;
-   prywatne notatki serwisowe;
-   historia napraw;
-   przypomnienia o konserwacji;
-   dokumenty zakupu i gwarancji.

Część funkcji może zostać odłożona poza MVP.

------------------------------------------------------------------------

## 5. Główne scenariusze użytkownika

### Scenariusz A --- dodanie sprzętu

1.  Użytkownik wyszukuje model w globalnej bazie.
2.  Otwiera kartę urządzenia.
3.  Dodaje model do GearBook.
4.  Uzupełnia informacje o swoim egzemplarzu.
5.  Urządzenie staje się dostępne w kreatorze pedalboardów i
    recepturach.

### Scenariusz B --- budowanie pedalboardu

1.  Użytkownik tworzy nową konfigurację.
2.  Dodaje urządzenia z GearBook.
3.  Ustala kolejność i połączenia.
4.  Przypisuje ustawienia.
5.  Zapisuje konfigurację.
6.  Opcjonalnie sprawdza zasilanie.

### Scenariusz C --- poszukiwanie brzmienia

1.  Użytkownik wybiera lub opisuje pożądane brzmienie.
2.  ToneLab analizuje jego sprzęt.
3.  Aplikacja proponuje recepturę.
4.  Użytkownik sprawdza kolejność i ustawienia.
5.  Zapisuje recepturę jako własny preset lub konfigurację.

### Scenariusz D --- kontrola zasilania

1.  Użytkownik przypisuje zasilacz do pedalboardu.
2.  Aplikacja porównuje parametry zasilacza i efektów.
3.  Wskazuje zgodności, niezgodności i braki danych.
4.  Użytkownik może zmienić przypisanie lub konfigurację.

### Scenariusz E --- odkrywanie sprzętu

1.  Użytkownik przegląda globalną bazę.
2.  Porównuje modele i parametry.
3.  Sprawdza, czy dane urządzenie może uzupełnić jego zestaw.
4.  Dodaje wybrany model do listy rozważanych zakupów lub GearBook po
    zakupie.

------------------------------------------------------------------------

## 6. MVP --- pierwsza wersja produktu

MVP powinno sprawdzić, czy użytkownicy chcą katalogować sprzęt i
wykorzystywać go do budowania konfiguracji oraz receptur brzmieniowych.

### Zakres MVP

#### 1. Global Gear Database

-   producenci;
-   modele efektów gitarowych;
-   kategorie i typy efektów;
-   podstawowe specyfikacje;
-   kontrolki i ich opisy;
-   parametry zasilania;
-   wyszukiwanie i filtrowanie.

#### 2. GearBook

-   dodawanie modeli do prywatnej kolekcji;
-   własne notatki;
-   zdjęcia użytkownika;
-   data i cena zakupu;
-   podstawowe informacje o stanie urządzenia.

#### 3. Pedalboard Builder --- wersja podstawowa

-   tworzenie pedalboardu;
-   dodawanie efektów;
-   zmiana kolejności;
-   zapisywanie konfiguracji;
-   przypisywanie ustawień do urządzeń.

Zaawansowany edytor graficzny i rozbudowane połączenia mogą być
rozwijane etapami.

#### 4. Power Manager --- wersja podstawowa

-   zapis parametrów zasilania;
-   kontrola napięcia i polaryzacji;
-   porównanie wymaganego i dostępnego prądu;
-   ostrzeżenia o brakujących danych i niezgodnościach.

#### 5. Tone Recipes --- wersja podstawowa

-   katalog przygotowanych receptur;
-   filtrowanie według charakteru brzmienia i rodzaju efektu;
-   dopasowanie receptury do sprzętu użytkownika;
-   ustawienia początkowe dla obsługiwanych modeli;
-   zapisywanie własnych receptur.

### Poza MVP

-   rozbudowana społeczność;
-   komentarze i oceny;
-   zaawansowany asystent AI;
-   automatyczne rozpoznawanie sprzętu ze zdjęć;
-   integracje ze sklepami;
-   rozbudowany system serwisowy;
-   natywne aplikacje mobilne;
-   zaawansowane rekomendacje zakupowe.

------------------------------------------------------------------------

## 7. Architektura techniczna

### Założenia

-   aplikacja wieloplatformowa dostępna z desktopów, tabletów i smartfonów przez przeglądarkę;
-   responsywny interfejs oraz PWA jako pierwszy sposób udostępnienia aplikacji mobilnej;
-   możliwość instalacji PWA na ekranie głównym urządzeń, z ikoną aplikacji i uruchamianiem w trybie standalone, tam gdzie platforma to obsługuje;
-   TypeScript w frontendzie i backendzie;
-   lokalne środowisko developerskie bez płatnego hostingu bazy;
-   architektura umożliwiająca późniejsze wdrożenie oraz rozwój w kierunku aplikacji opakowanej natywnie lub osobnego klienta mobilnego;
-   monorepo zarządzane przez npm workspaces.

### Frontend

-   Next.js;
-   React;
-   TypeScript;
-   React-Bootstrap;
-   Bootstrap 5;
-   natywny CSS (bez Sass/SCSS);
-   Redux Toolkit;
-   RTK Query;
-   React Hook Form;
-   Framer Motion;
-   Lucide React.

**Podejście wieloplatformowe:** Next.js pozostaje wspólną aplikacją
frontendową dla desktopu, tabletu i telefonu. Na początek nie tworzymy
oddzielnego frontendu mobilnego. PWA zapewnia instalowalność i wybrane
możliwości offline, natomiast Express REST API pozostaje niezależną
warstwą backendową współdzieloną przez obecny frontend i ewentualnych
przyszłych klientów mobilnych.

**Stylowanie:** na początek używać zwykłego CSS, bez Sass/SCSS i bez obowiązkowego CSS Modules. Wykorzystywać natywne możliwości współczesnego CSS, w szczególności Custom Properties (zmienne), CSS Nesting, media queries, container queries, `@layer` i funkcje takie jak `clamp()` oraz `color-mix()`, z uwzględnieniem docelowych przeglądarek. Organizować style w osobnych plikach globalnych, tematycznych i komponentowych oraz stosować konsekwentne nazewnictwo klas, np. BEM. CSS Modules można ponownie rozważyć, jeśli skala projektu ujawni realną potrzebę izolacji styli.

**Biblioteka UI:** React-Bootstrap jako podstawowa biblioteka
komponentów. Na początku należy używać stabilnej wersji 2.x, a
aktualizację do kolejnej głównej wersji ocenić po sprawdzeniu jej
stabilności i kompatybilności.

Nie zakładamy używania MUI ani shadcn/ui.

Elementy wymagające indywidualnego zachowania, szczególnie Pedalboard
Builder, powinny być tworzone jako własne komponenty React.
React-Bootstrap ma przyspieszać budowę formularzy, nawigacji, modali,
kart i pozostałych standardowych elementów interfejsu, a nie ograniczać
projekt wizualny.

### Backend

-   Node.js;
-   Express;
-   TypeScript;
-   REST API;
-   JWT --- jeśli wybrany model uwierzytelniania będzie go wymagał;
-   Multer do obsługi przesyłanych plików.

### Baza danych

-   PostgreSQL;
-   Prisma ORM;
-   migracje Prisma;
-   seed danych developerskich.

### Środowisko developerskie

-   npm;
-   npm workspaces;
-   Docker;
-   Docker Compose;
-   VS Code;
-   Git.

------------------------------------------------------------------------

## 8. Monorepo i organizacja projektu

Proponowana struktura:

``` text
tonelab/
├── apps/
│   ├── web/                  # Next.js frontend (responsive web app / PWA)
│   └── api/                  # Express backend
│
├── packages/
│   ├── shared/               # Wspólne typy i schematy
│   └── config/               # Wspólna konfiguracja, jeśli potrzebna
│
├── infrastructure/
│   └── docker/
│       └── docker-compose.yml
│
├── docs/
│   ├── product/
│   ├── database/
│   └── api/
│
├── package.json
├── package-lock.json
└── README.md
```

Należy używać npm workspaces i jednego głównego `package-lock.json`. Nie
dodawać pnpm ani plików konfiguracyjnych charakterystycznych dla pnpm.

Przykładowe skrypty głównego `package.json` można ustalić podczas
inicjalizacji repozytorium.

------------------------------------------------------------------------

## 9. Lokalna baza danych --- bez opłat za hosting

Na etapie developmentu baza działa lokalnie na komputerze użytkownika.

Proponowany zestaw:

-   PostgreSQL uruchamiany w Dockerze;
-   Prisma jako ORM i narzędzie migracji;
-   DBeaver Community lub rozszerzenie PostgreSQL w VS Code do podglądu
    danych.

Przykładowy `docker-compose.yml`:

``` yaml
services:
  db:
    image: postgres:17
    container_name: tonelab-db
    restart: unless-stopped
    environment:
      POSTGRES_USER: tonelab
      POSTGRES_PASSWORD: local_dev_password
      POSTGRES_DB: tonelab
    ports:
      - "5432:5432"
    volumes:
      - tonelab_data:/var/lib/postgresql/data

volumes:
  tonelab_data:
```

Uruchomienie:

``` bash
docker compose up -d
```

Lokalny adres bazy:

``` text
localhost:5432
```

Hasło w przykładzie jest przeznaczone wyłącznie do lokalnego środowiska
developerskiego. Nie należy używać go w środowisku produkcyjnym.

W przyszłości można przenieść bazę do zarządzanego PostgreSQL lub na
własny serwer. Przy zachowaniu PostgreSQL i migracji zmiana środowiska
nie powinna wymagać przebudowy modelu danych.

------------------------------------------------------------------------

## 10. Wstępny model danych

Model powinien rozdzielać globalne informacje o modelach urządzeń od
prywatnych danych egzemplarzy użytkowników.

### Globalna baza sprzętu

-   `Brand` --- producent;
-   `GearCategory` --- kategoria urządzenia;
-   `GearDevice` --- konkretny model;
-   `GearControl` --- kontrolka urządzenia;
-   `GearSpecification` --- parametry techniczne;
-   `GearPowerRequirement` --- wymagania dotyczące zasilania;
-   `GearConnector` --- złącza urządzenia;
-   `GearManual` --- dokumentacja i odnośniki;
-   `GearSource` --- źródło i pochodzenie informacji.

### Prywatne dane użytkowników

-   `User` --- konto użytkownika;
-   `UserGear` --- konkretny egzemplarz w kolekcji;
-   `UserGearPhoto` --- zdjęcia użytkownika;
-   `UserGearNote` --- prywatne notatki;
-   `UserAttachment` --- dokumenty i załączniki;
-   `MaintenanceRecord` --- historia serwisowa.

### Pedalboardy

-   `Pedalboard` --- konfiguracja;
-   `PedalboardItem` --- urządzenie umieszczone w konfiguracji;
-   `PedalboardConnection` --- połączenie między elementami;
-   `PedalboardSetting` --- ustawienia urządzenia w danym pedalboardzie.

### Zasilanie

-   `PowerSupply` --- model zasilacza;
-   `UserPowerSupply` --- egzemplarz zasilacza użytkownika;
-   `PowerSupplyOutput` --- parametry konkretnego wyjścia;
-   `PowerAssignment` --- przypisanie wyjścia do urządzenia.

### Presety i receptury

-   `Preset` --- ustawienia pojedynczego urządzenia lub konfiguracji;
-   `PresetDevice` --- urządzenia wykorzystywane przez preset;
-   `PresetControlValue` --- wartości kontrolek;
-   `ToneRecipe` --- receptura brzmieniowa;
-   `ToneRecipeStep` --- kolejne kroki receptury;
-   `ToneRecipeAlternative` --- alternatywne urządzenia lub rozwiązania.

To model koncepcyjny. Szczegółowe relacje, typy pól, indeksy i
ograniczenia należy zaprojektować przed implementacją migracji.

### Ważne rozróżnienie

`GearDevice` opisuje model urządzenia w globalnej bazie.

`UserGear` opisuje konkretny egzemplarz należący do użytkownika.

Przykład:

-   globalny model: Chaos FX Fuzz Machine;
-   egzemplarz użytkownika: jego własny Fuzz Machine;
-   prywatne dane: data zakupu, zdjęcia, cena i notatki;
-   preset: ustawienia tego modelu;
-   pedalboard: konfiguracja, w której ten egzemplarz jest używany.

Dzięki temu wielu użytkowników może posiadać ten sam model bez
duplikowania jego globalnej specyfikacji.

------------------------------------------------------------------------

## 11. Dane i jakość katalogu

Globalna baza sprzętu będzie jednym z najważniejszych zasobów ToneLab.

Warto od początku przechowywać:

-   źródło każdej istotnej informacji;
-   datę ostatniej weryfikacji;
-   status weryfikacji;
-   autora lub osobę zgłaszającą zmianę;
-   informację, czy dane pochodzą od producenta, czy od społeczności.

Nie wszystkie pola będą dostępne dla każdego urządzenia. Schemat
powinien dopuszczać brakujące dane bez wstawiania fikcyjnych wartości.

W szczególności nie należy zgadywać poboru prądu, polaryzacji ani innych
parametrów zasilania. Brak danych powinien być jawnie prezentowany w
aplikacji.

------------------------------------------------------------------------

## 12. Kierunek UX i interfejsu

ToneLab powinien mieć charakter nowoczesnego narzędzia dla muzyków, a
nie generycznego panelu administracyjnego.

### Główna nawigacja

-   Dashboard;
-   My Gear;
-   Pedalboards;
-   Tone Recipes;
-   Presets;
-   Power Manager;
-   Gear Database.

### Dostęp z urządzeń mobilnych

ToneLab nie powinien być projektowany jako aplikacja przeznaczona
wyłącznie do pracy na komputerze. Użytkownik powinien móc wygodnie
korzystać z tego samego konta i danych na desktopie, tablecie oraz
smartfonie.

-   Desktop: pełny zakres funkcji i rozbudowane widoki robocze.
-   Tablet: pełny lub niemal pełny zakres funkcji, z układem dostosowanym do dotyku.
-   Smartfon: szybki dostęp do GearBook, zapisanych pedalboardów, ustawień efektów, Tone Recipes, Preset Library i Power Managera.
-   Interfejs mobilny może upraszczać sposób prezentacji i edycji, ale nie powinien bez powodu blokować kluczowych danych.
-   Pedalboard Builder na telefonie powinien oferować przede wszystkim wygodny podgląd, listę elementów, zmianę kolejności i edycję parametrów; pełny edytor wizualny pozostaje priorytetem dla większych ekranów.

### Dashboard

Proponowane elementy:

-   skrót do własnej kolekcji;
-   ostatnio używane pedalboardy;
-   ostatnio edytowane presety;
-   szybkie rozpoczęcie tworzenia receptury;
-   ostatnio dodane urządzenia;
-   ostrzeżenia dotyczące niekompletnych danych lub zasilania.

### Kierunek wizualny

-   przejrzysty, techniczny interfejs;
-   wyraźna hierarchia informacji;
-   własny motyw kolorystyczny oparty na Bootstrapie;
-   natywny CSS z Custom Properties, CSS Nesting i responsywnymi regułami;
-   Lucide React jako spójny zestaw ikon;
-   Framer Motion do subtelnych animacji;
-   własne komponenty dla wizualnego edytora pedalboardów.

Nie należy uzależniać całego wyglądu aplikacji od domyślnego stylu
React-Bootstrap.

------------------------------------------------------------------------

## 13. Plan rozwoju

### Etap 1 --- fundament

-   utworzenie repozytorium npm workspaces;
-   konfiguracja Next.js i Express;
-   przygotowanie responsywnego szkieletu aplikacji oraz podstaw PWA;
-   lokalny PostgreSQL w Dockerze;
-   Prisma i migracje;
-   globalna baza producentów i urządzeń;
-   podstawowy GearBook.

### Etap 2 --- konfiguracje

-   Pedalboard Builder;
-   zapisywanie kolejności efektów;
-   przypisywanie ustawień;
-   podstawowe połączenia sygnałowe;
-   Power Manager.

### Etap 3 --- tworzenie brzmień

-   Tone Recipes;
-   biblioteka presetów;
-   dopasowywanie receptur do sprzętu użytkownika;
-   własne receptury;
-   alternatywy dla brakujących urządzeń.

### Etap 4 --- inteligentny asystent

-   opis brzmienia językiem naturalnym;
-   rekomendowanie konfiguracji;
-   analiza brakującego sprzętu;
-   wyjaśnianie proponowanych ustawień;
-   personalizacja na podstawie zapisanych konfiguracji i opinii
    użytkownika.

### Etap 5 --- społeczność

-   publiczne presety;
-   udostępnianie pedalboardów;
-   oceny i komentarze;
-   profile użytkowników;
-   zgłaszanie i weryfikowanie danych katalogowych.

### Sekcja zadań wdrożeniowych

#### Etap 1 --- fundament

-   [x] Utworzenie repozytorium npm workspaces.
-   [x] Konfiguracja Next.js i Express.
-   [x] Przygotowanie responsywnego szkieletu aplikacji i podstaw PWA.
-   [x] Konfiguracja lokalnego PostgreSQL w Dockerze.
-   [x] Konfiguracja Prisma, schematu danych i migracji inicjalnej.
-   [x] Przygotowanie podstaw globalnej bazy producentów i urządzeń.
-   [x] Wdrożenie pełnego interfejsu i API GearBook.
-   [x] Konfiguracja i18n z językami polskim i angielskim.
-   [x] Dodanie skryptu zatrzymującego porty używane przez projekt.

#### Jakość projektu

-   [x] Konfiguracja Biome, Vitest, lint-staged i Husky.
-   [x] Konfiguracja CI dla lintowania, typów, testów i builda.
-   [x] Pokrycie testami podstawowych endpointów API, dashboardu i zmiany języka.
-   [x] Pokrycie testami walidacji zapytań i kart katalogu sprzętu.
-   [x] Pokrycie testami zgodności zasilania, kolejności efektów i dopasowania receptur.
-   [x] Pokrycie testami dostępności presetów i alternatyw w recepturach.
-   [x] Storybook dla wspólnych komponentów GearCard i PowerStatus.
-   [x] Automatyczne testy WCAG z axe/jest-axe dla reprezentatywnych komponentów.
-   [x] Weryfikacja produkcyjnego builda Next.js i Express.
-   [ ] Uruchomienie migracji i seeda na lokalnym PostgreSQL — wymagane poza repo: uruchomienie Docker Desktop i demona PostgreSQL.

#### Etap 2 --- konfiguracje

-   [x] Pedalboard Builder w wersji listowej z obsługą RWD.
-   [x] Zapisywanie i zmiana kolejności efektów.
-   [x] Przypisywanie ustawień kontrolek do urządzeń w pedalboardzie.
-   [x] Podstawowe połączenia sygnałowe odtwarzane z kolejności pedalboardu.
-   [x] Power Manager i interfejs zarządzania zasilaniem.

#### Etap 3 --- tworzenie brzmień

-   [x] Katalog przygotowanych Tone Recipes i filtrowanie według charakteru.
-   [x] Dopasowanie receptur do typu efektów w GearBook.
-   [x] Ustawienia początkowe i uzasadnienia kroków receptury.
-   [x] Zapisywanie własnych receptur użytkownika.
-   [x] Biblioteka Preset Library dla konkretnych modeli i prywatnych ustawień.
-   [x] Alternatywy dla brakujących urządzeń w dopasowaniu i interfejsie receptur.

#### Etap 4 --- inteligentny asystent

-   [x] Opis brzmienia językiem naturalnym w języku polskim i angielskim.
-   [x] Rekomendowanie zapisanych receptur na podstawie opisu i GearBook.
-   [x] Analiza brakującego sprzętu i dostępnych alternatyw.
-   [x] Wyjaśnianie proponowanych kroków i oznaczanie rekomendacji jako punktu startowego.
-   [x] Zbieranie ocen przydatności i lekkie uwzględnianie ich w późniejszym rankingu.

#### Etap 5 --- społeczność

-   [x] Publiczne receptury, presety i pedalboardy.
-   [x] Oceny, komentarze i ulubione dla publicznych materiałów.
-   [x] Publiczny profil użytkownika z kontrolą widoczności.
-   [x] Zgłaszanie danych katalogowych i endpoint moderacyjny.
-   [x] Bezpieczna projekcja publicznych danych bez e-maila, ceny zakupu i prywatnych notatek.

#### Audyt Clean Code i stabilizacja

-   [x] Code review repozytorium i rejestracja krytycznych ryzyk.
-   [x] Blokada usuwania sprzętu wykorzystywanego przez pedalboardy lub zasilanie.
-   [x] Atomowe dodawanie efektów z transakcyjną kolejnością i blokadą serializacji boardu.
-   [x] Obsługa Escape, trapu fokusu i przywracania fokusu w mobilnej nawigacji.
-   [x] Podłączenie statycznych metryk dashboardu do endpointów RTK Query.
-   [ ] Rozdzielenie monolitycznego `store/api.ts` na feature-based endpoint modules — możliwe w repo, ale uznane za osobny etap refaktoru.
-   [ ] Rozdzielenie `power-manager.tsx` i pozostałych dużych komponentów na formularz, listę i panel statusów.
-   [x] Rozszerzenie testów E2E WCAG o 9 głównych tras w jasnym i ciemnym motywie.
-   [ ] Rozszerzenie testów integracyjnych o usuwanie sprzętu, współbieżny reorder i błędy mutacji społeczności.
-   [x] Podstawowa kolejka mutations w IndexedDB: odtwarzanie w kolejności zapisu, TTL 7 dni, limit prób, porzucanie trwale odrzuconych zmian (4xx) i czyszczenie przy wylogowaniu — wymagane domknięcie: klucze idempotencji i testy Service Workera.

#### Przegląd kodu (CR) i poprawki

-   [x] Domyślny sekret sesji odrzucany w produkcji; brak sesji w produkcji zwraca `401` zamiast `500`.
-   [x] Seed nie tworzy już konta moderatora ze znanym hasłem (`SEED_LOCAL_USER_PASSWORD` opcjonalne).
-   [x] Logowanie: limit prób, wyrównany czas odpowiedzi dla nieistniejącego konta, obsługa wyścigu przy rejestracji.
-   [x] Formularz konta nie pokazuje błędu niezalogowanemu użytkownikowi; zmiana konta czyści cache RTK Query.
-   [x] Kolejka offline: poprawna kolejność, porzucanie odrzuconych zmian, brak równoległych synchronizacji, rejestracja Background Sync, odświeżenie danych po synchronizacji.
-   [x] Service Worker nie zapisuje w cache odpowiedzi błędnych.
-   [x] Motyw: inicjalizacja przed pierwszym renderem (bez migotania) oraz naprawa nadpisywania zapisanego wyboru przy wejściu na ustawienia.
-   [x] Miniatury sprzętu: naprawiony niezinterpolowany gradient, brak zduplikowanych ID.
-   [x] Dashboard: ostrzeżenie zasilania dotyczy tylko przypisanych urządzeń bez danych; usunięte martwe teksty zastępcze.
-   [x] Zależności przeniesione do właściwych workspace'ów; spójne wersje Framer Motion; job E2E w CI; artefakty Storybook/Playwright poza repozytorium.

#### Kolejne kroki projektu

1. Uruchomić Docker Desktop i wykonać migrację oraz seed PostgreSQL — operacja poza repo.
2. [x] Uzupełnić podstawowy mechanizm rejestracji, logowania, sesji i wylogowania w API i ustawieniach.
3. [x] Podłączyć metryki i ostrzeżenia dashboardu do danych API/RTK Query.
4. Rozdzielić monolityczny `store/api.ts` na endpoint modules według funkcji.
5. Rozbić `power-manager.tsx` i pozostałe duże komponenty na formularz, listę i panel statusów.
6. Dokończyć synchronizację IndexedDB: konflikty, TTL danych, ograniczenie rozmiaru i testy retry.
7. Rozszerzyć testy integracyjne i E2E o usuwanie sprzętu, współbieżny reorder i błędy mutations.
8. [x] Dokończyć dokumentację Storybook oraz Playwright/axe dla głównych przepływów i obu motywów.
9. Rozszerzyć moderację i pełną bibliotekę Preset Library po stabilizacji uwierzytelniania.
10. Podłączyć asystenta do modelu AI dopiero po decyzji o dostawcy, danych wejściowych, kosztach,
    prywatności i zasadach moderacji — decyzje i utrzymanie usługi poza repo.

------------------------------------------------------------------------

## 14. Zasady projektowe

1.  **Najpierw solidny model danych.** Nie budować rekomendacji na
    niekompletnych lub wymyślonych parametrach.
2.  **Globalne modele oddzielone od prywatnych egzemplarzy.** Nie
    duplikować specyfikacji urządzeń w kolekcjach użytkowników.
3.  **Brak danych to też informacja.** Aplikacja ma jasno pokazywać,
    czego nie wie.
4.  **Receptury muszą być dopasowane do konkretnych urządzeń.** Te same
    nazwy kontrolek i wartości nie oznaczają identycznego działania w
    różnych efektach.
5.  **Pedalboard to struktura danych, nie tylko grafika.** Połączenia i
    ustawienia muszą być możliwe do zapisania i odtworzenia.
6.  **Bez przedwczesnego AI.** Najpierw katalog, reguły i dobre dane,
    potem inteligentne rekomendacje.
7.  **Lokalny development bez kosztów hostingu.** Płatne usługi wdrażamy
    dopiero wtedy, gdy będą potrzebne.
8.  **Rozszerzalność bez rozdmuchiwania MVP.** Projektujemy z myślą o
    przyszłych kategoriach, ale pierwszą wersję skupiamy na efektach
    gitarowych.

------------------------------------------------------------------------

## 15. Jakość, testowanie, dostępność i automatyzacja

Jakość techniczna nie może być dodatkiem na koniec projektu. Testy,
responsywność, dostępność i automatyczne kontrole powinny być
uwzględnione od pierwszego etapu developmentu.

### 15.1. Strategia testów

Stosujemy piramidę testów: dużo szybkich testów jednostkowych,
odpowiednią liczbę testów integracyjnych oraz mniejszą, dobrze dobraną
grupę testów end-to-end.

**Testy jednostkowe**

Proponowane narzędzia: - Vitest; - React Testing Library; -
`@testing-library/user-event`.

Zakres: - funkcje domenowe i walidatory; - przeliczanie poboru prądu i
reguły kompatybilności zasilania; - logika dopasowywania Tone Recipes; -
komponenty React i ich zachowanie z perspektywy użytkownika; -
formularze, stany błędów i przypadki brzegowe.

Testy komponentów powinny w miarę możliwości sprawdzać zachowanie
interfejsu, a nie szczegóły jego wewnętrznej implementacji.

**Testy integracyjne**

Proponowane narzędzia: - Vitest; - Supertest dla API Express; -
PostgreSQL testowy uruchamiany w Dockerze; - Mock Service Worker (MSW)
do kontrolowania odpowiedzi API w testach frontendowych.

Zakres: - endpointy REST i walidacja danych; - współpraca backendu z
bazą danych; - operacje Prisma i transakcje; - uprawnienia i izolacja
danych użytkowników; - zapisywanie i odczytywanie pedalboardów, presetów
i receptur; - obsługa błędów oraz niekompletnych danych katalogowych.

Testy integracyjne nie powinny korzystać z produkcyjnej ani
developerskiej bazy danych. Powinny mieć własną bazę testową i
deterministyczne dane.

**Testy end-to-end (E2E)**

Proponowane narzędzie: Playwright.

Najważniejsze ścieżki: - rejestracja/logowanie, jeśli funkcje kont będą
już dostępne; - wyszukanie urządzenia i dodanie go do GearBook; -
utworzenie i zapisanie pedalboardu; - edycja ustawień efektu; -
sprawdzenie kompatybilności zasilania; - znalezienie receptury i
dopasowanie jej do posiadanego sprzętu.

Testy E2E powinny obejmować przynajmniej najważniejsze przepływy
użytkownika, a nie próbować automatyzować każdego wariantu interfejsu.

### 15.2. Storybook --- dokumentacja i rozwój komponentów

Storybook nie jest bezwzględnie konieczny do uruchomienia MVP, ale warto
go wprowadzić, gdy zacznie powstawać większa biblioteka własnych
komponentów.

Szczególnie przydatny będzie dla: - kontrolek i kart efektów; -
elementów GearBook; - elementów pedalboardu; - komponentów ustawień i
presetów; - stanów pustych, błędów, ładowania i ostrzeżeń; - komponentów
o wielu wariantach responsywnych.

Storybook powinien dokumentować komponenty, ich warianty i stany, a
także ułatwiać ich niezależne testowanie.

Proponowane dodatki: - testy interakcji komponentów; - accessibility
addon lub równoważne kontrole dostępności; - testy wizualne, jeżeli w
przyszłości pojawi się uzasadniona potrzeba i budżet na narzędzie typu
Chromatic.

**Decyzja:** nie blokować startu projektu konfiguracją Storybooka. Dodać
go, gdy pojawi się pierwsza większa grupa współdzielonych komponentów
lub gdy rozpocznie się intensywny rozwój Pedalboard Buildera.

### 15.3. RWD --- responsywność od początku

Aplikacja powinna być projektowana z uwzględnieniem telefonów,
tabletów, laptopów i dużych ekranów od pierwszych komponentów.
Mobile-first należy stosować tam, gdzie pomaga to uzyskać prosty i
czytelny interfejs; nie oznacza to wymuszania mobilnego układu na
złożonych narzędziach roboczych. Responsywność nie może polegać
wyłącznie na zmniejszeniu desktopowego widoku.

Założenia: - obsługa telefonów, tabletów, laptopów i dużych ekranów; -
brak poziomego przewijania całej strony przy typowych szerokościach
urządzeń; - czytelna nawigacja mobilna; - odpowiednie rozmiary pól,
przycisków i obszarów dotykowych; - tabele z rozwiązaniem mobilnym, np.
przewijaniem w obrębie komponentu lub alternatywnym układem kart; -
formularze dostosowane do małych ekranów; - grafiki i media skalujące
się do dostępnej przestrzeni; - testowanie kluczowych widoków na kilku
szerokościach ekranu.

Pedalboard Builder wymaga osobnego podejścia: - na desktopie może
oferować pełny edytor wizualny; - na tabletach powinien zachować
najważniejsze funkcje edycji; - na telefonach może udostępniać
uproszczony widok listy, zmianę kolejności i edycję parametrów, zamiast
wymuszać niewygodny drag-and-drop na małym ekranie.

Punkty kontrolne RWD należy ustalić jako tokeny/breakpointy projektu, a
nie rozrzucać przypadkowe wartości w poszczególnych komponentach.

### 15.4. WCAG i dostępność

Celem jest zgodność z **WCAG 2.2 na poziomie AA** od początku projektu.

Wymagania projektowe i implementacyjne: - pełna obsługa klawiaturą; -
widoczny fokus; - logiczna kolejność fokusu; - semantyczny HTML i
poprawna hierarchia nagłówków; - etykiety i instrukcje dla pól
formularzy; - komunikaty błędów możliwe do odczytania przez technologie
asystujące; - odpowiedni kontrast tekstu i elementów interfejsu; -
teksty alternatywne dla istotnych grafik; - brak przekazywania
informacji wyłącznie kolorem; - poprawne nazwy dostępnościowe przycisków
i ikon; - obsługa powiększenia i reflow; - ograniczanie animacji zgodnie
z `prefers-reduced-motion`; - odpowiednia dostępność modalów, menu,
tooltipów i elementów interaktywnych.

Komponenty React-Bootstrap należy sprawdzać pod kątem semantyki, obsługi
klawiatury i dostępności. Samo użycie biblioteki komponentów nie
gwarantuje zgodności z WCAG.

### 15.5. Automatyczne skany i kontrole jakości

Kontrole powinny działać lokalnie oraz w pipeline CI.

**Kod i formatowanie** - Biome --- lintowanie i formatowanie
TypeScript/JavaScript/JSON; - kontrola typów TypeScript; - testy
jednostkowe i integracyjne; - kontrola poprawności builda.

Biome będzie podstawowym narzędziem do lintowania i formatowania. Nie
należy równolegle konfigurować ESLint i Prettier bez konkretnej
potrzeby, aby uniknąć dublowania reguł i konfliktów.

**Dostępność** - axe-core, np. przez integrację z Playwright; - kontrole
dostępności najważniejszych widoków; - okresowy audyt ręczny z
klawiaturą i czytnikiem ekranu.

Automatyczne skany wykrywają tylko część problemów WCAG. Nie zastępują
ręcznej weryfikacji.

**Wydajność i jakość stron** - Lighthouse dla kluczowych widoków; -
kontrola Core Web Vitals na etapie wdrożeń; - sprawdzanie błędów konsoli
i nieudanych żądań w testach E2E.

**Bezpieczeństwo i zależności** - `npm audit` --- kontrola znanych
podatności w zależnościach; - GitHub Dependabot lub równoważny mechanizm
aktualizacji i alertów; - CodeQL lub równoważna analiza statyczna kodu w
CI; - skan sekretów, np. Gitleaks; - skan obrazu Docker, np. Trivy, gdy
projekt zacznie budować obrazy do wdrożeń.

Wyniki skanów powinny być analizowane. Nie należy automatycznie
ignorować ostrzeżeń ani bezrefleksyjnie aktualizować wszystkich
zależności bez sprawdzenia wpływu na projekt.

### 15.6. Husky, lint-staged i Biome

Przed commitem powinny automatycznie uruchamiać się szybkie kontrole
zmienionych plików.

Proponowany zestaw: - Husky --- obsługa Git hooks; - lint-staged ---
uruchamianie poleceń na plikach przygotowanych do commita; - Biome ---
lint i formatowanie.

Przykładowa konfiguracja `lint-staged` w głównym `package.json`:

``` json
{
  "lint-staged": {
    "*.{js,jsx,ts,tsx,json,jsonc}": [
      "biome check --write"
    ]
  }
}
```

Przykładowy hook `.husky/pre-commit`:

``` sh
npx lint-staged
```

Hook pre-commit powinien być szybki. Pełny zestaw testów, build, skany
bezpieczeństwa i testy E2E powinny działać w CI, aby nie spowalniać
codziennej pracy.

Husky nie zastępuje CI --- hooki można ominąć, dlatego obowiązkowe
kontrole muszą być również wykonywane na serwerze CI.

### 15.7. CI --- automatyczna kontrola zmian

Proponowany pipeline GitHub Actions uruchamiany dla pull requestów i
głównej gałęzi:

1.  instalacja zależności przez `npm ci`;
2.  Biome check;
3.  kontrola typów TypeScript;
4.  testy jednostkowe;
5.  testy integracyjne z testową bazą PostgreSQL;
6.  build frontendu i backendu;
7.  wybrane testy E2E Playwright;
8.  skan dostępności axe-core dla kluczowych ścieżek;
9.  kontrole bezpieczeństwa zależności i kodu.

Nie wszystkie zadania muszą wykonywać się w jednym jobie. Można je
rozdzielić i uruchamiać równolegle, jeśli ułatwi to utrzymanie pipeline.

**Zasada jakości:** pull request nie powinien być uznany za gotowy,
jeżeli obowiązkowe kontrole CI nie przechodzą.

------------------------------------------------------------------------

## 16. Definicja sukcesu MVP

MVP powinno umożliwić użytkownikowi wykonanie pełnego, użytecznego
przepływu:

1.  Znaleźć model efektu w katalogu lub dodać go samodzielnie.
2.  Dodać własny egzemplarz do GearBook.
3.  Zbudować pedalboard z posiadanych urządzeń.
4.  Zapisać ustawienia i konfigurację.
5.  Sprawdzić podstawową kompatybilność zasilania.
6.  Wybrać recepturę brzmieniową i zobaczyć, jak można ją odtworzyć na
    posiadanym sprzęcie.

Najważniejszym testem wartości produktu będzie to, czy użytkownik wraca
do ToneLab podczas eksperymentowania z brzmieniem, a nie tylko wtedy,
gdy chce sprawdzić listę posiadanych urządzeń.

------------------------------------------------------------------------

## 17. Potencjalne strategiczne kierunki dalszego rozwoju

Poniższe kierunki to większe obszary rozwoju produktu, a nie pojedyncze
funkcje. Każdy z nich może zawierać wiele inicjatyw operacyjnych, które
można realizować etapami.

Nie należy traktować ich jako zobowiązania do wdrożenia wszystkich. To
potencjalne ścieżki rozwoju po zweryfikowaniu MVP i potrzeb
użytkowników.

### 17.1. Tone Intelligence --- inteligentny asystent brzmienia

**Cel strategiczny:** uczynić ToneLab narzędziem, które aktywnie pomaga
osiągać zamierzone brzmienie, a nie tylko przechowuje dane o sprzęcie.

Potencjalne inicjatywy operacyjne: - wyszukiwanie brzmienia przez opis
tekstowy; - rekomendowanie konfiguracji na podstawie GearBook; -
dobieranie ustawień do konkretnych modeli efektów; - proponowanie
alternatyw, gdy użytkownik nie posiada wymaganego urządzenia; -
wyjaśnianie wpływu poszczególnych ustawień; - prowadzenie użytkownika
przez eksperymenty krok po kroku; - zapisywanie wyników prób i uczenie
rekomendacji na podstawie ocen użytkownika; - generowanie wariantów
receptury: subtelniejszy, bardziej agresywny, bardziej przestrzenny itp.

Rozwój powinien zaczynać się od jawnych reguł i dobrze opisanych danych,
a dopiero później wykorzystywać modele AI tam, gdzie rzeczywiście
poprawią jakość rekomendacji.

### 17.2. Gear Ecosystem --- kompleksowe centrum zarządzania sprzętem

**Cel strategiczny:** rozszerzyć ToneLab z katalogu efektów gitarowych
do kompletnego cyfrowego ekosystemu sprzętu muzycznego.

Potencjalne inicjatywy operacyjne: - pełna obsługa gitar, basów,
wzmacniaczy, kolumn i multiefektów; - zarządzanie kablami, kontrolerami
MIDI i innymi akcesoriami; - porównywanie modeli i wersji urządzeń; -
historia zakupów, sprzedaży, napraw i zmian konfiguracji; - zarządzanie
gwarancjami, dokumentami i wartością kolekcji; - eksport kolekcji do
PDF/CSV; - listy zakupowe i obserwowane modele; - import danych z plików
i ułatwione dodawanie sprzętu ze zdjęcia lub kodu produktu.

Ten kierunek zwiększa codzienną użyteczność ToneLab również poza samym
eksperymentowaniem z brzmieniem.

### 17.3. Tone Community --- społeczność i współdzielenie wiedzy

**Cel strategiczny:** zbudować sieć użytkowników, którzy rozwijają bazę
sprzętu, dzielą się recepturami i pomagają sobie w uzyskiwaniu brzmień.

Potencjalne inicjatywy operacyjne: - publiczne profile i kolekcje
sprzętu; - publikowanie presetów i całych pedalboardów; - oceny,
komentarze i zapisywanie ulubionych receptur; - wyszukiwanie
konfiguracji według posiadanych urządzeń; - zgłaszanie i weryfikowanie
danych globalnej bazy; - oznaczanie presetów jako przetestowanych na
konkretnym zestawie; - system reputacji autorów i kontrybutorów; -
moderacja treści i zgłoszeń.

Największą wartością społeczności powinny być praktyczne, możliwe do
odtworzenia konfiguracje, a nie sama aktywność społecznościowa.

### 17.4. Tone Discovery --- odkrywanie brzmień i edukacja

**Cel strategiczny:** pomóc użytkownikom rozwijać wiedzę o efektach,
technikach i charakterze brzmienia.

Potencjalne inicjatywy operacyjne: - przewodniki po typach efektów; -
porównania overdrive, distortion, fuzz, modulacji i efektów
przestrzennych; - interaktywne ścieżki nauki; - przykładowe konfiguracje
dla gatunków muzycznych; - słownik pojęć i parametrów; - ćwiczenia
pokazujące wpływ poszczególnych kontrolek; - kolekcje receptur
tematycznych; - wyjaśnienia różnic między podobnymi modelami efektów.

Ten kierunek może obniżyć próg wejścia dla początkujących gitarzystów i
zwiększyć zaangażowanie bardziej doświadczonych użytkowników.

### 17.5. Signal Chain Studio --- zaawansowane projektowanie toru sygnałowego

**Cel strategiczny:** rozwinąć Pedalboard Builder w narzędzie do
projektowania i analizowania całego toru sygnałowego.

Potencjalne inicjatywy operacyjne: - rozbudowany edytor połączeń; -
obsługa pętli efektów wzmacniacza; - osobne ścieżki sygnałowe i
zasilające; - rozgałęzienia, miksery i routing równoległy; - obsługa
MIDI i sterowania; - konfiguracje wielu wzmacniaczy i wyjść; - walidacja
kompatybilności połączeń; - dokumentowanie ustawień scenicznych i
studyjnych; - eksport czytelnych schematów połączeń.

To kierunek dla bardziej zaawansowanych użytkowników, którzy potrzebują
czegoś więcej niż prostej listy efektów.

### 17.6. ToneLab Companion --- integracje i praca poza przeglądarką

**Cel strategiczny:** sprawić, aby ToneLab towarzyszył użytkownikowi
podczas prób, nagrań, zakupów i konfiguracji sprzętu.

PWA jest częścią planu dostarczenia pierwszej wersji mobilnej, a nie
wyłącznie odległym pomysłem rozwojowym. Powinna umożliwiać instalację
aplikacji na ekranie głównym i wygodny dostęp do podstawowych funkcji
bez konieczności każdorazowego wpisywania adresu w przeglądarce.

Wymagania dla PWA i pracy mobilnej:
-   manifest aplikacji z nazwą, ikonami i odpowiednimi ustawieniami wyświetlania;
-   Service Worker cache'ujący shell aplikacji i wybrane statyczne zasoby;
-   podstawowa kolejka IndexedDB dla mutations i próba synchronizacji po powrocie sieci;
-   brak błędnego prezentowania danych jako aktualnych, gdy endpoint API nie był pobrany;
-   pełny dostęp offline do pedalboardów, presetów i ustawień wymaga osobnej warstwy IndexedDB oraz synchronizacji mutations;
-   do czasu wdrożenia tej warstwy PWA nie gwarantuje offline'owego odczytu danych użytkownika ani zapisania zmian;
-   każda przyszła synchronizacja musi mieć czytelny status i obsługę konfliktów;
-   dane lokalne wymagają ograniczonego TTL, bezpiecznego usuwania przy wylogowaniu i polityki konfliktów;
-   szybki podgląd konfiguracji i receptur na telefonie;
-   możliwość dodawania zdjęć sprzętu z aparatu lub galerii, zgodnie z możliwościami przeglądarki i uprawnieniami użytkownika.

Tryb offline nie oznacza, że wszystkie funkcje będą działały bez sieci.
Wyszukiwanie w globalnej bazie, logowanie, pobieranie nieznanych danych
czy operacje wymagające serwera mogą wymagać połączenia. Zakres offline
należy określić dla konkretnych funkcji i przetestować na obsługiwanych
platformach.

Dalsze potencjalne inicjatywy:
-   skanowanie kodów kreskowych lub QR przy dodawaniu sprzętu;
-   integracje z wybranymi narzędziami muzycznymi;
-   eksport i import presetów w obsługiwanych formatach;
-   integracje z MIDI lub urządzeniami, jeśli ich interfejsy i protokoły na to pozwalają;
-   synchronizacja danych pomiędzy urządzeniami.

Osobna aplikacja natywna nie jest wymagana na start. W przyszłości
można ocenić Capacitor jako sposób opakowania istniejącej aplikacji
webowej albo React Native/Expo jako osobny klient mobilny. Decyzję
należy podjąć na podstawie potrzeb dostępu do funkcji systemowych,
doświadczeń użytkowników i ograniczeń PWA.

### 17.7. Gear Market Intelligence --- wsparcie decyzji zakupowych

**Cel strategiczny:** pomagać użytkownikom podejmować lepsze decyzje
dotyczące rozbudowy sprzętu, bez przekształcania ToneLab w zwykły sklep.

Potencjalne inicjatywy operacyjne: - porównywanie urządzeń o podobnym
zastosowaniu; - wskazywanie, jakie możliwości wnosi dany efekt do
aktualnego zestawu; - identyfikowanie duplikujących się funkcji w
kolekcji; - rekomendowanie alternatyw w różnych przedziałach cenowych; -
listy obserwowanych urządzeń; - notatki i historia rozważanych
zakupów; - opcjonalne odnośniki do sklepów i ofert zewnętrznych.

Rekomendacje powinny wynikać z potrzeb i posiadanego sprzętu
użytkownika. Nie powinny promować zakupu urządzenia, jeżeli podobny
rezultat można osiągnąć obecnym zestawem.

### 17.8. Model biznesowy i rozwój platformy

**Cel strategiczny:** zbudować trwały produkt, którego podstawowe
funkcje pozostają dostępne, a bardziej kosztowne usługi mają uzasadniony
model finansowania.

Potencjalne inicjatywy operacyjne: - bezpłatny poziom obejmujący
podstawowy GearBook i pedalboardy; - płatne funkcje zaawansowane, np.
rozbudowane receptury lub asystent AI; - dodatkowa przestrzeń na pliki i
dokumentację; - funkcje dla zaawansowanych kolekcji i wielu
konfiguracji; - opcjonalne profile twórców presetów; - współpraca z
producentami w zakresie zweryfikowanych danych i dokumentacji; -
transparentne oznaczanie treści sponsorowanych lub partnerskich.

Model biznesowy powinien zostać dobrany dopiero po sprawdzeniu, które
funkcje użytkownicy rzeczywiście uznają za wartościowe. Nie należy
wprowadzać płatnych integracji ani kosztownych usług AI przed
potwierdzeniem popytu.

### Priorytetyzacja strategicznych kierunków

Wstępna kolejność, którą warto rozważyć po MVP:

1.  **Tone Intelligence** --- najmocniej wzmacnia główną obietnicę
    produktu.
2.  **Gear Ecosystem** --- zwiększa użyteczność i zakres danych.
3.  **Tone Community** --- może budować efekt sieciowy i rozwijać bazę
    receptur.
4.  **Tone Discovery** --- wzmacnia edukacyjną i odkrywczą część
    produktu.
5.  **Signal Chain Studio** --- pogłębia możliwości zaawansowanych
    użytkowników.
6.  **ToneLab Companion** --- rozszerza dostępność i integracje.
7.  **Gear Market Intelligence** --- wspiera decyzje zakupowe.
8.  **Model biznesowy** --- rozwijać w oparciu o dane o użytkowaniu i
    koszty utrzymania.

Kolejność nie jest sztywną roadmapą. Powinna zostać zweryfikowana na
podstawie opinii użytkowników, kosztów wdrożenia, potencjalnej przewagi
konkurencyjnej i wyników MVP.

### Klasyfikacja wymagań: repozytorium a środowisko zewnętrzne

#### Wymagania wykonane w repozytorium

- rejestracja, logowanie, wylogowanie i podpisana sesja cookie;
- przełącznik jasnego, ciemnego i systemowego motywu;
- samodzielnie hostowane fonty oraz pełne ikony PWA;
- desktopowy widok toru sygnałowego i warianty Storybook;
- neutralne miniatury sprzętu oraz alternatywa dla zdjęć zlicencjonowanych;
- Playwright/axe dla głównych tras w obu motywach;
- stabilne ID formularzy i kontrola `prefers-reduced-motion`;
- podstawowa kolejka IndexedDB i synchronizacja mutations przez Service Worker;
- dynamiczne dane dashboardu pobierane przez RTK Query.

#### Wymagania wymagające działania poza repozytorium

- uruchomienie Docker Desktop i wykonanie migracji oraz seeda na PostgreSQL;
- nadanie silnej wartości `SESSION_SECRET` w środowisku produkcyjnym;
- wybór i konfiguracja dostawcy hostingu API, weba i bazy;
- wybór dostawcy modelu AI, limity kosztowe i polityka prywatności;
- dostarczenie lub zakup licencjonowanych zdjęć, faviconów firmowych i finalnego logo;
- zakup lub konfiguracja integracji sklepowych i dostępu do ofert zewnętrznych;
- manualny test WCAG klawiaturą i czytnikiem ekranu na fizycznych urządzeniach;
- testy natywnych funkcji aparatu, galerii i uprawnień na obsługiwanych telefonach;
- decyzje biznesowe dotyczące płatnego planu, modelu finansowania i moderacji;
- konfiguracja gitleaks/Trivy i ewentualnych skanów obrazów w systemie CI;
- wdrożenie usługowej synchronizacji i polityki konflików na prawdziwym środowisku z wieloma urządzeniami.

### Aktualny wynik implementacji

- lint i typecheck przechodzą;
- testy API i webowe przechodzą;
- buildy Next.js, Express i Storybook przechodzą;
- Playwright/axe obejmuje 9 głównych tras w jasnym i ciemnym motywie;
- migracja i seed PostgreSQL nie zostały uruchomione, ponieważ Docker Desktop nie był uruchomiony;
- sesja stateless cookie została dodana w kodzie (bcrypt, limit prób logowania, wymagany unikalny `SESSION_SECRET` w produkcji); wylogowanie nie unieważnia skopiowanego tokenu przed wygaśnięciem — unieważnianie po stronie serwera jest kolejnym krokiem;
- kolejka IndexedDB i synchronizacja Service Worker zostały dodane (kolejność, TTL, limit prób); pozostają klucze idempotencji dla powtarzanych POST, obsługa konfliktów po stronie UI i testy Service Workera;
- podział `store/api.ts`, rozdzielenie dużych komponentów i integracyjne testy mutacji pozostają technicznym refaktorem w repo;
- testy manualne czytnika ekranu i klawiatury oraz testy na fizycznych urządzeniach pozostają poza zakresem automatycznym.

------------------------------------------------------------------------

## 18. Podsumowanie

ToneLab składa się z trzech powiązanych filarów:

-   **Know your gear** --- GearBook i globalna baza urządzeń.
-   **Build your setup** --- Pedalboard Builder i Power Manager.
-   **Create your tone** --- Tone Recipes i Preset Library.

GearBook jest fundamentem danych. Pedalboard Builder organizuje sprzęt.
Tone Recipes dostarcza główną wartość wyróżniającą.

Pierwsza wersja powinna być skoncentrowana na efektach gitarowych,
działać lokalnie podczas developmentu i wykorzystywać PostgreSQL bez
konieczności opłacania zewnętrznego hostingu.

**ToneLab --- Know your gear. Build your setup. Create your tone.**
