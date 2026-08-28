<script lang="ts">
  import { getContext } from 'svelte';
  import { apiServiceKey, type ApiService } from '../api.ts';

  let { addSentence } = $props<{ addSentence: (text: string) => void }>();

  let showOptions = $state(false);
  let newSentence = $state("");
  let markerNode = $state<HTMLElement | null>(null);

  let predefinedSentences = $state<string[]>([]);
  let isLoading = $state(false);

  const apiService = getContext<ApiService>(apiServiceKey);

  async function openOptions() {
    console.log("Button clicked! opening options...");
    showOptions = true;
    if (predefinedSentences.length === 0) {
      isLoading = true;
      try {
        predefinedSentences = await apiService.getNextSentences();
      } catch (e) {
        console.error("Błąd podczas pobierania zdań:", e);
      } finally {
        isLoading = false;
      }
    }
  }

  function addSentenceToStory(text: string) {
    if (text && text.trim() !== "") {
      addSentence(text.trim());
      newSentence = "";
      showOptions = false;
    }
  }

  function handleKeydown(event: KeyboardEvent) {
    if (event.key === "Enter") {
      event.preventDefault();
      addSentenceToStory(newSentence);
    }
  }

  function portal(node: HTMLElement) {
    document.body.appendChild(node);
    node.style.position = 'absolute';
    node.style.zIndex = '99999';

    function updatePosition() {
      if (!markerNode) return;
      const rect = markerNode.getBoundingClientRect();
      const scrollY = window.scrollY || document.documentElement.scrollTop;
      const scrollX = window.scrollX || document.documentElement.scrollLeft;

      node.style.top = `${rect.top + scrollY - node.offsetHeight - 5}px`;
      node.style.left = `${rect.left + scrollX + 8}px`; // +8px dodaje margines od ostatniego słowa
    }

    requestAnimationFrame(updatePosition);
    setTimeout(updatePosition, 10);

    window.addEventListener('resize', updatePosition);
    window.addEventListener('scroll', updatePosition, true);

    return {
      update: updatePosition,
      destroy() {
        window.removeEventListener('resize', updatePosition);
        window.removeEventListener('scroll', updatePosition, true);
        if (node.parentNode) {
          node.parentNode.removeChild(node);
        }
      }
    };
  }
</script>

{#if !showOptions}
  <button class="inline-button" onclick={openOptions}>Add the next sentence...</button>
{:else}
  <div class="options-wrapper" style="display:inline-block; width:0; height:0; position:relative;" bind:this={markerNode}>
    <div class="options-dropdown" use:portal>
      {#if isLoading}
        <div class="loading-state">Pobieranie opcji...</div>
      {:else}
        {#each predefinedSentences as sentence}
          <button class="option-btn" onclick={() => addSentenceToStory(sentence)}>{sentence}</button>
        {/each}
      {/if}
      <input
        type="text"
        bind:value={newSentence}
        onkeydown={handleKeydown}
        placeholder="Wpisz swoje zdanie..."
        class="inline-input custom-input"
        disabled={isLoading}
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
    position: relative;
    z-index: 50;
    pointer-events: auto;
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
    width: max-content; /* Lepsze skalowanie szerokości tekstu */
    max-width: 380px;
    min-width: 320px;
    padding: 0.8rem;
    border: 1px solid #ccc;
    border-radius: 6px;
    background-color: #fcf8ee;
    box-shadow: 0 -4px 15px rgba(0, 0, 0, 0.2);
    z-index: 10000;
    font-family: 'Special Elite', 'Courier New', Courier, monospace;
  }

  .option-btn {
    display: block;
    width: 100%;
    text-align: left;
    padding: 0.4rem;
    margin-bottom: 0.5rem;
    font-size: 1.1rem; /* Zwiększony font */
    font-family: 'Special Elite', 'Courier New', Courier, monospace;
    border: none;
    background: transparent;
    color: #444;
    cursor: pointer;
    border-bottom: 1px dashed transparent;
    white-space: normal; /* Pozwala na zawijanie wierszy guzików dla wyświetlenia w całości */
    line-height: 1.4;
  }

  .option-btn:hover {
    color: #8b4513;
    border-color: #8b4513;
  }

  .loading-state {
    font-size: 1rem;
    font-family: 'Special Elite', 'Courier New', Courier, monospace;
    color: #777;
    margin-bottom: 0.8rem;
    font-style: italic;
    text-align: center;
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
    width: 100%;
    box-sizing: border-box;
    margin-top: 0.8rem;
    margin-left: 0;
  }
</style>

