<script>
  let count = 0;

  function increment() {
    count += 1;
  }

  function decrement() {
    count -= 1;
  }
</script>

<div class="counter">
  <button on:click={decrement}>-</button>
  <pre>{count}</pre>
  <button on:click={increment}>+</button>
</div>

<style>
  .counter {
    display: flex;
    gap: 1rem;
    margin-top: 1rem;
  }

  .counter button {
    background-color: #4CAF50;
    color: white;
    padding: 10px 20px;
    border: none;
    border-radius: 5px;
    cursor: pointer;
    font-size: 1rem;
  }

  .counter button:hover {
    background-color: #45a049;
  }

  .counter pre {
    font-size: 1.5rem;
    font-weight: bold;
  }
</style>
