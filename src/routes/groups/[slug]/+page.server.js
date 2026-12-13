import { fail } from '@sveltejs/kit'

import { createSlug } from '$lib/server/createSlug.js'

const directusUrl = 'https://fdnd-agency.directus.app'

export async function load({ fetch, params, url }) {
    // Get the selected group using the slug from the URL.
    const groupResponse = await fetch(
        `https://fdnd-agency.directus.app/items/snappthis_group?filter[slug][_eq]=${params.slug}&fields=uuid,name`
    )

    const { data: groups } = await groupResponse.json()
    const group = groups[0]

    // Snappmaps van deze groep, nieuwste starttijd bovenaan (zoals in het design)
    const snappmapsResponse = await fetch(
        `https://fdnd-agency.directus.app/items/snappthis_snapmap?filter[groups][snappthis_group_uuid][_eq]=${group.uuid}&fields=uuid,slug,name,time_start,time_end&sort=-time_start`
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
    create: async ({ request, fetch, params }) => {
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
    
        // Slug voor in de url maken: "Zomer 2026" wordt "zomer-2026"
        const slug = createSlug(name)

        if (!slug) {
            return fail(400, { ...values, field: 'name', error: 'Please use letters or numbers in the snappmap name.' })
        }

        // De slug staat in de url (/snappmaps/[slug]), dus die moet uniek zijn
        const existingResponse = await fetch(
            `${directusUrl}/items/snappthis_snapmap?filter[slug][_eq]=${slug}&fields=uuid`
        )
        const { data: existingSnappmaps } = await existingResponse.json()

        if (existingSnappmaps.length > 0) {
            return fail(400, { ...values, field: 'name', error: 'A snappmap with this name already exists.' })
        }

        // De groep ophalen via de slug in de url, we hebben de uuid nodig voor de koppeling
        const groupResponse = await fetch(
            `${directusUrl}/items/snappthis_group?filter[slug][_eq]=${params.slug}&fields=uuid`
        )
        const { data: groups } = await groupResponse.json()
        const group = groups[0]

        if (!group) {
            return fail(404, { ...values, error: 'This group could not be found.' })
        }

        // Snappmap aanmaken in Directus
        const createResponse = await fetch(`${directusUrl}/items/snappthis_snapmap`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                name,
                slug,
                time_start,
                time_end,
                allow_roll,
                // Meteen koppelen aan de groep via de tussentabel, net als users bij een nieuwe groep
                groups: [{ snappthis_group_uuid: group.uuid }]
            })
        })

        if (!createResponse.ok) {
            return fail(500, { ...values, error: 'Something went wrong, please try again.' })
        }

        // Gelukt: de pagina sluit het formulier en de nieuwe snappmap staat in de lijst
        return { message: `Snappmap "${name}" has been created.` }
    }
}