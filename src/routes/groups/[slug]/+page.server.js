import { fail } from '@sveltejs/kit'

export async function load({ fetch, params, url }) {
    // Get the selected group using the slug from the URL.
    const groupResponse = await fetch(
        `https://fdnd-agency.directus.app/items/snappthis_group?filter[slug][_eq]=${params.slug}&fields=uuid,name`
    )

    const { data: groups } = await groupResponse.json()
    const group = groups[0]

    // Get the Snappmaps that are connected to this group's UUID.
    const snappmapsResponse = await fetch(
        `https://fdnd-agency.directus.app/items/snappthis_snapmap?filter[groups][snappthis_group_uuid][_eq]=${group.uuid}&fields=uuid,slug,name,time_start,time_end`
    )

    const { data: snappmaps } = await snappmapsResponse.json()

    return {
        group,
        snappmaps,
        // Slug van deze groep
        slug: params.slug,
        // /groups/[slug]?create toont het formulier
        showForm: url.searchParams.has('create')
    }
}

export const actions = {
    // Nieuwe snappmap: <form action="?/create"> post hierheen
    create: async ({ request }) => {
        const formData = await request.formData()

        // Spaties aan het begin en eind weghalen
        const name = String(formData.get('name') ?? '').trim()
        // datetime-local geeft een tekst zoals "2026-12-12T14:30"
        const time_start = String(formData.get('time_start') ?? '')
        const time_end = String(formData.get('time_end') ?? '')
        // Een aangevinkte checkbox stuurt "on" mee, een lege checkbox stuurt niets
        const allow_roll = formData.get('allow_roll') === 'on'

        // Ingevulde waarden, zodat het formulier ze bij een fout weer kan tonen (stap 5)
        const values = { name, time_start, time_end, allow_roll }

        // Validatie: bij een fout de waarden en melding teruggeven
        if (!name) {
            return fail(400, { ...values, field: 'name', error: 'Please enter a snappmap name.' })
        }

        if (name.length > 50) {
            return fail(400, { ...values, field: 'name', error: 'The snappmap name can be 50 characters at most.' })
        }

        if (!time_start || !time_end) {
            return fail(400, { ...values, field: 'time', error: 'Please enter a start and end time.' })
        }

        // Tekst omzetten naar een datum, zodat we ze kunnen vergelijken
        const start = new Date(time_start)
        const end = new Date(time_end)

        // Geen geldige datum? Dan geeft getTime() NaN (geen getal)
        if (isNaN(start.getTime()) || isNaN(end.getTime())) {
            return fail(400, { ...values, field: 'time', error: 'Please enter a valid start and end time.' })
        }

        if (end <= start) {
            return fail(400, { ...values, field: 'time', error: 'The end time must be after the start time.' })
        }

        // Vandaag als tekst (jjjj-mm-dd), om te vergelijken met de startdatum
        const today = new Date().toISOString().slice(0, 10)

        // Start mag niet in het verleden liggen (eerder dan vandaag)
        if (time_start.slice(0, 10) < today) {
            return fail(400, { ...values, field: 'time', error: 'The start time cannot be in the past.' })
        }

        // TODO #293: snappmap opslaan in Directus en koppelen aan de groep

        // Gelukt: de pagina sluit het formulier (showForm in +page.svelte kijkt naar form.message)
        return { message: `Snappmap "${name}" has been created.` }
    }
}