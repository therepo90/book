<script lang="ts">
  import { setContext, tick, onMount, getContext } from 'svelte';
  import { apiServiceKey, DefaultApiService, type ApiService } from '../api';
  import NextSentenceDropdown from './NextSentenceDropdown.svelte';

  // Wstrzykiwanie zależności (Dependency Injection z wykorzystaniem setContext)
  setContext(apiServiceKey, new DefaultApiService());

  let { initialPage = 1 } = $props<{ initialPage?: number }>();

  let story = $state("");
  let queueLength = $state(0);
  let lastStoryTimestampChange: number;

  const apiService = getContext<ApiService>(apiServiceKey);

  onMount(async () => {
    const storyContent = await apiService.getStory();
      lastStoryTimestampChange = storyContent.lastStoryTimestampChange;
    story = storyContent.content;
    // Wait for DOM to update with the story content
    await tick();
    // Small delay to ensure endMarker position is calculated
    setTimeout(() => {
      jumpToLast();
    }, 100);
      startQueueStatusPollingStory();
  });

  function handleAddSentence(text: string) {
    if (text) {
      story += " " + text;
    }
  }

  function updateQueueLength(length: number) {
      //console.log({queueLength, length});
    queueLength = length;
  }

  function startQueueStatusPollingStory() {
      setInterval(async () => {
          try {
              const statusResponse = await apiService.getQueueStatus();
              updateQueueLength(statusResponse.queueLength);

              if(lastStoryTimestampChange && statusResponse.lastStoryTimestampChange > lastStoryTimestampChange) {
                  // @TODO add only sentences after the timestamp, create other endpoint for getting just that, not the whole story.
                  console.log("Story changed.. fetching story...");
                  const storyRes = await apiService.getStory();
                  story = storyRes.content;
              }
          } catch (e) {
              console.error("Error checking queue status:", e);
          }
      }, 5000); // Poll every 5 seconds
  }
  // Add a comment to add WebSocket support for real-time story updates
  // TODO: Implement WebSocket for real-time story updates
  //$effect(() => {
    // This is a temporary solution. A WebSocket connection would be more efficient.
    // For now, we'll refetch the story if the queueLength changes and the user is not in the queue.
    // This assumes that a change in queueLength might indicate a new sentence was added by another user.
    // A more robust solution would involve the backend pushing updates via WebSocket.
//    fetchStoryIfQueueChanges();
  //});

  // Calculate starting page parameters based on configurable initialPage
  const startOddPage = $derived(initialPage % 2 === 0 ? initialPage - 1 : initialPage);
  let pageOffset = $state(0);
  let isFlipped = $state(false);
  let pageTransition = $state(true);
  let turning = $state(false);
  let endMarker = $state<HTMLElement | null>(null);

  $effect(() => {
    const p = startOddPage;
    pageOffset = p === 1 ? 0 : p - 3;
    isFlipped = p !== 1;
  });

  function getLastPageNumber(): number {
    if (!endMarker) return 1;
    const offsetLeft = endMarker.offsetLeft;
    const colIndex = Math.floor(offsetLeft / 400); // 400px na kolumnę
    return colIndex + 1;
  }

  function jumpToPage(targetPage: number) {
    if (turning) return;
    const p = targetPage % 2 === 0 ? targetPage - 1 : targetPage;
    if (p <= 1) {
      pageOffset = 0;
      isFlipped = false;
    } else {
      pageOffset = p - 3;
      isFlipped = true;
    }
  }

  function jumpToFirst() {
    jumpToPage(1);
  }

  function jumpToLast() {
    jumpToPage(getLastPageNumber());
  }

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
      <p class="story-text">{story}</p><span bind:this={endMarker} style="display: inline-block; width: 0; height: 0; line-height: 0;"></span>
      <NextSentenceDropdown addSentence={handleAddSentence}  />
    </div>
    {#if !isFlipped && pageOffset > 0}
      <div class="page-curl left-curl" title="Previous page" onclick={turnBack} style="z-index:30;"></div>
    {/if}
  </div>

  <div class="right-pages-container" style="position:relative; width:400px; height:600px; transform-style: preserve-3d; z-index: 5; pointer-events: none;">
    <!-- Page 4 acting as the static background right page -->
    <div class="book-page right-page-static" style="position:absolute; top:0; left:0; width:100%; height:100%; z-index:1; transform: translateZ(0); pointer-events: auto;">
      <div class="page-front" style="border-left:none;">
        <div class="page-decorations">
          <span class="page-header">Chapter I</span>
          <span class="page-number">{pageOffset + 4}</span>
        </div>
        <div class="text-content" style="transform: translateX(-{(pageOffset + 3) * 400}px); width: 16000px;">
          <p class="story-text">{story}</p>
          <NextSentenceDropdown addSentence={handleAddSentence}  />
        </div>
        {#if isFlipped}
          <div class="page-curl" title="Next page" onclick={turnNext}></div>
        {/if}
      </div>
    </div>

    <!-- Right page acting as the one that flips (Pages 2 and 3) -->
    <div class="book-page right-page" class:flipped={isFlipped} class:no-transition={!pageTransition} style="position:absolute; top:0; left:0; width:100%; height:100%; z-index:5; pointer-events: auto;">
      <div class="page-front">
        <div class="watermark"></div>
        <div class="page-decorations">
          <span class="page-header">Chapter I</span>
          <span class="page-number">{pageOffset + 2}</span>
        </div>
        <div class="text-content" style="transform: translateX(-{(pageOffset + 1) * 400}px); width: 16000px;">
          <p class="story-text">{story}</p>
          <NextSentenceDropdown addSentence={handleAddSentence}  />
        </div>
        {#if !isFlipped}
          <div class="page-curl" title="Next page" onclick={turnNext}></div>
        {/if}
      </div>
      <div class="page-back">
        <!-- The visible back of the page when turned -->
        <div class="page-decorations">
          <span class="page-header">Chapter I</span>
          <span class="page-number">{pageOffset + 3}</span>
        </div>
        <div class="text-content" style="transform: translateX(-{(pageOffset + 2) * 400}px); width: 16000px;">
          <p class="story-text">{story}</p>
          <NextSentenceDropdown addSentence={handleAddSentence}  />
        </div>
        {#if isFlipped}
          <div class="page-curl left-curl" title="Previous page" onclick={turnBack}></div>
        {/if}
      </div>
    </div>
  </div>

  <div class="book-nav-controls">
    <button class="nav-btn" onclick={jumpToFirst} title="Jump to first page">&lt;&lt;</button>
    <button class="nav-btn" onclick={jumpToLast} title="Jump to last page">&gt;&gt;</button>
  </div>
</div>

<!--
<div class="queue-info">
  {#if queueLength > 0}
    People waiting: {queueLength}
  {:else}
      People waiting: 0
  {/if}
</div>
-->

<style>
  .queue-info {
    position: absolute;
    top: 10px;
    right: 10px;
    background-color: rgba(0, 0, 0, 0.7);
    color: white;
    padding: 5px 10px;
    border-radius: 5px;
    font-family: 'Special Elite', 'Courier New', Courier, monospace;
    z-index: 100000;
  }

  .book-container {
    display: flex;
    justify-content: center;
    margin-top: 1rem;
    margin-bottom: 4.5rem; /* Zwiększony margines na dole, aby zrobić miejsce na przyciski nawigacji */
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
    pointer-events: none;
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
    transform: translateZ(0); /* Avoid pushing it behind the Z=0 interaction layer */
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

  .book-nav-controls {
    position: absolute;
    bottom: -45px;
    left: 50%;
    transform: translateX(-50%);
    display: flex;
    gap: 1.5rem;
    z-index: 100;
  }

  .nav-btn {
    background-color: #fcf8ee;
    border: 1px solid #d4ccb6;
    color: #8b4513; /* ciepły brąz pasujący do estetyki skórzanej okładki i papieru */
    font-family: 'Special Elite', 'Courier New', Courier, monospace;
    font-size: 1.2rem;
    font-weight: bold;
    padding: 6px 15px;
    cursor: pointer;
    border-radius: 4px;
    box-shadow: inset 1px 1px 2px rgba(255, 255, 255, 0.8), 0 3px 6px rgba(0, 0, 0, 0.15);
    transition: all 0.2s ease;
    user-select: none;
    pointer-events: auto; /* upewnijmy się, że można klikać przyciski */
  }

  .nav-btn:hover {
    background-color: #8a7a65;
    color: #fcf8ee;
    border-color: #8a7a65;
    box-shadow: 0 5px 12px rgba(0, 0, 0, 0.25);
    transform: translateY(-2px);
  }

  .nav-btn:active {
    transform: translateY(1px);
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.15);
  }
</style>
