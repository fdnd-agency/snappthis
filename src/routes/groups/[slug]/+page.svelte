<script>
    // haalt de props uit de server js
    let { data, form } = $props()

    import Header from '$lib/components/organisms/Header.svelte';

    import Footer from '$lib/components/organisms/Footer.svelte';

    import CreateSnappmapForm from '$lib/components/organisms/CreateSnappmapForm.svelte';

    // Formulier openhouden bij een fout, en sluiten na een melding
    const showForm = $derived(form?.error || (data.showForm && !form?.message))
</script>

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
        <CreateSnappmapForm groupName={data.group.name} />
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

</style>
