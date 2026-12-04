<script>
  import { Canvas } from "@threlte/core";
  import Scene from "./Scene.svelte";
  import DreamNavigation from "$lib/components/DreamNavigation.svelte";
</script>

<section class="dreamscape slide">
  <h1>Choose your dream</h1>

  <div class="sphere">
    <Canvas>
      <Scene />
    </Canvas>
  </div>

  <DreamNavigation />
</section>

<style>
  .dreamscape {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: flex-start;
    min-height: 100dvh;
    background-color: #30204e;
    padding-top: 1rem;
    color: white;
  }

  .slide {
    width: 100%;
    min-height: 100dvh;
    position: relative;
    overflow: hidden;
  }

  h1 {
    margin: 0;
  }

  .sphere {
    width: 100%;
    height: 350px;
  }
</style>
