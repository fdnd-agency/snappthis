<script>
	import { gsap } from 'gsap'
	import front from '$lib/assets/spike-1-mete/front.jpg'
	import back from '$lib/assets/spike-1-mete/back.jpg'

	// Verwijzing naar de kaart in de HTML
	let card

	// Laat de kaart zweven zodra de pagina in de browser staat
	$effect(() => {
		const float = gsap.to(card, {
			y: -10,
			duration: 1.5,
			ease: 'sine.inOut', // zacht versnellen en afremmen
			yoyo: true,
			repeat: -1
		})

		// Stop de animatie als je de pagina verlaat
		return () => float.kill()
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