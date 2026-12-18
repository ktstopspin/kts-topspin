// KTS TOPSPIN Kowale Pańskie — publiczne informacje klubowe.
// Bez danych osobowych zawodników. Nowe zdjęcia dodajemy po uzyskaniu zgody.
const dane = {
  oKlubie: {
    lead: "KTS TOPSPIN Kowale Pańskie to miejsce, w którym spotykają się ludzie z pasją do tenisa stołowego!",
    opis: "Klub stworzyła grupa zaangażowanych osób, które połączyła miłość do sportu i chęć zrobienia czegoś dobrego razem. Wszystko zaczęło się w 2025 roku od wspólnych treningów dzieci, a w 2026 roku nasza pasja przerodziła się w działalność klubu. Zapraszamy dzieci, młodzież i dorosłych — wszystkich mieszkańców Gminy Kawęczyn i okolic. Stawiamy na dobrą atmosferę, systematyczny rozwój, zdrową rywalizację i radość z gry. Chcemy współpracować z innymi organizacjami, rozwijać bazę treningową, poszerzać możliwości naszych zawodników i coraz liczniej uczestniczyć w turniejach oraz wydarzeniach sportowych. Najważniejsze? Wspólnie grać, uczyć się i kibicować sobie nawzajem!"
  },

  treningi: [
    { grupa: "Juniorzy", termin: "Wtorek, środa, czwartek · 18:00–20:00", miejsce: "Kowale Pańskie", opis: "Zajęcia dla dzieci i młodzieży. Każda grupa uczestniczy w treningach zgodnie ze swoim harmonogramem." },
    { grupa: "Seniorzy (18+)", termin: "Wtorek i czwartek · 20:00–21:30", miejsce: "Kowale Pańskie", opis: "Gra, aktywność i sportowe emocje dla dorosłych — niezależnie od poziomu zaawansowania." }
  ],
  harmonogram: [
    { dzien: "Wtorek", sesje: [
      { godziny: "18:00–20:00", grupa: "Juniorzy", szczegoly: "Grupy A + C" },
      { godziny: "20:00–21:30", grupa: "Seniorzy", szczegoly: "18+" }
    ] },
    { dzien: "Środa", sesje: [
      { godziny: "18:00–20:00", grupa: "Juniorzy", szczegoly: "Grupy A + B" }
    ] },
    { dzien: "Czwartek", sesje: [
      { godziny: "18:00–20:00", grupa: "Juniorzy", szczegoly: "Grupy B + C" },
      { godziny: "20:00–21:30", grupa: "Seniorzy", szczegoly: "18+" }
    ] }
  ],
  uwagaTreningi: "Podział na grupy A, B i C ustala klub. W święta i podczas wydarzeń specjalnych harmonogram może się zmieniać.",

  aktualnosci: [
    { data: "8 GRUDNIA 2026", ikona: "🏓", tytul: "Mikołajkowy turniej za nami!", opis: "Było mnóstwo sportowych emocji, dobrej zabawy i wspólnego kibicowania. Dziękujemy wszystkim uczestnikom oraz osobom, które pomogły w przygotowaniach!" },
    { data: "LISTOPAD 2026", ikona: "🏆", tytul: "Młodzi zawodnicy z sukcesami", opis: "Nasza tenisowa społeczność ma za sobą udane starty w zawodach szkolnych i lokalnych. Na koncie są miejsca na podium i kolejne cenne doświadczenia." },
    { data: "LISTOPAD 2026", ikona: "🤝", tytul: "Witamy w KTS TOPSPIN!", opis: "Zaczynaliśmy od wspólnej pasji, a dziś rozwijamy klub tenisa stołowego dla dzieci, młodzieży i dorosłych. Dołącz do nas przy stole!" }
  ],

  osiagniecia: [
    { ikona: "🏆", tytul: "Miejsca na podium", opis: "Zawodnicy związani z naszym klubem zdobywali 1., 2. i 3. miejsca w zawodach tenisa stołowego." },
    { ikona: "🥇", tytul: "Występy drużynowe", opis: "Mamy za sobą udane starty w rozgrywkach szkolnych i lokalnych, w tym drużynowe zwycięstwa i awans do kolejnych etapów." },
    { ikona: "🚀", tytul: "Gramy dalej!", opis: "Każdy turniej to nowe doświadczenia, dobra rywalizacja i motywacja do dalszych treningów." }
  ],

  plany: [
    "Rozwijanie grup juniorskich A, B i C oraz sekcji seniorów.",
    "Udział w kolejnych zawodach, turniejach i rozgrywkach.",
    "Współpraca z organizacjami, szkołami i lokalną społecznością.",
    "Poszerzanie możliwości treningowych i wyposażenia klubu.",
    "Tworzenie miejsca do aktywnego spędzania czasu dla mieszkańców Gminy Kawęczyn."
  ],

  zasady: [
    "Przychodzimy punktualnie.",
    "Przebieramy się w strój sportowy.",
    "Nie rozpoczynamy gry. Czekamy na przydział stołu.",
    "Rozgrzewka.",
    "Wykonujemy instrukcje trenera.",
    "Nie zmieniamy stołów, nie przechodzimy.",
    "Szanujemy innych zawodników.",
    "Dbamy o sprzęt.",
    "Po treningu zbieramy piłeczki i odkładamy sprzęt.",
    "Kończymy trening zgodnie z harmonogramem."
  ],
  ostrzezenie: "Osoby, które nie są zapisane na zajęcia, nie uczestniczą w treningu bez zezwolenia trenera.",

  // Zdjęcia zawodników opublikujemy dopiero po uzyskaniu zgód.
  galeria: [],

  dokumenty: [{
    tytul: "Regulaminy, RODO, SOM i formularze klubowe",
    url: "https://drive.google.com/drive/folders/1zyCAzVaElJ6kuvPh1gTiHhAVRYGdrrlt"
  }],

  kontakt: {
    opis: "Masz pytania o zajęcia albo chcesz dołączyć do naszej tenisowej społeczności? Napisz do klubu lub zadzwoń do jednej z osób odpowiedzialnych za jego działalność.",
    email: "kts.topspin@gmail.com",
    telefon: ""
  },
  osobyKontaktowe: [
    { imieNazwisko: "Marek Majdecki", funkcja: "Prezes zarządu", telefon: "691 379 602" },
    { imieNazwisko: "Damian Frątczak", funkcja: "Skarbnik", telefon: "723 879 005" },
    { imieNazwisko: "Sebastian Olek", funkcja: "Koordynator ds. sportu", telefon: "692 906 618" }
  ],
  stopka: "KTS TOPSPIN · Kowale Pańskie · 2026"
};
