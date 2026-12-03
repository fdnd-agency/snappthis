<script>
	import { gsap } from 'gsap'
	import { Draggable } from 'gsap/Draggable'
	import front from '$lib/assets/spike-1-mete/front.jpg'
	import back from '$lib/assets/spike-1-mete/back.jpg'

	// Draggable aanmelden bij GSAP
	gsap.registerPlugin(Draggable)

	// Verwijzing naar de kaart in de HTML
	let card

	$effect(() => {
		// Laat de kaart zweven
		const float = gsap.to(card, {
			y: -10,
			duration: 1.5,
			ease: 'sine.inOut', // zacht versnellen en afremmen
			yoyo: true,
			repeat: -1
		})

		// Onzichtbaar hulpblok: Draggable meet hiermee hoe ver de muis beweegt
		const proxy = document.createElement('div')

		// Slepen op de kaart draait de kaart, in plaats van hem te verplaatsen
		const [drag] = Draggable.create(proxy, {
			trigger: card, // je pakt de kaart vast, maar het hulpblok beweegt
			cursor: 'grab',
			activeCursor: 'grabbing',

			// Vastpakken: kaart komt iets omhoog
			onPress() {
				gsap.to(card, { scale: 1.05, duration: 0.2 })
			},

			// Slepen: muisafstand wordt een hoek
			onDrag() {
				gsap.set(card, {
					rotationY: this.x, // links/rechts draait om de Y-as
					rotationX: -this.y // omhoog/omlaag draait om de X-as (min, anders draait hij verkeerd om)
				})
			},

			// Loslaten: kaart draait naar de dichtstbijzijnde kant
			onRelease() {
				// Dichtstbijzijnde kant = dichtstbijzijnde veelvoud van 180 graden
				const snapY = Math.round(this.x / 180) * 180
				const snapX = Math.round(this.y / 180) * 180

				gsap.to(card, {
					rotationY: snapY,
					rotationX: -snapX,
					scale: 1, // weer normaal groot
					duration: 0.5,
					ease: 'back.out' // schiet iets door en veert terug
				})

				// Hulpblok op dezelfde stand zetten, zodat de volgende sleep vanaf hier begint
				gsap.set(proxy, { x: snapY, y: snapX })
				this.update()
			}
		})

		// Stop alles als je de pagina verlaat
		return () => {
			float.kill()
			drag.kill()
		}
	})
</script>

<!-- Podium met een kaart die je kunt vastpakken en omdraaien -->
<main class="stage">
	<!-- Dit blok draait met GSAP, bind:this zet het in de variabele card -->
	<div class="card" bind:this={card}>
		<!-- Voorkant: maskers -->
		<div class="front">
			<img src={front} alt="" />
		</div>

		<!-- Achterkant: hartkaart -->
		<div class="back">
			<img src={back} alt="" />
		</div>
	</div>
</main>

<style>
	.stage {
		position: fixed; /* over de body-marge van global.css heen */
		inset: 0;
		display: grid;
		place-items: center;
		background: #000 url('../../assets/spike-1-mete/stage.jpg') center / contain no-repeat;
		perspective: 1000px; /* diepte, zodat de draai 3D lijkt */
	}

	/* De kaart die straks met GSAP draait */
	.card {
		position: relative;
		width: min(25vh, 40vw); /* schaalt mee met de schermhoogte, net als de achtergrond */
		aspect-ratio: 5 / 7; /* verhouding van een speelkaart */
		transform-style: preserve-3d; /* voor- en achterkant draaien samen in 3D */
		cursor: grab;
	}

	/* Voor- en achterkant liggen precies op elkaar */
	.front,
	.back {
		position: absolute;
		inset: 0;
		overflow: hidden;
		border-radius: 1rem;
		backface-visibility: hidden; /* kant die van je af staat is onzichtbaar */
	}

	/* Achterkant ligt alvast omgedraaid klaar */
	.back {
		transform: rotateY(180deg);
	}

	/* Afbeelding vult de kaart, de rest wordt afgesneden */
	img {
		display: block;
		width: 100%;
		height: 100%;
		object-fit: cover;
	}
</style>