<script lang="ts">
  import { T, useTask } from "@threlte/core";
  let t = $state(0);
  useTask((dt) => {
    t += dt;
  });
</script>

<T.PerspectiveCamera makeDefault position={[0, 0, 6]} />
<T.Mesh rotation={[0.2 + t * 0.5, t * 0.7, 0]}>
  <T.TorusKnotGeometry args={[1, 0.32, 240, 32, 3, 5]} />
  <T.MeshNormalMaterial />
</T.Mesh>
