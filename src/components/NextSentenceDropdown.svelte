<script>
  import { createEventDispatcher } from 'svelte';

  const dispatch = createEventDispatcher();

  let showOptions = false;
  let newSentence = "";

  const predefinedSentences = [
    "Zapaliłem papierosa i spojrzałem na jej ubłocone buty.",
    "Wiedziałem, że to kłamstwo, ale brzmiało wystarczająco dobrze.",
    "Miała głos jak popękane szkło."
  ];

  function addSentenceToStory(text) {
    if (text && text.trim() !== "") {
      dispatch('addSentence', text.trim());
      newSentence = "";
      showOptions = false;
    }
  }

  function handleKeydown(event) {
    if (event.key === "Enter") {
      event.preventDefault();
      addSentenceToStory(newSentence);
    }
  }
</script>

{#if !showOptions}
  <button class="inline-button" on:click={() => showOptions = true}>Add the next sentence...</button>
{:else}
  <div class="options-wrapper">
    <div class="options-dropdown">
      {#each predefinedSentences as sentence}
        <button class="option-btn" on:click={() => addSentenceToStory(sentence)}>{sentence}</button>
      {/each}
      <input
        type="text"
        bind:value={newSentence}
        on:keydown={handleKeydown}
        placeholder="Wpisz swoje zdanie..."
        class="inline-input custom-input"
      />
    </div>
  </div>
{/if}

<style>
  .inline-button {
    display: inline-block;
    padding: 0.2rem 0.5rem;
    font-size: 1.1rem;
    border: 1px dashed #ccc;
    background-color: transparent;
    font-family: 'Special Elite', 'Courier New', Courier, monospace;
    margin-left: 0.5rem;
    color: #8b4513;
    cursor: pointer;
    border-radius: 4px;
    vertical-align: baseline;
  }

  .inline-button:hover {
    border-color: #8b4513;
  }

  .options-wrapper {
    display: inline-block;
    position: relative;
    width: 0;
    height: 0;
    vertical-align: baseline;
  }

  .options-dropdown {
    position: absolute;
    left: 0;
    top: 1rem;
    width: 80%;
    min-width: 250px;
    margin-left: 0.5rem;
    padding: 0.5rem;
    border: 1px solid #ccc;
    border-radius: 6px;
    background-color: #fcf8ee;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
    z-index: 100;
  }

  .option-btn {
    display: block;
    width: 100%;
    text-align: left;
    padding: 0.4rem;
    margin-bottom: 0.3rem;
    font-size: 1rem;
    font-family: 'Special Elite', 'Courier New', Courier, monospace;
    border: none;
    background: transparent;
    color: #444;
    cursor: pointer;
    border-bottom: 1px dashed transparent;
  }

  .option-btn:hover {
    color: #8b4513;
    border-color: #8b4513;
  }

  .inline-input {
    display: inline-block;
    width: auto;
    min-width: 200px;
    padding: 0.4rem 0.6rem;
    font-size: 1.1rem;
    border: none;
    border-bottom: 1px dashed #ccc;
    background-color: transparent;
    font-family: 'Special Elite', 'Courier New', Courier, monospace;
    margin-left: 0.5rem;
    color: #8b4513;
  }

  .inline-input:focus {
    outline: none;
    border-bottom: 1px dashed #8b4513;
  }

  .custom-input {
    display: block;
    width: calc(100% - 1.2rem);
    margin-top: 0.5rem;
    margin-left: 0;
  }
</style>

