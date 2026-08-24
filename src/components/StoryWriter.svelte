<script>
  let story = `
  Miałem trzydzieści siedem dolarów, pustą lodówkę i kobietę, która od dwóch dni nie odbierała telefonu.

O ósmej rano ktoś zapukał do drzwi.

Nie spodziewałem się nikogo. Ludzie zwykle pukają, kiedy czegoś chcą. Pieniędzy, podpisu albo kłopotów. Tego dnia miałem tylko trzydzieści siedem dolarów, więc zostały mi kłopoty.

Otworzyłem.

Na korytarzu stała dziewczyna w czerwonym płaszczu. Miała rozmazany tusz pod oczami i krew na lewej dłoni.

— Jesteś Michał? — zapytała.

  `;
  let newSentence = "";

  function addSentence() {
    if (newSentence.trim() !== "") {
      story += " " + newSentence.trim();
      newSentence = ""; // Clear the input field
    }
  }

  function handleKeydown(event) {
    if (event.key === "Enter") {
      event.preventDefault();
      addSentence();
    }
  }
</script>

<div class="book-container">
  <div class="book-cover"></div>
  <div class="book-page left-page">
    <div class="text-content">
      <p class="story-text">{story}</p>
      <input
        type="text"
        bind:value={newSentence}
        on:keydown={handleKeydown}
        placeholder="Add the next sentence..."
        class="inline-input"
      />
    </div>
  </div>
  <div class="book-page right-page">
    <div class="text-content translated">
      <p class="story-text">{story}</p>
      <input
        type="text"
        bind:value={newSentence}
        on:keydown={handleKeydown}
        placeholder="Add the next sentence..."
        class="inline-input"
      />
    </div>
  </div>
  <div class="book-spine"></div>
</div>

<style>
  .book-container {
    display: flex;
    justify-content: center;
    margin-top: 2rem;
    perspective: 2000px; /* For 3D effect */
    position: relative;
    transform-style: preserve-3d;
  }

  .book-cover {
    position: absolute;
    width: 400px;
    height: 600px;
    background-color: #5a2d0c; /* Darker brown for cover */
    border-radius: 8px;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
    transform: translateZ(-20px) rotateY(5deg); /* Behind the left page */
    z-index: 0;
  }

  .book-page {
    width: 400px;
    height: 600px;
    background-color: #fdfaf6;
    border: 1px solid #d4ccb6;
    box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
    box-sizing: border-box;
    position: relative;
    color: #333;
    z-index: 1;
    overflow: hidden;
  }

  .text-content {
    width: 800px;
    height: 100%;
    padding: 2rem;
    box-sizing: border-box;
    column-count: 2;
    column-gap: 4rem;
    font-family: 'Georgia', serif;
    line-height: 1.6;
  }

  .text-content.translated {
    transform: translateX(-400px);
  }

  .left-page {
    border-right: none;
    border-top-left-radius: 8px;
    border-bottom-left-radius: 8px;
    transform-origin: right;
    transform: rotateY(5deg);
  }

  .right-page {
    border-left: none;
    border-top-right-radius: 8px;
    border-bottom-right-radius: 8px;
    transform-origin: left;
    transform: rotateY(-5deg);
  }

  .book-spine {
    position: absolute;
    width: 40px;
    height: 600px;
    background-color: #4a250a; /* Even darker brown for spine */
    border-radius: 0 8px 8px 0;
    transform: translateX(-20px) rotateY(90deg) translateZ(-20px); /* Positioned as a spine */
    transform-origin: center left;
    box-shadow: -5px 0 10px rgba(0, 0, 0, 0.2);
    z-index: 0;
  }

  .story-text {
    font-size: 1.1rem;
    white-space: pre-wrap;
    display: inline;
  }

  .inline-input {
    display: inline-block;
    width: auto; /* Adjust width as needed */
    min-width: 200px;
    padding: 0.4rem 0.6rem;
    font-size: 1.1rem;
    border: none;
    border-bottom: 1px dashed #ccc; /* Underline effect */
    background-color: transparent;
    font-family: 'Georgia', serif;
    margin-left: 0.5rem; /* Space after the last word */
  }

  .inline-input:focus {
    outline: none;
    border-bottom: 1px dashed #8b4513;
  }

  /* Remove button styles */
  .book-page button {
    display: none;
  }
</style>
