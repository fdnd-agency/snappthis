<script>
  import { Canvas } from "@threlte/core";
  import Scene from "./Scene.svelte";
  import DreamNavigation from "$lib/components/DreamNavigation.svelte";
  import background from '$lib/assets/images/Background.png'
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
  
  :global(body){
    margin: 0;
  }

  .dreamscape {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: flex-start;
    min-height: 100dvh;
    background-color: #30204e;
    opacity: 2.2;
    padding-top: 1rem;
    color: white;
    background-image: url('$lib/assets/images/background.png');
    box-sizing: border-box;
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
    opacity: 1;
  }
</style>
