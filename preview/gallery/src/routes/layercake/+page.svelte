<script lang="ts">
  import { LayerCake, Svg } from "layercake";
  import { onMount } from "svelte";
  import Bars from "./Bars.svelte";
  let t = $state(0);
  let data = $derived(
    Array.from({ length: 36 }, (_, i) => ({
      x: i,
      y: 42 + 30 * Math.sin(i * 0.21 + t) + 11 * Math.cos(i * 0.38 - t),
    })),
  );
  onMount(() => {
    const id = setInterval(() => (t += 0.05), 33);
    return () => clearInterval(id);
  });
</script>

<div style="height:85vh;margin:5vh 6vw">
  <LayerCake {data} x="x" y="y" xDomain={[0, 36]} yDomain={[0, 100]}>
    <Svg><Bars /></Svg>
  </LayerCake>
</div>
