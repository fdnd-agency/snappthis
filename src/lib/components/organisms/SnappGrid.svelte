<!-- Grid with all snapps of a snappmap: 2 to 5 per row, or a list with date and location (MoSCoW 90) -->
<script>
	import SnappThumbnail from '$lib/components/molecules/SnappThumbnail.svelte';

	// view = '2', '3', '4', '5' or 'list', checked by load in +page.js
	let { snapps, snappmapName = '', view = '3' } = $props();

	const isList = $derived(view === 'list');

	// A list is one snapp per row
	const columns = $derived(isList ? 1 : Number(view));

	// Fallback size for browsers without srcset support. 900 / 3 = 300 for the default grid.
	// In the list the photo is small (30% of the row), so 300 is enough there too
	const imageSize = $derived(isList ? 300 : Math.round(900 / columns));

	// How wide one photo is on screen, so the browser picks the right image from srcset.
	// List: the photo is 30% of the row, but never wider than 10rem (30% of 34rem is about 10rem)
	const imageSizes = $derived(
		isList ? '(min-width: 34rem) 10rem, 30vw' : `calc(100vw / ${columns})`
	);

	// "23 Nov 2026, 14:05". The time zone is fixed, so the server and the browser
	// show the same time (the server may run in another time zone than the user)
	const dateFormat = new Intl.DateTimeFormat('en-GB', {
		day: 'numeric',
		month: 'short',
		year: 'numeric',
		hour: '2-digit',
		minute: '2-digit',
		timeZone: 'Europe/Amsterdam'
	});
</script>

{#if snapps.length > 0}
	<ul class="snapp-grid" class:list={isList} style:--columns={columns}>
		{#each snapps as snapp, index (snapp.uuid)}
			<li>
				<!-- The first row loads right away, the rest lazily -->
				<SnappThumbnail
					{snapp}
					size={imageSize}
					sizes={imageSizes}
					eager={index < columns}
					label="Snapp {index + 1} of {snapps.length} in {snappmapName}"
				/>

				<!-- Only in the list view: when and where the photo was taken, next to the photo (like in Figma) -->
				{#if isList && snapp.date}
					<p class="details">
						<time datetime={snapp.date}>{dateFormat.format(new Date(snapp.date))}</time>

						<!-- 'Unknown' means there was no location, so we don't show it -->
						{#if snapp.location && snapp.location !== 'Unknown'}
							<span>{snapp.location}</span>
						{/if}
					</p>
				{/if}
			</li>
		{/each}
	</ul>
{:else}
	<p class="empty">No snapps yet. Be the first!</p>
{/if}

<style>
	.snapp-grid {
		display: grid;
		grid-template-columns: repeat(var(--columns, 3), 1fr);
		gap: var(--grid-gap);
		list-style: none;
	}

	/* Every row: a small photo on the left, the details on the right (like in Figma).
	   The photo is 30% of the row, but never wider than 10rem on wide screens */
	.snapp-grid.list li {
		display: grid;
		grid-template-columns: min(30%, 10rem) 1fr;
		align-items: start;
	}

	/* The details are stacked: the date as the main line, the location below it */
	.details {
		display: grid;
		gap: var(--spacing-xs);
		padding: var(--spacing-s);

		time {
			font-size: var(--font-size-h5);
			color: var(--color-accent-blue);
		}

		span {
			font-size: var(--font-size-p);
			color: var(--color-accent-blue-white-50);
		}
	}

	.empty {
		padding: var(--spacing-s);
		color: var(--color-accent-blue-white-50);
		font-size: var(--font-size-p);
	}
</style>