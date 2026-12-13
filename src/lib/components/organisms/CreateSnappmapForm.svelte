<!-- Formulier om een nieuwe snappmap aan te maken, staat boven de snappmaplijst -->
<!-- Werkt zonder JavaScript: het formulier post naar de create-action in groups/[slug]/+page.server.js -->
<script>
	import { enhance } from '$app/forms';
	// groupName = naam van de groep, voor de titel "New snappmap in ..."
	// result = de `form` prop van de pagina: ingevulde waarden + foutmelding, of null
	let { groupName, result } = $props();

	// Vandaag als begin-datum voor de datumkiezer: dagen in het verleden zijn uitgeschakeld
	const minDate = new Date().toISOString().slice(0, 10) + 'T00:00';
</script>

<!-- Met JavaScript (use:enhance) wordt het formulier verstuurd zonder dat de hele pagina herlaadt -->
<form method="POST" action="?/create" class="create-snappmap-form" use:enhance>
	<label for="snappmap-name" class="label">New snappmap in {groupName}:</label>
	<input
		type="text"
		id="snappmap-name"
		name="name"
		class="input"
		placeholder="name snappmap"
		maxlength="50"
		autocomplete="off"
		required
		value={result?.name ?? ''}
		aria-invalid={result?.field === 'name' ? 'true' : undefined}
		aria-describedby={result?.field === 'name' ? 'snappmap-error' : undefined}
	/>

	<!-- fieldset + legend: start en eind horen bij elkaar, een screenreader leest de legend voor bij beide velden -->
	<fieldset class="times">
		<legend class="label">Allow snapps to be added from/till:</legend>

		<label for="snappmap-start">Start</label>
		<input
			type="datetime-local"
			min={minDate}
			id="snappmap-start"
			name="time_start"
			class="input"
			required
			value={result?.time_start ?? ''}
			aria-invalid={result?.field === 'time' ? 'true' : undefined}
			aria-describedby={result?.field === 'time' ? 'snappmap-error' : undefined}
		/>

		<label for="snappmap-end">End</label>
		<input
			type="datetime-local"
			min={minDate}
			id="snappmap-end"
			name="time_end"
			class="input"
			required
			value={result?.time_end ?? ''}
			aria-invalid={result?.field === 'time' ? 'true' : undefined}
			aria-describedby={result?.field === 'time' ? 'snappmap-error' : undefined}
		/>
	</fieldset>

	{#if result?.error}
		<!-- role="alert": een screenreader leest de melding meteen voor -->
		<p id="snappmap-error" class="error" role="alert">{result.error}</p>
	{/if}

	<!-- Checkbox en knop staan naast elkaar, zoals in het design -->
	<div class="form-footer">
		<!-- Checkbox in de label: klikken op de tekst zet hem ook aan of uit -->
		<label class="checkbox">
			<input type="checkbox" name="allow_roll" checked={result?.allow_roll ?? false} />
			<span>Allow uploads from roll</span>
		</label>

		<button type="submit" class="submit-button">Create</button>
	</div>
</form>

<style>
	.create-snappmap-form {
		display: grid;
		gap: var(--spacing-s);
		/* Inhoud max 600px breed en in het midden, maar altijd minstens 16px ruimte aan de zijkant */
		padding: var(--spacing-m) max(calc((100% - 600px) / 2), var(--spacing-s));
		background-color: var(--color-accent-blue-white-90);
		/* De breedte van het formulier meten, zodat @container in .times werkt */
		container-type: inline-size;
	}

	.label {
		font-size: var(--font-size-h3);
		color: var(--color-accent-blue);
	}

	.input {
		width: 100%;
		padding: 0.75rem var(--spacing-s);
		border: 0;
		background-color: var(--color-white);
		color: var(--color-accent-blue);
		font: inherit;
		font-size: var(--font-size-h3);

		&::placeholder {
			color: var(--color-accent-blue-white-20);
		}

		&:focus-visible {
			outline: 3px solid var(--color-accent-blue-black-30);
			outline-offset: 2px;
		}
	}

	/* Fieldset zonder standaard rand en ruimte van de browser */
	.times {
		display: grid;
		/* Start en eind naast elkaar, zoals in het design: label boven, veld eronder */
		grid-auto-flow: column;
		grid-template-rows: auto auto;
		grid-auto-columns: minmax(0, 1fr);
		gap: var(--spacing-xs) var(--spacing-s);
		margin: 0;
		padding: 0;
		border: 0;
		/* Een fieldset is standaard minstens zo breed als zijn inhoud, hiermee mag hij smaller worden */
		min-inline-size: 0;

		& legend {
			padding: 0;
			margin-block-end: var(--spacing-xs);
		}

		& label {
			color: var(--color-accent-blue);
		}

		/* De datum en tijd moeten passen naast elkaar: minder ruimte binnenin
		   en tekst die meegroeit met de breedte van het formulier (cqi) */
		& .input {
			/* Een veld is standaard minstens zo breed als zijn inhoud, hiermee past het op smalle schermen */
			min-inline-size: 0;
			padding-inline: var(--spacing-xs);
			font-size: clamp(0.75rem, 4.3cqi - 0.125rem, var(--font-size-h3));
			display: block;
			max-inline-size: 100%;

			/* Kalendericoon van de browser links en groter, zoals in het design (Chrome, Edge) */
			&::-webkit-calendar-picker-indicator {
				order: -1;
				margin: 0 var(--spacing-xs) 0 0;
				inline-size: 1.5rem;
				block-size: 1.5rem;
			}
		}
	}

	.error {
		font-size: var(--font-size-p);
		color: var(--color-accent-red-black-40);
	}

	.form-footer {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: var(--spacing-s);
	}

	.checkbox {
		display: flex;
		align-items: center;
		gap: var(--spacing-xs);
		color: var(--color-accent-blue);
		cursor: pointer;

		& input {
			inline-size: 1.25rem;
			block-size: 1.25rem;
			margin: 0;
			/* Aangevinkt: grijs vakje, de browser kiest zelf een wit vinkje (genoeg contrast) */
			accent-color: var(--color-accent-blue-white-30);
		}

		/* Ruimte boven en onder de letters weghalen, zodat align-items: center de echte letters centreert naast het vakje */
		& span {
			text-box: trim-both cap alphabetic;
		}
	}

	.submit-button {
		padding: 0.75rem var(--spacing-m);
		border-radius: 2rem;
		background-color: var(--color-accent-green-black-20);
		color: var(--color-white);
		font-size: var(--font-size-h3);
		transition: scale var(--transition-duration);

		@media (any-pointer: fine) {
			&:hover {
				scale: var(--hover-scale);
			}
		}

		&:focus-visible {
			outline: 3px solid var(--color-accent-blue-black-30);
			outline-offset: 4px;
		}
	}

	/* Alleen iOS Safari (kent -webkit-touch-callout): het native datumveld negeert de breedte,
	   met appearance: none volgt het de kolom en blijft de gap zichtbaar */
	@supports (-webkit-touch-callout: none) {
		.times .input {
			-webkit-appearance: none;
			appearance: none;
			/* Zonder native uiterlijk wordt een leeg veld lager: even hoog als het naamveld */
			min-block-size: calc(1.5rem + var(--font-size-h3) * 1.2);
		}
	}
</style>