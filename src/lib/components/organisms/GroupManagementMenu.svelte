<!-- Menu om een groep te beheren, klapt open onder de groep als je op het pijltje klikt of lang indrukt -->
<!-- Werkt zonder JavaScript: de knoppen posten naar de leave- en delete-action in groups/+page.server.js -->
<script>
	import { enhance } from '$app/forms';

	let { group } = $props();

	// Alleen met JavaScript: eerst vragen of je het zeker weet. Zonder JavaScript wordt direct verwijderd.
	function confirmDelete({ cancel }) {
		if (!confirm(`Are you sure you want to delete "${group.name}"? This can't be undone.`)) {
			cancel(); // formulier niet versturen
		}
	}
</script>

<div class="group-menu">
	<div class="options">
		<form method="POST" action="?/leave" use:enhance>
			<!-- Verborgen veld: zo weet de server om welke groep het gaat -->
			<input type="hidden" name="uuid" value={group.uuid} />
			<button type="submit" class="option leave">
				Leave this group
			</button>
		</form>

		<form method="POST" action="?/delete" use:enhance={confirmDelete}>
			<input type="hidden" name="uuid" value={group.uuid} />
			<button type="submit" class="option delete">
				Delete this group
			</button>
		</form>
	</div>
</div>

<style>
	.group-menu {
		container-type: inline-size; /* de breedte van het menu meten, zodat @container werkt */
		position: relative;
		padding: var(--spacing-s);
		background-color: var(--color-accent-blue-white-90);

		/* Driehoekje boven het menu (op de oude plek, zie sprint review) */
		&::before {
			content: '';
			position: absolute;
			top: -0.6rem;
			/* vaste plek links, op het oog bijgesteld */
			left: calc(.05rem + 1rem - 0.6rem);
			width: 1.2rem;
			height: 0.6rem;
			background-color: var(--color-accent-blue-white-90);
			clip-path: polygon(50% 0, 100% 100%, 0 100%); /* knipt een driehoek uit het vlak */
		}
	}

	.options {
		display: grid;
		gap: 0.25rem;

		@container (min-width: 736px) {
			grid-template-columns: repeat(2, max-content); /* 2 kolommen, zo breed als de tekst */
			gap: var(--spacing-m); 
		}
	}

	.option {
		display: flex;
		align-items: center;
		gap: var(--spacing-s);
		min-height: 2.75rem; /* groot genoeg om op te tikken */
		width: 100%;
		color: var(--color-accent-blue-white-20);
		font-size: var(--font-size-h5);
		text-align: left;
		cursor: pointer;

		&:focus-visible {
			outline: 2px solid var(--color-accent-blue-black-30);
			outline-offset: 2px;
		}

		/* Icoon voor de knoptekst, de vorm komt uit de styleguide (Lea Verou) */
		&::before {
			content: '';
			flex-shrink: 0; /* niet kleiner worden in de flex-rij */
			width: 1.4rem;
			height: 1.4rem;
			background-color: currentColor; /* zelfde kleur als de tekst */
			mask: var(--icon) no-repeat center / contain; /* knipt de vorm van het icoon uit */
			/* Forced colors (hoog contrast): de achtergrondkleur wordt anders weggehaald, dus het icoon ook */
			@media (forced-colors: active) {
				background-color: CanvasText; /* systeemkleur voor tekst, altijd zichtbaar */
				forced-color-adjust: none; /* deze kleur niet laten overschrijven */
			}
		}
	}

	/* Per knop kiezen welk icoon */
	.leave {
		--icon: var(--icon-leave);
	}

	.delete {
		--icon: var(--icon-delete);
	}
</style>
