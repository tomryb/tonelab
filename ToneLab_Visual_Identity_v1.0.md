# ToneLab – Visual Identity & UI Design Direction

**Wersja:** 1.0  
**Typ dokumentu:** uzupełniający brief identyfikacji wizualnej i kierunku UI  
**Powiązany dokument:** `ToneLab_Project_v1.2.md`

---

## 1. Cel i założenia

Celem jest zdefiniowanie spójnej identyfikacji wizualnej ToneLab: logo, faviconu, kolorystyki, typografii oraz ogólnego kierunku interfejsu.

ToneLab powinien wyglądać jak profesjonalne narzędzie do zarządzania gitarowym sprzętem i tworzenia brzmień – połączenie cyfrowego warsztatu gitarzysty, studia muzycznego i nowoczesnego produktu SaaS.

### Kierunek marki

**Dark Music Tech**

Hasło robocze:

> Know your gear. Build your setup. Create your tone.

Charakter marki:
- techniczny, ale przystępny;
- nowoczesny i uporządkowany;
- kreatywny, lecz nie przesadnie „gamingowy”;
- profesjonalny, ale nie korporacyjnie chłodny;
- wyraźnie związany z muzyką i gitarowym sprzętem.

Należy unikać typowych, dosłownych motywów muzycznych, takich jak nuty, klucze wiolinowe czy realistyczne ilustracje gitar. Identyfikacja powinna być rozpoznawalna również jako ikona małej aplikacji.

---

## 2. Logo i symbol marki

### Główna koncepcja

Rekomendowany symbol łączy dwa motywy:
1. **Kostka gitarowa (guitar pick)** – odniesienie do gitarzystów i fizycznego sprzętu.
2. **Equalizer lub fala dźwiękowa** – odniesienie do kształtowania brzmienia, sygnału i technologii audio.

Symbol powinien być prosty, geometryczny i czytelny w małych rozmiarach.

### Warianty logo

- **Logo podstawowe:** symbol + napis `ToneLab`.
- **Logo kompaktowe:** sam symbol, do nagłówka mobilnego i ciasnych przestrzeni.
- **Wariant monochromatyczny:** jednokolorowy, do dokumentów, druku i zastosowań o ograniczonej palecie.
- **Wariant jasny i ciemny:** wersje zapewniające odpowiedni kontrast na obu tłach.

### Wskazówki projektowe

- Nie umieszczać drobnych detali, które znikną przy 16×16 px.
- Unikać cienkich linii i zbyt skomplikowanych przebiegów fali.
- Nie uzależniać rozpoznawalności logo wyłącznie od gradientu.
- Napis `ToneLab` powinien być czytelny; można zaakcentować człon `Tone` lub `Lab`, ale bez utraty prostoty.
- Przygotować finalny symbol jako wektor SVG.

### Favicon i ikony aplikacji

Favicon powinien wykorzystywać sam symbol – bez napisu ToneLab.

Docelowe warianty:
- favicon: 16×16 px, 32×32 px i 48×48 px;
- ikona PWA: 192×192 px i 512×512 px;
- opcjonalnie Apple Touch Icon: 180×180 px.

Wszystkie rozmiary powinny pochodzić z jednego, poprawnego źródła wektorowego lub projektu bazowego. Należy sprawdzić czytelność symbolu w rzeczywistym rozmiarze 16×16 px, a nie tylko w powiększeniu.

---

## 3. Kolorystyka

### Paleta podstawowa

Domyślnym motywem aplikacji jest ciemny motyw w odcieniach granatu. Kolory akcentowe nawiązują do cyfrowego audio i technologii muzycznej.

| Rola | Kolor | HEX | Zastosowanie |
|---|---|---|---|
| Primary | Indigo | `#6366F1` | Główne akcje, aktywne elementy, linki |
| Secondary | Cyan | `#06B6D4` | Drugorzędne akcenty, interakcje, sygnał audio |
| Accent | Purple | `#A855F7` | Kreatywne funkcje, Tone Recipes, wyróżnienia |
| Background | Deep Navy | `#0F172A` | Główne tło aplikacji |
| Surface | Slate | `#1E293B` | Karty, panele, sidebar, powierzchnie |
| Text Primary | Near White | `#F8FAFC` | Podstawowy tekst na ciemnym tle |
| Success | Green | `#10B981` | Potwierdzona zgodność, poprawne stany |
| Warning | Amber | `#F59E0B` | Ostrzeżenia i wymagane sprawdzenia |

Kolory te są punktem wyjścia dla systemu designu. Przed wdrożeniem należy sprawdzić kontrast wszystkich par tekst/tło i w razie potrzeby przygotować warianty jaśniejsze lub ciemniejsze.

### Zasady używania kolorów

- Ciemny motyw jest domyślny.
- Jasny motyw powinien być dostępny jako alternatywa.
- Gradient fiolet–niebieski–cyjan można stosować w logo i wybranych, ważnych elementach.
- Nie stosować gradientów na dużych powierzchniach bez uzasadnienia.
- Fiolet i cyjan mają podkreślać ważne elementy, a nie dominować w całym interfejsie.
- Kolor nie może być jedynym sposobem przekazywania statusu – statusy muszą mieć również tekst, ikonę lub inny czytelny sygnał.
- Kolory statusów należy dobierać z uwzględnieniem kontrastu w obu motywach.

### Akcenty modułów

Moduły mogą mieć własne kolory identyfikacyjne, ale powinny korzystać ze wspólnej palety i tych samych zasad projektowych.

| Moduł | Akcent | Uzasadnienie |
|---|---|---|
| GearBook | Blue | Informacje i katalog sprzętu |
| Pedalboard Builder | Cyan | Połączenia i przepływ sygnału |
| Power Manager | Green | Zasilanie i stan zgodności |
| Tone Recipes | Purple | Kreatywność i kształtowanie brzmienia |
| Preset Library | Orange/Amber | Zapisane ustawienia i biblioteka |

Akcent modułu nie powinien oznaczać całkowitej zmiany wyglądu strony. Może być używany np. w ikonach, znacznikach, aktywnych elementach i drobnych detalach.

---

## 4. Typografia

Rekomendowany zestaw:

| Zastosowanie | Krój | Charakter |
|---|---|---|
| Nagłówki i branding | Space Grotesk | Nowoczesny, techniczny, wyrazisty |
| Tekst interfejsu | Inter | Neutralny i bardzo czytelny |
| Parametry techniczne | JetBrains Mono | Czytelne wartości i dane liczbowe |

### Zasady

- Space Grotesk stosować głównie w nagłówkach i elementach identyfikacji.
- Inter wykorzystywać do opisów, formularzy, nawigacji, tabel i treści.
- JetBrains Mono stosować oszczędnie, np. dla wartości `9V`, `500 mA`, ustawień pokręteł i parametrów sygnału.
- Zachować czytelną hierarchię rozmiarów i wag.
- Nie używać krojów dekoracyjnych w podstawowych elementach interfejsu.

---

## 5. Kierunek interfejsu użytkownika

### Ogólny wygląd

Interfejs powinien przypominać nowoczesne oprogramowanie do pracy z dźwiękiem, ale pozostać prosty i wygodny w codziennym użyciu.

Rekomendowane cechy:
- granatowe tło zamiast czystej czerni;
- karty i panele o nieco jaśniejszej powierzchni;
- subtelne obramowania zamiast ciężkich cieni;
- proste ikony konturowe;
- umiarkowane zaokrąglenia;
- czytelna hierarchia informacji;
- krótkie, płynne animacje;
- oszczędne użycie gradientów.

### Nawigacja

- Desktop: lewy sidebar z ikonami i etykietami modułów.
- Tablet: sidebar możliwy do zwinięcia.
- Mobile: kompaktowa nawigacja dostosowana do małego ekranu, bez ścisku i przypadkowego przewijania poziomego.
- Aktywny moduł powinien być jednoznacznie oznaczony nie tylko kolorem.

### Komponenty

| Element | Kierunek |
|---|---|
| Karty | Ciemne powierzchnie, subtelne obramowanie |
| Główne przyciski | Indigo lub kontrolowany gradient |
| Przyciski drugorzędne | Stonowane, z wyraźnym stanem hover/focus |
| Formularze | Proste, czytelne, z widocznymi etykietami |
| Tabele | Czytelne odstępy, responsywne zachowanie |
| Ikony | Lucide React, spójny styl konturowy |
| Dialogi i modale | Wyraźna hierarchia, poprawna obsługa klawiaturą |
| Powiadomienia | Krótkie, konkretne, z tekstowym opisem statusu |

### Pedalboard Builder

Pedalboard Builder jest jednym z najbardziej charakterystycznych elementów ToneLab. Powinien mieć własny, dopracowany język wizualny, ale nadal pasować do całej aplikacji.

- Widok desktopowy może wykorzystywać przestrzeń roboczą przypominającą cyfrową deskę pedalboardu.
- Efekty powinny być łatwo rozpoznawalne i mieć czytelne nazwy.
- Połączenia sygnałowe muszą być wyraźne i nie mogą polegać wyłącznie na kolorze.
- Ustawienia efektów powinny być dostępne bez nadmiernego zagęszczania widoku.
- Na urządzeniach mobilnych należy zapewnić uproszczony widok listy i edycji, zamiast próbować zmieścić pełny edytor desktopowy.

---

## 6. Ikonografia i grafika

- Podstawowy zestaw ikon: Lucide React.
- Ikony powinny być proste, konturowe i używane konsekwentnie.
- Nie mieszać wielu bibliotek ikon o różnych stylach.
- Ilustracje i grafiki produktowe powinny być używane tam, gdzie pomagają rozpoznać sprzęt lub zrozumieć funkcję.
- Nie używać dekoracyjnych grafik, które zabierają miejsce lub utrudniają skanowanie informacji.

Dla urządzeń muzycznych warto docelowo stosować spójne miniatury lub zdjęcia modeli, ale ich źródła i prawa do wykorzystania muszą być zweryfikowane.

---

## 7. Animacje i mikrointerakcje

Animacje mają wspierać zrozumienie działania aplikacji, a nie być dekoracją.

Przykłady:
- subtelne przejścia stanów przycisków;
- animacja dodawania lub przesuwania efektu na pedalboardzie;
- delikatne podświetlenie aktywnego połączenia;
- czytelna informacja zwrotna po zapisaniu ustawień;
- płynne otwieranie paneli i dialogów.

Zasady:
- unikać długich i rozpraszających animacji;
- respektować ustawienie `prefers-reduced-motion`;
- nie uzależniać dostępu do funkcji od animacji;
- zachować płynność na słabszych urządzeniach.

---

## 8. Dostępność i responsywność

Identyfikacja wizualna i UI muszą od początku wspierać wymagania RWD oraz WCAG 2.2 AA opisane w głównym dokumencie projektu.

Szczególnie ważne:
- odpowiedni kontrast tekstu i elementów interaktywnych;
- widoczny focus i pełna obsługa klawiaturą;
- semantyczna struktura nagłówków i formularzy;
- czytelne etykiety, komunikaty błędów i statusy;
- nieprzekazywanie informacji wyłącznie kolorem;
- odpowiednie rozmiary obszarów dotykowych;
- poprawny reflow i powiększanie treści;
- alternatywy tekstowe dla istotnych grafik;
- obsługa `prefers-reduced-motion`;
- sprawdzanie obu motywów narzędziami automatycznymi i testami manualnymi.

React-Bootstrap nie zapewnia automatycznie zgodności z WCAG. Każdy komponent i jego konfigurację należy zweryfikować.

---

## 9. Implementacja w wybranym stacku

Kierunek wizualny powinien być realizowany przy użyciu technologii już wybranych dla ToneLab. Nie ma potrzeby zmiany biblioteki UI.

- **React-Bootstrap + Bootstrap 5:** standardowe elementy interfejsu, formularze, nawigacja, modale i układy.
- **Sass:** centralne tokeny kolorów, typografii, odstępów, promieni i breakpointów.
- **CSS Modules:** style specyficzne dla komponentów.
- **Lucide React:** spójny zestaw ikon.
- **Framer Motion:** wybrane mikrointerakcje i animacje.
- **Storybook:** dokumentowanie własnych komponentów, gdy ich liczba i złożoność będą tego wymagały.

### Design tokens

Warto zdefiniować centralne tokeny, zamiast wpisywać kolory i odstępy bezpośrednio w komponentach.

Przykładowe grupy tokenów:
- `color.background`
- `color.surface`
- `color.surface-elevated`
- `color.text-primary`
- `color.text-secondary`
- `color.primary`
- `color.secondary`
- `color.accent`
- `color.success`
- `color.warning`
- `color.danger`
- `radius.sm`, `radius.md`, `radius.lg`
- `spacing.1` … `spacing. n`
- `shadow.sm`, `shadow.md`
- `font.heading`, `font.body`, `font.mono`

Tokeny powinny obsługiwać zarówno dark mode, jak i light mode.

---

## 10. Zakres prac projektowych przed implementacją

Rekomendowana kolejność:

1. Zaprojektować 2–3 warianty symbolu logo opartego na kostce gitarowej i fali/equalizerze.
2. Wybrać jeden kierunek i dopracować proporcje.
3. Przygotować wersje logo: podstawową, kompaktową, jasną, ciemną i monochromatyczną.
4. Przygotować favicon i ikony PWA.
5. Zdefiniować tokeny kolorystyczne, typograficzne i przestrzenne.
6. Przygotować podstawowe widoki UI: dashboard, GearBook, Pedalboard Builder i Tone Recipes.
7. Zweryfikować czytelność na desktopie, tablecie i telefonie.
8. Przeprowadzić kontrolę kontrastu i dostępności dla obu motywów.
9. Dopiero potem przenieść wzorce do wspólnych komponentów.

---

## 11. Podsumowanie decyzji

Rekomendowany kierunek wizualny ToneLab:

- **Styl:** Dark Music Tech.
- **Motyw domyślny:** ciemny granat.
- **Motyw alternatywny:** jasny.
- **Symbol:** kostka gitarowa połączona z equalizerem lub falą dźwiękową.
- **Kolory marki:** indigo `#6366F1`, cyan `#06B6D4`, purple `#A855F7`.
- **Typografia:** Space Grotesk + Inter + opcjonalnie JetBrains Mono.
- **Ikony:** Lucide React.
- **UI:** React-Bootstrap i Bootstrap 5, dostosowane przez Sass i CSS Modules.
- **Zasady:** spójność, czytelność, oszczędne akcenty, RWD i WCAG 2.2 AA od początku.

Ten dokument stanowi kierunek projektowy, a nie ostateczny system designu. Konkretne wartości tokenów i komponenty należy walidować w rzeczywistości działających widoków aplikacji i Storybooku. Dokumentacja nie utrzymuje osobnych, zastępczych screenshotów aplikacji.

---

## 12. Stan implementacji i kolejne kroki wizualne

### Zaimplementowane

- [x] Ciemny motyw Dark Music Tech z granatowym tłem i akcentami indigo/cyan/purple.
- [x] SVG favicon na podstawie kostki gitarowej i equalizera.
- [x] Responsywny sidebar desktopowy i wysuwane menu mobilne.
- [x] Wspólne komponenty dashboardu, kart, formularzy, statusów i modalów.
- [x] Polski i angielski interfejs z lokalnymi namespace'ami tłumaczeń.
- [x] Storybook dla reprezentatywnych komponentów GearCard i PowerStatus.
- [x] WCAG addon a11y w Storybooku i kontrole fokusowania mobilnej nawigacji.
- [x] Preferencja `prefers-reduced-motion` oraz tekstowy opis statusów.
- [x] Jasny motyw z tokenami, przełącznikiem i zapisem preferencji przeglądarki.
- [x] Warstwy fontów dla nagłówków, tekstu i wartości technicznych.
- [x] Warianty ikon PWA 192x192 i 512x512 oraz wpisy w manifestcie.
- [x] Dodatkowa dokumentacja Storybook dla modala GearBook i stanów zasilania.
- [x] Samodzielne fonty Inter, Space Grotesk i JetBrains Mono.
- [x] Pełniejsze tokeny przestrzeni, typografii, cieni i ruchu.
- [x] Favicony 16x16, 32x32 i 48x48 oraz komplet wpisów PWA.
- [x] Własne neutralne ilustracje miniatur sprzętu, działające bez zewnętrznych zasobów.
- [x] Desktopowy widok toru sygnałowego Pedalboard Builder.
- [x] Storybook dla kart Preset i Community.
- [x] Framer Motion z obsługą `prefers-reduced-motion`.
- [x] Automatyczny audyt Playwright/axe dla 9 głównych tras w obu motywach.
- [x] Dynamiczne ostrzeżenie zasilania dashboardu oparte na danych API.

### Kolejne kroki implementacji wizualnej

1. Sprawdzić finalne proporcje logo i czytelność faviconów 16/32/48 px na rzeczywistym ekranie.
2. Zweryfikować licencje i zastąpić neutralne ilustracje sprzętu zweryfikowanymi zdjęciami lub licencjonowanymi ilustracjami, gdy będą dostępne.
3. Przeprowadzić manualny test klawiatury i czytnika ekranu na desktopie i telefonie.
4. Przeglądnąć ręcznie loading, empty, error, success i warning na rzeczywistych danych.
