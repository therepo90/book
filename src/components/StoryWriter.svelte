<script lang="ts">
  import { setContext, tick } from 'svelte';
  import { apiServiceKey, DefaultApiService } from '../api';
  import NextSentenceDropdown from './NextSentenceDropdown.svelte';

  // Wstrzykiwanie zależności (Dependency Injection z wykorzystaniem setContext)
  setContext(apiServiceKey, new DefaultApiService());

  /*
  *
Opowiedziała mi historię, w którą bym nie uwierzył, gdyby nie ta krew na płaszczu.
Mówiła o zaginionych przesyłkach, facetach w garniturach, którzy nie zdejmują okularów przeciwsłonecznych nawet po zmroku.
I o teczce, którą ktoś ukrył na dworcu głównym w schowku numer 404. Typowa tania sensacja, jak z filmów na zdartych kasetach VHS.
Problem polegał na tym, że ja nie byłem bohaterem filmowym. Byłem zaledwie facetem z trzydziestoma siedmioma dolarami w kieszeni.

— Mam zapłacić czynsz do środy — westchnąłem, podając jej wilgotny ręcznik. — Jeśli w to wejdę, ryzykuję znacznie więcej niż eksmisję i połamane żebra.
Sięgnęła do kieszeni swojego czerwonego płaszcza, krzywiąc się przy tym z bólu, i wyjęła gruby plik stukilowych banknotów, ciasno spiętych gumką.
Rzuciła je na mój porysowany, drewniany stół. Dźwięk uderzenia o blat był ciężki i obiecujący.
— Tu jest zaliczka — powiedziała cicho, zaciskając prowizoryczny opatrunek. — Resztę dostaniesz, kiedy znajdziemy tę pieprzoną teczkę, zanim oni ją dorwą.

Spojrzałem na pieniądze. Potem na moją pustą lodówkę. Wtedy jeszcze raz na nią.
Jej oczy miały ten zdesperowany błysk, który kazał przypuszczać, że nie zawaha się pociągnąć mnie za sobą na samo dno.
Wziąłem do ręki wilgotną gumkę od pliku i westchnąłem ciężko.
Deszcz zaczął bębnić o brudne szyby mojego mieszkania.
Włożyłem płaszcz i wziąłem rewolwer, którego nie używałem od zeszłej zimy. Ważył w dłoni więcej niż pamiętałem.
Zeszliśmy po stromych, skrzypiących schodach na parking. Moje stare auto odpaliło dopiero za trzecim razem, dławiąc się i kaszląc dymem jak gruźlik.

— Jak tu trafiłaś? — zapytałem, wrzucając jedynkę. — Nie figuruję w książkach telefonicznych w dziale "ratowanie zdesperowanych panienek".
Spojrzała przez zaparowaną szybę na neon miejscowego motelu, który od miesięcy mrugał tylko połową liter.
— Ktoś wspominał, że jesteś tani, dyskretny i nie zadajesz zbędnych pytań, dopóki czek się zgadza.
Zaśmiałem się krótko pod nosem. Była w tym odrobina brutalnej prawdy. Może i zaniżyłem zbytnio stawkę.
Jechaliśmy pustymi ulicami, na których panował jedynie zmierzch i odbite w kałużach światła latarni.
Skręciłem w aleję prowadzącą wprost pod wiadukt kolejowy.

Tam, za zardzewiałym płotem, stały stare szafki dworcowe. Część z nich była zmasakrowana łomami od czasów wielkiego strajku pocztowców w latach siedemdziesiątych.
Wskazała ręką stary panel ze skrytkami. W rogu majaczył zniszczony, porysowany numer 404.
Wysiadłem z samochodu i poczułem zapach przemokniętego popiołu, rdzy i strachu.
Zrobiłem trzy kroki w stronę schowków. I wtedy usłyszałem ten charakterystyczny, lodowaty w dotyku dźwięk.
Trzask odciąganego kurka rewolweru zza moich pleców.
— Połóż ręce na głowie — powiedział szorstki głos — i obróć się bardzo, ale to bardzo powoli.
Zawsze wiedziałem, że wpakuję się przez nią w niezłe bagno.*/
  // Zmienne oparte o Svelte 5 Runes ($state)
  let story = $state(`
  Miałem trzydzieści siedem dolarów, pustą lodówkę i kobietę, która od dwóch dni nie odbierała telefonu.

O ósmej rano ktoś zapukał do drzwi.

Nie spodziewałem się nikogo. Ludzie zwykle pukają, kiedy czegoś chcą. Pieniędzy, podpisu albo kłopotów.
Tego dnia miałem tylko trzydzieści siedem dolarów, więc zostały mi kłopoty.

Otworzyłem. Na korytarzu stała dziewczyna w czerwonym płaszczu. Miała rozmazany tusz pod oczami i krew na lewej dłoni.
— Jesteś Michał? — zapytała.

Pokiwałem głową, choć miałem ochotę zamknąć jej drzwi przed nosem. Znałem ten typ.
Kłopoty wypisane na twarzy, a na imię miała prawdopodobnie "Dlaczego ja?".
— Musisz mi pomóc — powiedziała, opierając się o framugę. — Zabili go.

Nie zapytałem kogo. Zamiast tego spojrzałem na jej dłoń. Krew była świeża, wciąż błyszczała w świetle słabej żarówki.
Wciągnąłem ją do środka i zatrzasnąłem drzwi, upewniając się, że nikt z sąsiadów nie patrzył.
Zasłony były zaciągnięte od tygodnia, w mieszkaniu pachniało starym kurzem i tanim bourbonem.
— Czego ode mnie chcesz? — zapytałem, idąc powoli do kuchni, żeby znaleźć jakąś szmatę do opatrzenia jej dłoni.
Nie miałem apteczki.
  `);

  function handleAddSentence(text: string) {
    if (text) {
      story += " " + text;
    }
  }

  let pageOffset = $state(0);
  let isFlipped = $state(true);
  let pageTransition = $state(true);
  let turning = $state(false);

  async function turnNext() {
    if (turning) return;
    if (isFlipped) {
      turning = true;
      pageTransition = false;
      isFlipped = false;
      pageOffset += 2;
      await tick();
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          pageTransition = true;
          isFlipped = true;
          setTimeout(() => { turning = false; }, 1200);
        });
      });
    } else {
      turning = true;
      isFlipped = true;
      setTimeout(() => { turning = false; }, 1200);
    }
  }

  async function turnBack() {
    if (turning) return;
    if (!isFlipped && pageOffset > 0) {
      turning = true;
      pageTransition = false;
      isFlipped = true;
      pageOffset -= 2;
      await tick();
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          pageTransition = true;
          isFlipped = false;
          setTimeout(() => { turning = false; }, 1200);
        });
      });
    } else if (isFlipped) {
      turning = true;
      isFlipped = false;
      setTimeout(() => { turning = false; }, 1200);
    }
  }
</script>

<div class="book-container">
  <div class="book-cover"></div>
  <div class="book-page left-page">
    <div class="page-decorations">
      <span class="page-header">Bukowski post mortem</span>
      <span class="page-number">{pageOffset + 1}</span>
    </div>
    <div class="text-content" style="transform: translateX(-{pageOffset * 400}px); width: 16000px;">
      <p class="story-text">{story}</p>
      <NextSentenceDropdown addSentence={handleAddSentence} />
    </div>
    {#if !isFlipped && pageOffset > 0}
      <div class="page-curl left-curl" title="Poprzednia strona" onclick={turnBack} style="z-index:30;"></div>
    {/if}
  </div>

  <div class="right-pages-container" style="position:relative; width:400px; height:600px; transform-style: preserve-3d; z-index: 5; pointer-events: none;">
    <!-- Page 4 acting as the static background right page -->
    <div class="book-page right-page-static" style="position:absolute; top:0; left:0; width:100%; height:100%; z-index:1; transform: translateZ(0); pointer-events: auto;">
      <div class="page-front" style="border-left:none;">
        <div class="page-decorations">
          <span class="page-header">Rozdział I</span>
          <span class="page-number">{pageOffset + 4}</span>
        </div>
        <div class="text-content" style="transform: translateX(-{(pageOffset + 3) * 400}px); width: 16000px;">
          <p class="story-text">{story}</p>
          <NextSentenceDropdown addSentence={handleAddSentence} />
        </div>
        {#if isFlipped}
          <div class="page-curl" title="Następna strona" onclick={turnNext}></div>
        {/if}
      </div>
    </div>

    <!-- Right page acting as the one that flips (Pages 2 and 3) -->
    <div class="book-page right-page" class:flipped={isFlipped} class:no-transition={!pageTransition} style="position:absolute; top:0; left:0; width:100%; height:100%; z-index:5; pointer-events: auto;">
      <div class="page-front">
        <div class="watermark"></div>
        <div class="page-decorations">
          <span class="page-header">Rozdział I</span>
          <span class="page-number">{pageOffset + 2}</span>
        </div>
        <div class="text-content" style="transform: translateX(-{(pageOffset + 1) * 400}px); width: 16000px;">
          <p class="story-text">{story}</p>
          <NextSentenceDropdown addSentence={handleAddSentence} />
        </div>
        {#if !isFlipped}
          <div class="page-curl" title="Następna strona" onclick={turnNext}></div>
        {/if}
      </div>
      <div class="page-back">
        <!-- The visible back of the page when turned -->
        <div class="page-decorations">
          <span class="page-header">Rozdział I</span>
          <span class="page-number">{pageOffset + 3}</span>
        </div>
        <div class="text-content" style="transform: translateX(-{(pageOffset + 2) * 400}px); width: 16000px;">
          <p class="story-text">{story}</p>
          <NextSentenceDropdown addSentence={handleAddSentence} />
        </div>
        {#if isFlipped}
          <div class="page-curl left-curl" title="Poprzednia strona" onclick={turnBack}></div>
        {/if}
      </div>
    </div>
  </div>
</div>

<style>
  .book-container {
    display: flex;
    justify-content: center;
    margin-top: 1rem;
    perspective: 2000px; /* For 3D effect */
    position: relative;
    transform-style: preserve-3d;
  }

  .book-cover {
    position: absolute;
    width: 820px;
    height: 630px;
    left: calc(50% - 410px);
    top: -15px;
    background-color: #3e1b04; /* Classy dark leather */
    border-radius: 12px;
    box-shadow: inset 2px 2px 5px rgba(255, 255, 255, 0.1), 0 15px 40px rgba(0, 0, 0, 0.5);
    transform: translateZ(-20px);
    z-index: 0;
  }

  .book-page {
    width: 400px;
    height: 600px;
    background-color: transparent; /* Changed to transparent for 3D flip */
    box-sizing: border-box;
    position: relative;
    color: #333;
    z-index: 1;
    transform-style: preserve-3d;
    pointer-events: auto;
  }

  .left-page {
    background-color: #fcf8ee;
    border: 1px solid #d4ccb6;
    box-shadow: 0 0 15px rgba(0, 0, 0, 0.1);
    overflow: hidden;
    border-right: none;
    border-top-left-radius: 6px;
    border-bottom-left-radius: 6px;
    transform-origin: right;
    transform: translateZ(-1px); /* Slight offset backwards to prevent z-fighting when page turns */
    z-index: 1;
  }

  .left-page::before {
    content: "";
    position: absolute;
    top: 18px; bottom: 18px;
    left: 18px; right: 18px;
    border: 3px double #d4ccb6; /* Stylish frame */
    pointer-events: none;
    z-index: 10;
    border-right: none;
    border-radius: 4px 0 0 4px;
  }

  .left-page::after {
    content: "";
    position: absolute;
    top: 0; bottom: 0;
    width: 35px;
    pointer-events: none !important;
    z-index: 10;
    right: 0;
    background: linear-gradient(to left, rgba(0,0,0,0.08), transparent);
  }

  .right-page {
    transform-origin: left;
    transform: rotateY(0deg); /* No angle to prevent z-fighting */
    transition: transform 1.2s cubic-bezier(0.645, 0.045, 0.355, 1);
    z-index: 5; /* higher z-index to flip over left page */
  }

  .right-page.no-transition {
    transition: none !important;
  }

  .right-page.flipped {
    transform: rotateY(-180deg);
    z-index: 10;
    pointer-events: none !important;
  }

  .right-page.flipped .page-back {
    pointer-events: auto !important;
  }

  .right-page:not(.flipped) .page-front {
    pointer-events: auto !important;
  }

  .right-page:not(.flipped) .page-back {
    pointer-events: none !important;
  }

  .page-front,
  .page-back {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: #fcf8ee;
    border: 1px solid #d4ccb6;
    box-shadow: 0 0 15px rgba(0, 0, 0, 0.1);
    backface-visibility: hidden;
    overflow: hidden;
  }

  .page-front {
    border-left: none;
    border-top-right-radius: 6px;
    border-bottom-right-radius: 6px;
    z-index: 2;
    transform: rotateY(0deg);
  }

  .page-back {
    transform: rotateY(180deg);
    border-right: none;
    border-top-left-radius: 6px;
    border-bottom-left-radius: 6px;
    z-index: 1;
  }

  .page-front::before {
    content: "";
    position: absolute;
    top: 18px; bottom: 18px;
    left: 18px; right: 18px;
    border: 3px double #d4ccb6;
    pointer-events: none;
    z-index: 10;
    border-left: none;
    border-radius: 0 4px 4px 0;
  }

  .page-back::before {
    content: "";
    position: absolute;
    top: 18px; bottom: 18px;
    left: 18px; right: 18px;
    border: 3px double #d4ccb6;
    pointer-events: none;
    z-index: 10;
    border-right: none;
    border-radius: 4px 0 0 4px;
  }

  .page-front::after {
    content: "";
    position: absolute;
    top: 0; bottom: 0;
    width: 35px;
    pointer-events: none;
    z-index: 10;
    left: 0;
    background: linear-gradient(to right, rgba(0,0,0,0.08), transparent);
  }

  .page-back::after {
    content: "";
    position: absolute;
    top: 0; bottom: 0;
    width: 35px;
    pointer-events: none;
    z-index: 10;
    right: 0;
    background: linear-gradient(to left, rgba(0,0,0,0.08), transparent);
  }

  .page-decorations {
    position: absolute;
    top: 0; left: 0; right: 0; bottom: 0;
    pointer-events: none;
    z-index: 12;
  }

  .page-header {
    position: absolute;
    top: 32px;
    width: 100%;
    text-align: center;
    font-family: 'Special Elite', 'Courier New', Courier, monospace;
    color: #8a7a65;
    font-size: 0.8rem;
    letter-spacing: 2px;
    text-transform: uppercase;
  }

  .page-number {
    position: absolute;
    bottom: 30px;
    width: 100%;
    text-align: center;
    font-family: 'Special Elite', 'Courier New', Courier, monospace;
    color: #8a7a65;
    font-size: 0.9rem;
  }

  .watermark {
    position: absolute;
    bottom: 40px;
    right: 20px;
    width: 250px;
    height: 350px;
    background-image: url('https://bukowskiforum.com/attachments/aa4e292f5784c4509187570e3fcad8a9-jpg.15079/');
    background-size: contain;
    background-position: bottom right;
    background-repeat: no-repeat;
    opacity: 0.12; /* Low opacity so it's subtle */
    pointer-events: none; /* Allows clicking through it */
    z-index: 5;
    mix-blend-mode: multiply; /* Blends nicely with the warm background */
  }

  .text-content {
    width: 16000px;
    height: 100%;
    padding: 6rem 56px 5rem 56px;
    box-sizing: border-box;
    column-width: 288px;
    column-gap: 112px;
    column-fill: auto;
    font-family: 'Special Elite', 'Courier margin-top', Courier, monospace;
    line-height: 1.7;
    text-align: justify;
    position: relative;
    z-index: 20;
    pointer-events: auto;
  }


  /* Remove old pseudo-elements and specific page classes that are now handled in page-front/back and left-page directly */

  .story-text {
    font-size: 1.1rem;
    white-space: pre-wrap;
    display: inline;
  }

  .page-curl {
    position: absolute;
    bottom: 0;
    right: 0;
    width: 65px;
    height: 65px;
    z-index: 30;
    background: linear-gradient(135deg, transparent 50%, #dcd1ba 50%);
    cursor: pointer;
    transition: all 0.3s ease;
    pointer-events: auto !important;
  }

  .page-curl.left-curl {
    right: auto;
    left: 0;
    background: linear-gradient(-135deg, transparent 50%, #dcd1ba 50%);
  }

  .page-curl:hover {
    width: 85px;
    height: 85px;
  }

  .page-curl::after {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(135deg, #fff7e6 0%, #e3d5b8 100%);
    clip-path: polygon(0 0, 100% 0, 0 100%);
    filter: drop-shadow(3px 3px 4px rgba(0, 0, 0, 0.4));
  }

  .page-curl.left-curl::after {
    background: linear-gradient(-135deg, #fff7e6 0%, #e3d5b8 100%);
    clip-path: polygon(0 0, 100% 0, 100% 100%);
    filter: drop-shadow(-3px 3px 4px rgba(0, 0, 0, 0.4));
  }

  /* Buttons styling was here, removed to allow new interaction mechanics */
</style>
