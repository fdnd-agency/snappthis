// Maakt van een naam een slug voor in de url: "Psychology 2a" wordt "psychology-2a"
// Staat in $lib/server, zodat alleen servercode hem kan importeren
export function createSlug(name) {
	return name
		.toLowerCase()
		.normalize('NFD')
		.replace(/[\u0300-\u036f]/g, '') // accenten weghalen: é wordt e
		.replace(/[^a-z0-9]+/g, '-') // alles wat geen letter of cijfer is wordt een streepje
		.replace(/^-|-$/g, '') // geen streepje aan het begin of eind
}