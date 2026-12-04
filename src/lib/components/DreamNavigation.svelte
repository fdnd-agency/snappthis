<script>
  import gsap from 'gsap';
  import { dreams } from "$lib/dreams.js";
  import Circles from "$lib/assets/images/circles.svg";

  let activeDream = $state(0);

  function selectDream(index) {
    activeDream = index;

  gsap.to(`.portal:not(.portal-${index})`, {
    scale: 1,
    duration: 0.4,
    ease: 'power2.out'
  });

  gsap.to (`.portal-${index}`, {
    scale: 1.5,
    duration: 0.4,
    ease: 'power2.out',
    overwrite: 'auto'
});

}
  
</script>

<section>
  <h2>{dreams[activeDream].title}</h2>
  <h3>Enter the dream</h3>

  <div>
    <img class="circles" src={Circles} alt="" />

    <button class="prev"></button>

    {#each dreams as dream, index}
      <button class="portal portal-{index}"
      onclick= {() => selectDream(index)}>
        <img src={dream.image} alt={dream.title} />
      </button>
    {/each}

    <button class="next"></button>
  </div>
</section>

<style>
  h2,
  h3 {
    margin: 0;
  }

  h3 {
    margin-top: 0.5rem;
    margin-bottom: 1.5rem;
  }

  .prev,
  .next {
  }

  section {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
  }

  div {
    display: flex;
    justify-content: center;
    gap: 1rem;
    margin-top: 2rem;
    position: relative;
  }

  .circles {
    position: absolute;
    width: 100%;
    height: auto;
    top: 50%;
    left: 0;
    transform: translateY(-50%);
    z-index: 0;
    opacity: 0.5;
  }

  button {
    position: relative;
    z-index: 1;
  }

  button img {
    width: 50px;
    height: 50px;
    border-radius: 50%;
    object-fit: cover;
    display: block;
  }
</style>
