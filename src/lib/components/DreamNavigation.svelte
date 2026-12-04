<script>
import dreamImage from '$lib/assets/images/Dream.png';
import CloudsImage from '$lib/assets/images/Cloudslandscape.png';
import PortalGardenImage from '$lib/assets/images/PortalsGarden.png';
import ParadiseImage from '$lib/assets/images/Paradise.png';
import TimeImage from '$lib/assets/images/Time.png'
</script>

<section>
    <h2>Secret garden</h2>
    <h3>Enter the dream</h3>

<div class="">
    <button class="portals">
        <img src={dreamImage} alt=Dream/>
    </button>

    <button class="portals">
        <img src={CloudsImage} alt=Floating-Islands/>
    </button>

    <button class="portals">
        <img src={PortalGardenImage} alt=Garden/>
    </button>

    <button class="portals">
        <img src={ParadiseImage} alt=Paradise/>
    </button>

    <button class="portals">
        <img src={TimeImage} alt=Time/>
    </button>

</div>
</section>

<style>

div {
    position: absolute;
}

img {
    width: 50px;
    height: 50px;
    border-radius: 50%;
    object-fit: cover;
    display: block;
}

</style>