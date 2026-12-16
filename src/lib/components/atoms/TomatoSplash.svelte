<script>
    import TomatoActive from "$lib/assets/icons/TomatoActive.svg";
</script>

<div class="splash" aria-hidden="true">
<img src="{TomatoActive}" alt=""/>
<div class="red-layer"></div>
<div class="splatters">
    <span class="splatter"></span>
    <span class="splatter"></span>
    <span class="splatter"></span>
    <span class="splatter"></span>
    <span class="splatter"></span>
</div>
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
  0% { transform: translate(23vw,-45vh) scale(1); opacity: 1;}
  90% { transform:translate(5vw,5vh) scale(15); opacity: 1;}
  100% { transform:translate(0,0) scale(15); opacity: 0;}
}

@media (prefers-reduced-motion: reduce) {
    .splash img, .splatter {
        display: none;
    }
    
    .red-layer {
        animation-delay: 0s;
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
    width: var(--size);
    height: var(--size);
    border-radius: 80% 0 55% 50% / 55% 0 80% 50%;
    background-color: var(--color-accent-red-black-40);
    opacity: 0;
    animation: fly 0.15s calc(0.9s + var(--delay, 0s)) ease-out;
}

@keyframes fly {
    0% { transform: translate(0,0 )  rotate(var(--r)) rotate(-45deg) scaleX(1.8) rotate(45deg); opacity: 0.8;}
    80% { opacity: 0.8; }
    100% { transform: translate(var(--x), var(--y)) rotate(var(--r)) rotate(-45deg) scaleX(1.8) rotate(45deg); opacity: 0;}
}

.splatter:nth-child(1) {--x: 150px; --y: 150px; --r: 250deg; --size: 20px; --delay: 0s;  }
.splatter:nth-child(2) {--x: -150px; --y: 150px; --r: 360deg; --size: 55px;--delay: 0.15s; }
.splatter:nth-child(3) {--x: 150px; --y: -150px; --r: 180deg; --size: 35px; --delay: 0.20s; }
.splatter:nth-child(4) {--x: -150px; --y: -150px;  --r: 80deg; --size: 45px; --delay: 0.25s; }
.splatter:nth-child(5) {--x: -150px; --y: -150px;  --r: 80deg; --size: 45px; --delay: 0.25s; }
</style>