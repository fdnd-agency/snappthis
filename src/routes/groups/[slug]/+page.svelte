<script>
    // haalt de props uit de server js
    let { data, form } = $props()

    import Header from '$lib/components/organisms/Header.svelte';

    import Footer from '$lib/components/organisms/Footer.svelte';

    import CreateSnappmapForm from '$lib/components/organisms/CreateSnappmapForm.svelte';

    // Formulier openhouden bij een fout, en sluiten na een melding
    const showForm = $derived(form?.error || (data.showForm && !form?.message))

    // Element van de succesmelding, om er focus op te zetten
    let messageEl = $state()

    // Na opslaan: focus naar de melding, zodat de screenreader hem voorleest
    $effect(() => {
        if (form?.message) messageEl?.focus()
    })
</script>

<svelte:head>
    <title>{data.group.name} | SnappThis</title>
    <meta name="description" content="View the snappmaps of {data.group.name} or create a new one." />
</svelte:head>

<!-- De + opent het formulier via ?create en sluit het weer zonder ?create -->
<Header 
    title="Your snappmaps"
    showBackButton={true}
    backUrl="/groups"
    showAddButton={true}
    addUrl={showForm ? `/groups/${data.slug}` : `/groups/${data.slug}?create`}
    addLabel={showForm ? 'Close the new snappmap form' : 'Create a new snappmap'}
    addOpen={showForm}
/>

<main>
    {#if showForm}
        <CreateSnappmapForm groupName={data.group.name} result={form} />
    {/if}

    {#if form?.message}
        <!-- role="status" + focus: een screenreader leest de melding voor -->
        <!-- tabindex="-1": de melding kan focus krijgen, maar zit niet in de Tab-volgorde -->
        <p class="message" role="status" tabindex="-1" bind:this={messageEl}>{form.message}</p>
    {/if}

    <ul class="groups">
        {#each data.snappmaps as snapmap}
            <li class="group-list-container">
                <div class="group-list-stats snappmap">
                    <h2>
                        <a href={`/snappmaps/${snapmap.slug}`}>
                            {snapmap.name}
                        </a>
                    </h2>

                    <p>
                        {snapmap.time_start} - {snapmap.time_end}
                    </p>
                </div>
            </li>
        {/each}
    </ul>
</main>

<Footer />

<style>
    .message {
        padding: var(--spacing-s);
        background-color: var(--color-accent-blue-white-90);
        color: var(--color-accent-blue);
        font-size: var(--font-size-p);
    }
</style>
