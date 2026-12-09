<script>
	import stars from '$lib/assets/spike-2-mete/stars.webp'
	import moon from '$lib/assets/spike-2-mete/moon.webp'
	import mountains from '$lib/assets/spike-2-mete/mountains.webp'
</script>

<!-- Lange pagina: de scroll-afstand stuurt straks de animatie -->
<main class="night">
	<!-- Scène blijft staan (sticky) terwijl je scrolt -->
	<div class="scene">
		<!-- Lagen van achter naar voor -->
		<img class="stars" src={stars} alt="" />
		<div class="dusk"></div>
		<img class="moon" src={moon} alt="" />
		<img class="mountains" src={mountains} alt="" />
	</div>
</main>