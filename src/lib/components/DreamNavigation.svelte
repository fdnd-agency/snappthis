<script>
import dreamImage from '$lib/assets/images/Dream.png';
import CloudsImage from '$lib/assets/images/Cloudslandscape.png';
import PortalGardenImage from '$lib/assets/images/PortalsGarden.png';
import ParadiseImage from '$lib/assets/images/Paradise.png';
import TimeImage from '$lib/assets/images/Time.png';
import Circles from '$lib/assets/images/circles.svg';
</script>

<section>
    <h2>Secret garden</h2>
    <h3>Enter the dream</h3>

<div>
  <img class="circles" src={Circles} alt=""/>

  <button class="prev"></button>

    <button>
        <img src={dreamImage} alt=Dream/>
    </button>

    <button>
        <img src={CloudsImage} alt=Floating-Islands/>
    </button>

    <button>
        <img src={PortalGardenImage} alt=Garden/>
    </button>

    <button>
        <img src={ParadiseImage} alt=Paradise/>
    </button>

    <button>
        <img src={TimeImage} alt=Time/>
    </button>

    <button class="next"></button>

</div>
</section>

<style>

h2, h3 {
    margin: 0;
}   

h3 {
    margin-top: 0.5rem;
    margin-bottom: 1.5rem ;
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