<script>
	import stars from '$lib/assets/spike-2-mete/stars.webp'
    import starsSmall from '$lib/assets/spike-2-mete/stars-small.webp'
	import moon from '$lib/assets/spike-2-mete/moon.webp'
	import mountains from '$lib/assets/spike-2-mete/mountains.webp'
    import mountainsSmall from '$lib/assets/spike-2-mete/mountains-small.webp'
	
	import starsAvif from '$lib/assets/spike-2-mete/stars.avif'
	import starsSmallAvif from '$lib/assets/spike-2-mete/stars-small.avif'
	import moonAvif from '$lib/assets/spike-2-mete/moon.avif'
	import mountainsAvif from '$lib/assets/spike-2-mete/mountains.avif'
	import mountainsSmallAvif from '$lib/assets/spike-2-mete/mountains-small.avif'
</script>

<!-- Lange pagina: de scroll-afstand stuurt straks de animatie -->
<main class="night">
	<!-- Scène blijft staan (sticky) terwijl je scrolt -->
	<div class="scene">
		<!-- srcset: browser kiest zelf de kleinste afbeelding die scherp genoeg is -->
		<picture>
			<source type="image/avif" srcset="{starsSmallAvif} 1280w, {starsAvif} 2560w" sizes="100vw" />
			<img class="stars" src={stars} srcset="{starsSmall} 1280w, {stars} 2560w" sizes="100vw" width="2560" height="3840" alt="" />
		</picture>
		<div class="dusk"></div>
		<picture>
			<source type="image/avif" srcset={moonAvif} />
			<img class="moon" src={moon} width="800" height="1422" alt="" />
		</picture>
		<!-- Bergen = LCP, dus eerst laden -->
		<picture>
			<source type="image/avif" srcset="{mountainsSmallAvif} 1280w, {mountainsAvif} 2560w" sizes="100vw" />
			<img class="mountains" src={mountains} srcset="{mountainsSmall} 1280w, {mountains} 2560w" sizes="100vw" fetchpriority="high" width="2560" height="1593" alt="" />
		</picture>
	</div>
</main>

<style>
    /* Spike-pagina heeft geen navigatiebalk, dus geen ruimte onderaan nodig */
	:global(body:has(.night)) {
		margin-bottom: 0;
	}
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
        grid-template: 100% / 100%;
	}

	/* picture zelf geen box geven, zodat de img erin het grid-item wordt */
	.scene picture {
		display: contents;
	}

	/* Alle lagen in dezelfde grid-cel = op elkaar gestapeld */
	.scene img,
	.dusk {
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
        opacity: 0;
	}

	/* Maan midden boven, zwarte achtergrond valt weg door screen */
	.moon {
		height: 50%;
        width: auto;
		justify-self: end;
		align-self: start;
		margin-inline-end: 10%;
		mix-blend-mode: screen;
	}

	/* Bergen onderaan, over de hele breedte, nooit hoger dan het scherm */
	.mountains {
		width: 100%;
        height: auto;
		max-height: 100%;
		object-fit: cover;
		object-position: top;
		align-self: end;
		translate: 0 20%;
	}

    /* Alleen animeren als de browser het kan én de gebruiker beweging wil */
	@supports (animation-timeline: scroll()) {
		@media (prefers-reduced-motion: no-preference) {
			/* Schemer vervaagt in de eerste 75% van het scrollen */
			.dusk {
				animation: --fade-dusk linear both;
				animation-timeline: scroll(root);
				animation-range: 0% 75%;
			}

			/* Bergen zakken langzaam over de hele scroll */
			.mountains {
				animation: --sink-mountains linear both;
				animation-timeline: scroll(root);
				animation-range: 0% 100%;
			}

			/* Maan verschijnt als cirkel in de laatste 40% */
			.moon {
				animation: --reveal-moon linear both;
				animation-timeline: scroll(root);
				animation-range: 50% 100%;
			}
		}
	}

	@keyframes --fade-dusk {
		from { opacity: 1; }
		to { opacity: 0; }
	}

	@keyframes --sink-mountains {
		from { translate: 0 0; }
		to { translate: 0 20%; }
	}

	@keyframes --reveal-moon {
		from { clip-path: circle(0%); }
		to { clip-path: circle(40%); }
	}
</style>