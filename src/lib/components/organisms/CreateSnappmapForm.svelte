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

	<!-- Checkbox in de label: klikken op de tekst zet hem ook aan of uit -->
	<label class="checkbox">
		<input type="checkbox" name="allow_roll" />
		Allow uploads from roll
	</label>

	<button type="submit" class="submit-button">Create</button>
</form>