<!-- Form to take a photo and add it as a snapp to the current snappmap -->
<!-- Works without JavaScript: the file input opens the camera and the form posts to the default action -->
<script>
	import { enhance } from '$app/forms';

	// Name of the snappmap, shown in the bottom border of the polaroid
	let { snappmapName } = $props();

	// Only used when JavaScript is available
	let previewUrl = $state(null);
	let uploading = $state(false);

	// Show the chosen photo before uploading
	function showPreview(event) {
		const [file] = event.currentTarget.files;
		if (previewUrl) URL.revokeObjectURL(previewUrl); // free the memory of the previous preview
		previewUrl = file ? URL.createObjectURL(file) : null;
	}

	// Ask the browser for the location. Never blocks the upload: on refusal or error it resolves with null
	function getLocation() {
		return new Promise((resolve) => {
			if (!navigator.geolocation) return resolve(null);

			navigator.geolocation.getCurrentPosition(
				(position) => resolve(position.coords),
				() => resolve(null),
				{ timeout: 5000 }
			);
		});
	}

	// Runs before the form is sent (only with JavaScript)
	async function handleSubmit({ formData }) {
		uploading = true;

		const coords = await getLocation();
		if (coords) {
			formData.set('latitude', String(coords.latitude));
			formData.set('longitude', String(coords.longitude));
		}

		// Runs after the action has responded
		return async ({ result, update }) => {
			// update() resets the form on success, reloads the page data (new snapp in the grid)
			// and passes the result to the page as the `form` prop (for the status message)
			await update();
			uploading = false;

			if (result.type === 'success' && previewUrl) {
				URL.revokeObjectURL(previewUrl);
				previewUrl = null;
			}
		};
	}
</script>

<form
	method="POST"
	enctype="multipart/form-data"
	class="upload-snap-form"
	class:has-preview={previewUrl}
	use:enhance={handleSubmit}
>
	{#if previewUrl}
		<!-- {#key} rebuilds the polaroid when the photo changes, so the animation also plays on a retake -->
		{#key previewUrl}
			<div class="polaroid">
				<img src={previewUrl} alt="Preview of your snapp" />
				<h2>{snappmapName}</h2>
			</div>
		{/key}
	{/if}

	<div class="actions">
		<label class="camera-button">
			<svg viewBox="0 0 78 64" aria-hidden="true">
				<path
					fill-rule="evenodd"
					clip-rule="evenodd"
					d="M38.79 26.9C33.28 26.9 28.79 31.38 28.79 36.89C28.79 42.4 33.28 46.89 38.79 46.89C44.3 46.89 48.78 42.4 48.78 36.89C48.78 31.38 44.3 26.9 38.79 26.9ZM55.7 9.99C55.7 4.470 51.22 0 45.7 0H31.87C26.35 0 21.87 4.47 21.87 9.99H10.34C4.82 9.99 0.35 14.46 0.35 19.98V53.8C0.35 59.32 4.82 63.8 10.34 63.8H67.23C72.75 63.8 77.22 59.32 77.22 53.8V19.98C77.22 14.46 72.75 9.99 67.23 9.99H55.7ZM38.79 54.57C29.04 54.570 21.1 46.64 21.1 36.89C21.1 27.14 29.04 19.21 38.79 19.21C48.54 19.21 56.47 27.14 56.47 36.89C56.47 46.64 48.54 54.57 38.79 54.57Z"
				/>
			</svg>

			<!-- capture="environment" opens the rear camera on phones -->
			<input
				type="file"
				name="file"
				accept="image/*"
				capture="environment"
				required
				aria-label={previewUrl ? 'Retake photo' : 'Take a photo'}
				onchange={showPreview}
			/>
		</label>

		<!-- Only visible once a photo is chosen (CSS :has(input:valid)), also without JavaScript -->
		<button
			type="submit"
			class="submit-button"
			disabled={uploading}
			aria-busy={uploading}
			aria-label={uploading ? 'Uploading your snapp' : 'Add snapp'}
		>
			{#if uploading}
				<span class="loader" aria-hidden="true"></span>
			{:else}
				OK
			{/if}
		</button>
	</div>
</form>

<style>
	.upload-snap-form {
		display: grid;
		justify-items: center;
		gap: var(--spacing-s);
		padding-block-start: var(--spacing-m);
	}

	/* White polaroid frame with a thicker bottom border for the snappmap name */
	.polaroid {
		display: grid;
		gap: var(--spacing-s);
		width: min(100%, 28rem, 55svh);
		padding: 0.75rem 0.75rem 1rem;
		background-color: var(--color-white);
		box-shadow: 0 0.5rem 1.5rem rgb(0 0 0 / 0.2);
		rotate: -2deg;

		img {
			display: block;
			width: 100%;
			aspect-ratio: 1 / 1;
			object-fit: cover;
			/* Keeps the blur inside the photo, so it does not bleed into the white border */
			clip-path: inset(0);
		}
	}

	h2 {
		font-size: var(--font-size-h5);
		color: var(--color-accent-blue);
		text-align: center;
	}

	/* Only animate when the user has not asked for less motion */
	@media (prefers-reduced-motion: no-preference) {
		.polaroid {
			animation: eject 0.4s ease-out both;
		}

		/* Starts after the eject (0.4s delay), "both" keeps the white start state during that delay */
		.polaroid img {
			animation: develop 1.6s ease-in 0.4s both;
		}
	}

	/* The polaroid slides up out of the camera */
	@keyframes eject {
		from {
			translate: 0 3rem;
			opacity: 0;
		}
		to {
			translate: 0 0;
			opacity: 1;
		}
	}

	/* From white and faded to the real photo, like a real polaroid */
	/* Every step uses the same filter functions in the same order, so the browser can interpolate them */
	@keyframes develop {
		0% {
			/* White, flat and blurry */
			filter: brightness(1.8) contrast(0.4) saturate(0) sepia(0) blur(6px);
		}
		40% {
			/* The dark parts appear, with a warm yellow glow */
			filter: brightness(1.3) contrast(0.8) saturate(0.2) sepia(0.5) blur(3px);
		}
		75% {
			/* The colours come in, the photo gets sharp */
			filter: brightness(1.05) contrast(1) saturate(0.8) sepia(0.2) blur(1px);
		}
		100% {
			/* The real photo */
			filter: brightness(1) contrast(1) saturate(1) sepia(0) blur(0);
		}
	}

	.actions {
		display: flex;
		align-items: center;
		gap: var(--spacing-m);
	}

	/* Camera button: a big green circle with the file input on top of it */
	.camera-button {
		position: relative;
		display: grid;
		place-items: center;
		width: 7rem;
		aspect-ratio: 1 / 1;
		border-radius: 50%;
		background-color: var(--color-accent-green-black-20);
		cursor: pointer;
		transition: scale var(--transition-duration);

		@media (any-pointer: fine) {
			&:hover {
				scale: var(--hover-scale);
			}
		}

		/* The input itself is invisible, so show the focus on the circle */
		&:has(input:focus-visible) {
			outline: 3px solid var(--color-accent-blue-black-30);
			outline-offset: 4px;
		}

		svg {
			width: 45%;
			fill: var(--color-white);
		}

		input {
			position: absolute;
			inset: 0;
			opacity: 0;
			cursor: pointer;
		}
	}

	/* OK button is hidden until a photo is chosen */
	.submit-button {
		display: none;
		place-items: center;
		width: 5rem;
		aspect-ratio: 1 / 1;
		border: 0;
		border-radius: 50%;
		background-color: var(--color-accent-green-black-20);
		color: var(--color-white);
		font: inherit;
		font-size: var(--font-size-h5);
		cursor: pointer;

		&:focus-visible {
			outline: 3px solid var(--color-accent-blue-black-30);
			outline-offset: 4px;
		}

		&:disabled {
			cursor: wait;
		}
	}

	.upload-snap-form:has(input:valid) .submit-button {
		display: grid;
	}

	/* Once a photo is chosen, the camera button becomes the small grey "retake" button */
	.upload-snap-form:has(input:valid) .camera-button {
		width: 3.5rem;
		background-color: var(--color-accent-blue-white-70);
	}

	.loader {
		width: 1.5rem;
		aspect-ratio: 1 / 1;
		border: 3px solid var(--color-white);
		border-block-start-color: transparent;
		border-radius: 50%;
		animation: spin 1s linear infinite;
	}

	@keyframes spin {
		to {
			rotate: 1turn;
		}
	}
</style>