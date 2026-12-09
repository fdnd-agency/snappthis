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

<style>
	/* Lange pagina: 3 schermen scrollen = ruimte voor de animatie */
	.night {
		height: 300vh;
		background-color: #05040f;
	}

	/* Scène plakt bovenaan en blijft staan tijdens het scrollen */
	.scene {
		position: sticky;
		top: 0;
		height: 100dvh;
		overflow: hidden;
		display: grid;
	}

	/* Alle lagen in dezelfde grid-cel = op elkaar gestapeld */
	.scene > * {
		grid-area: 1 / 1;
	}

	/* Sterren vullen het hele scherm */
	.stars {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	/* Schemerlaag over de sterren heen */
	.dusk {
		background: linear-gradient(#2b1b4d, #c8603d);
	}

	/* Maan midden boven, zwarte achtergrond valt weg door screen */
	.moon {
		height: 70%;
		justify-self: center;
		mix-blend-mode: screen;
	}

	/* Bergen onderaan, over de hele breedte */
	.mountains {
		width: 100%;
		align-self: end;
	}
</style>