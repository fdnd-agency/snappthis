<!-- component for square picture with the link to the snapp -->

<script>
	// One square snapp thumbnail that links to the snapp detail page.
	// Reusable on every page that shows a grid of snapps.

	// size = fallback size for browsers without srcset support
	// sizes = how wide the thumbnail is on screen, so the browser can pick the right image from srcset
	// eager = true for images that are visible right away (above the fold), so they are not lazy loaded
	let { snapp, label = '', size = 200, sizes = `${size}px`, eager = false } = $props();

	const assetsUrl = 'https://fdnd-agency.directus.app/assets';

	// The image widths Directus makes for us. The browser picks the smallest one that is still sharp
	const widths = [200, 400, 600, 900, 1200];

	// Directus crops the image to a square of the given width
	function imageUrl(width, format) {
		const url = `${assetsUrl}/${snapp.picture}?width=${width}&height=${width}&fit=cover`;
		return format ? `${url}&format=${format}` : url;
	}

	// "url-200 200w, url-400 400w, ..." for the srcset attribute
	function srcset(format) {
		return widths.map((width) => `${imageUrl(width, format)} ${width}w`).join(', ');
	}
</script>

<a href="/snapps/{snapp.uuid}" aria-label={label}>
	<picture>
		<source srcset={srcset('avif')} {sizes} type="image/avif" />
		<source srcset={srcset('webp')} {sizes} type="image/webp" />
		<img
			src={imageUrl(size)}
			srcset={srcset()}
			{sizes}
			alt=""
			width={size}
			height={size}
			loading={eager ? 'eager' : 'lazy'}
			fetchpriority={eager ? 'high' : 'auto'}
		/>
	</picture>
</a>

<style>
	a {
		display: block;
		/* The photo zooms in, but everything outside the tile is cut off,
		   so the gap between the photos always stays visible */
		overflow: hidden;

		&:focus-visible {
			outline: 2px solid var(--color-accent-green-black-20);
			outline-offset: -2px;
		}
	}

	img {
		display: block;
		width: 100%;
		height: auto;
		aspect-ratio: 1 / 1;
		object-fit: cover;
		transition: scale var(--transition-duration);
	}

	/* Zoom in on hover (mouse only) and on keyboard focus, in all directions */
	@media (prefers-reduced-motion: no-preference) {
		@media (any-pointer: fine) {
			a:hover img {
				scale: 1.08;
			}
		}

		a:focus-visible img {
			scale: 1.08;
		}
	}
</style>