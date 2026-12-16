<!-- Succesmelding na een form action: de screenreader leest hem voor, na 3 seconden verdwijnt hij -->
<!-- Zonder JavaScript blijft de melding gewoon staan -->
<script>
	import { tick } from 'svelte';

	// result = de `form` prop van de pagina: wat de action teruggeeft, of null
	let { result } = $props();

	// Element van de melding, om er focus op te zetten
	let messageEl = $state();

	// Staat de melding in beeld? Na 3 seconden false
	let visible = $state(true);

	// Leest `result`, dus draait opnieuw bij elke nieuwe submit, ook met dezelfde tekst
	$effect(() => {
		if (!result?.message) return;

		// Nieuwe melding: tonen en focus erop, zodat de screenreader hem voorleest
		visible = true;
		tick().then(() => messageEl?.focus()); // tick: wachten tot de melding in de pagina staat

		const timer = setTimeout(() => {
			// Focus alleen naar de + knop als de gebruiker nog op de melding staat, anders niet verspringen
			if (document.activeElement === messageEl) {
				document.querySelector('.add-button')?.focus();
			}
			visible = false;
		}, 3000);

		// Nieuwe submit of pagina weg: oude timer stoppen
		return () => clearTimeout(timer);
	});
</script>

{#if result?.message && visible}
	<!-- tabindex="-1": de melding kan focus krijgen, maar zit niet in de Tab-volgorde -->
	<p class="message" role="status" tabindex="-1" bind:this={messageEl}>{result.message}</p>
{/if}

<style>
	.message {
		padding: var(--spacing-s);
		background-color: var(--color-accent-blue-white-90);
		color: var(--color-accent-blue);
		font-size: var(--font-size-p);
	}
</style>