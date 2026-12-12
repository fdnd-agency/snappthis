<!-- Formulier om een nieuwe snappmap aan te maken, staat boven de snappmaplijst -->
<!-- Werkt zonder JavaScript: het formulier post naar de create-action in groups/[slug]/+page.server.js -->
<script>
	// groupName = naam van de groep, voor de titel "New snappmap in ..."
	let { groupName } = $props();
</script>

<form method="POST" action="?/create" class="create-snappmap-form">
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
	/>

	<!-- fieldset + legend: start en eind horen bij elkaar, een screenreader leest de legend voor bij beide velden -->
	<fieldset class="times">
		<legend class="label">Allow snapps to be added from/till:</legend>

		<label for="snappmap-start">Start</label>
		<input type="datetime-local" id="snappmap-start" name="time_start" class="input" required />

		<label for="snappmap-end">End</label>
		<input type="datetime-local" id="snappmap-end" name="time_end" class="input" required />
	</fieldset>

	<!-- Checkbox en knop staan naast elkaar, zoals in het design -->
	<div class="form-footer">
		<!-- Checkbox in de label: klikken op de tekst zet hem ook aan of uit -->
		<label class="checkbox">
			<input type="checkbox" name="allow_roll" />
			Allow uploads from roll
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
			color: var(--color-accent-blue-white-50);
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
		grid-auto-columns: 1fr;
		gap: var(--spacing-xs);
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

			/* Kalendericoon van de browser links en groter, zoals in het design (Chrome, Edge) */
			&::-webkit-calendar-picker-indicator {
				order: -1;
				margin: 0 var(--spacing-xs) 0 0;
				inline-size: 1.5rem;
				block-size: 1.5rem;
			}
		}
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
			inline-size: 1.5rem;
			block-size: 1.5rem;
			accent-color: var(--color-accent-green-black-20);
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
</style>