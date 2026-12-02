<script>
	import front from '$lib/assets/spike-1-mete/front.jpg'
	import back from '$lib/assets/spike-1-mete/back.jpg'
</script>

<!-- Podium met een kaart die je kunt vastpakken en omdraaien -->
<main class="stage">
	<!-- Dit blok draait straks met GSAP -->
	<div class="card">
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