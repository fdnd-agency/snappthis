<script>
    import TomatoActive from "$lib/assets/icons/TomatoActive.svg";
</script>

<div class="splash" aria-hidden="true">
<img src="{TomatoActive}" alt=""/>
<div class="red-layer"></div>
<div class="splatter"></div>
</div>

<style>

.splash {
    position: fixed;
    inset: 0;
    z-index: 1000;
    pointer-events: none;
}    

.splash img{
    position: absolute;
    left: 50%;
    top: 50%;
    width: 30px;
    height: 30px;
    translate: -50% -50%;
    opacity: 0;
    animation: zoom 1s linear;
}

@keyframes zoom {
  0% { transform: scale(1); opacity: 1;}
  90% { transform: scale(15); opacity: 1;}
  100% { transform: scale(15); opacity: 0;}
}

@media (prefers-reduced-motion: reduce) {
    .splash img, .splatter {
        display: none;
    }
}

.red-layer {
    background-color: var(--color-accent-red);
    width: 100%;
    height: 100%;
    animation: fade 1s 0.9s linear;
    opacity: 0;
}

@keyframes fade {
  0% { opacity: 0;}
  50% { opacity: 0.8;}
  100% { opacity: 0;}
}

.splatter {
    position: absolute;
    left: 50%;
    top: 50%;
    width: 20px;
    height: 50px;
    border-radius: 50%;
    background-color: var(--color-accent-red);
    opacity: 0;
    animation: fly 1s 0.9s ease-out;
}

@keyframes fly {
    0% { transform: translate(0,0 ); opacity: 1;}
    80% { transform: translate(80px, 80px); opacity: 1;}
}

</style>