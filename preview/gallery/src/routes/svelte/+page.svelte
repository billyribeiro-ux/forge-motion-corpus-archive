<script lang="ts">
  import { flip } from "svelte/animate";
  import { quintOut } from "svelte/easing";
  let cards = $state(Array.from({ length: 20 }, (_, i) => i));
  function shuffle() {
    for (let i = cards.length - 1; i > 0; i--) {
      let j = Math.floor(Math.random() * (i + 1));
      [cards[i], cards[j]] = [cards[j], cards[i]];
    }
  }
</script>

<main>
  <div>
    {#each cards as card (card)}
      <span
        animate:flip={{ duration: 750, easing: quintOut }}
        style:background={"hsl(" + (8 + card * 6) + " 90% 67%)"}
      >
        {card + 1}
      </span>
    {/each}
  </div>
  <button onclick={shuffle}>Shuffle tiles</button>
</main>

<style>
  main {
    min-height: 100vh;
    display: grid;
    place-content: center;
    gap: 1.5rem;
    font: 600 3vmin system-ui;
  }
  div {
    display: grid;
    grid-template-columns: repeat(5, 15vmin);
    gap: 1vmin;
  }
  span {
    aspect-ratio: 1;
    display: grid;
    place-items: center;
    color: #16161c;
    border-radius: 1.5vmin;
  }
  button {
    font: inherit;
    background: none;
    border: 1px solid #aaa;
    padding: 0.6em;
    cursor: pointer;
    color: white;
  }
</style>
