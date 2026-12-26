<script lang="ts">
  import { getLayerCakeContext } from "layercake";
  const k = getLayerCakeContext();
</script>

{#each k.data as d, i}
  <rect
    x={Number(k.xGet(d))}
    y={Number(k.yGet(d))}
    width={k.width / 46}
    height={Math.max(0, k.height - Number(k.yGet(d)))}
    fill={"hsl(" + (150 + i * 2) + " 85% 68%)"}
    rx="4"
  />
{/each}
