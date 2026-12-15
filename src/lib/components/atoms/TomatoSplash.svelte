<script>
    import TomatoActive from "$lib/assets/icons/TomatoActive.svg";
</script>

<div class="splash" aria-hidden="true">
<img src="{TomatoActive}" alt=""/>
</div>

<style>

.splash {
    position: fixed;
    inset: 0;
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

</style>