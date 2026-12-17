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
    animation: zoom 0.7s linear;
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
    animation: fade 1s 0.65s linear;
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
    animation: fly 0.15s calc(0.65s + var(--delay, 0s)) ease-in;
}

@keyframes fly {
    0% { transform: translate(0,0 )  rotate(var(--r)) rotate(-45deg) scaleX(1.8) rotate(45deg); opacity: 0.8;}
    80% { opacity: 0.8; }
    100% { transform: translate(var(--x), var(--y)) rotate(var(--r)) rotate(-45deg) scaleX(1.8) rotate(45deg); opacity: 0;}
}

.splatter:nth-child(1) { left: 38%; top: 39%; --x: -25vw; --y: -19vh; --r: 82deg; --size: 6.5vw; --delay: 0.28s;  }
.splatter:nth-child(2) { left: 53%; top: 32%;--x: 14vw; --y: -23vh; --r: 166deg; --size: 5vw;--delay: 0.38s; }
.splatter:nth-child(3) { left: 38%; top: 42%;--x: -36vw; --y: -7vh; --r: 56deg; --size: 10vw; --delay: 0.5s; }
.splatter:nth-child(4) { left: 43%; top: 68%;--x: -38vw; --y: 26vh;  --r: 11deg; --size: 18vw; --delay: 0.52s; }
.splatter:nth-child(5) { left: 52%; top: 49%;--x: 20vw; --y: -0vh;  --r: 225deg; --size: 6vw; --delay: 0.72s; }
</style>