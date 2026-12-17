// Hulpfunctie voor use:enhance: de update van de pagina gebeurt binnen een view transition
// Gebruik: <form use:enhance={() => updateWithTransition}>
import { tick } from 'svelte'

export function updateWithTransition({ update }) {
    // Browser kent geen view transitions? Dan gewoon updaten, zonder animatie
    if (!document.startViewTransition) return update()

    // De browser maakt een foto van de oude pagina, voert de update uit en animeert naar de nieuwe
    document.startViewTransition(async () => {
        await update() // de nieuwe data van de action verwerken
        await tick() // wachten tot Svelte de HTML heeft bijgewerkt
    })
}