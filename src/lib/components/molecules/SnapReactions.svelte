<script>

// importeer enhance, zodat het formulier verstuurd wordt zonder dat de pagina herlaadt
import { enhance } from "$app/forms";

let { reactions} = $props();

const userUuid ="5e9589a5-ebfa-4a99-87a6-010f2f571444";

let hasLiked =$derived (
    reactions.some((reaction) => 
    reaction.user === userUuid && reaction.action === "like"
)
);

let likeCount =$derived (
    reactions.filter((reaction) => reaction.action === "like").length
);

let hasTomato =$derived (
    reactions.some((reaction) => 
    reaction.user === userUuid && reaction.action === "tomato"
)
);

let tomatoCount =$derived (
    reactions.filter((reaction) => reaction.action === "tomato").length
);

let hasStarred =$derived (
    reactions.some((reaction) => 
    reaction.user === userUuid && reaction.action === "star"
)
);

let starCount =$derived (
    reactions.filter((reaction) => reaction.action === "star").length
)

// begint op false anders speelt de animatie al af bij het laden van de pagina
let showSplash = $state(false);

function react ({submitter}) {
// als je op de tomaat klikt en nog geen tomaat had dan wordt de splash opnieuw afgespeeld
  if (submitter.value === 'tomato' && !hasTomato) {
  showSplash = true;

// Na 2s de splash weer weghalen, zodat hij bij de volgende klik opnieuw afspeeld
setTimeout(() => {
  showSplash = false;
}, 2000)
}
}

import HeartActive from "$lib/assets/icons/HeartActive.svg";
import HeartWhite from "$lib/assets/icons/HeartWhite.svg";
import TomatoActive from "$lib/assets/icons/TomatoActive.svg"
import TomatoWhite from "$lib/assets/icons/TomatoWhite.svg";
import StarActive from "$lib/assets/icons/StarActive.svg"
import StarWhite from "$lib/assets/icons/StarWhite.svg";
import TomatoSplash from "../atoms/TomatoSplash.svelte";

</script>


<form method="POST" action="?/react" use:enhance={react} >
    <button type="submit" name="action" value="like" aria-pressed="{hasLiked}" aria-label={`like, ${likeCount}`}>
        <img src={hasLiked ? HeartActive : HeartWhite} alt="" />
        <span> {likeCount}</span>
    </button>

    <button type="submit" name="action" value="tomato" aria-pressed={hasTomato} aria-label={`tomato, ${tomatoCount}`}>
        <img src={hasTomato ? TomatoActive : TomatoWhite} alt="" />
        <span> {tomatoCount}</span>
    </button>


    <button type="submit" name="action" value="star" aria-pressed={hasStarred} aria-label={`star, ${starCount}`} >
        <img src={hasStarred ? StarActive :StarWhite} alt="" />
        <span> {starCount}</span>
    </button>
</form>

{#if showSplash}
<TomatoSplash />
{/if}

<style>

form {
    display: flex;
    align-items: center;
    gap: var(--spacing-xs);
}

@media (min-width: 768px) {
    form {
        gap: var(--spacing-s);
    }
}

button {
    display: flex;
    align-items: center;
    gap: 0.3rem;
    padding: 0.25rem;
}

button img {
    width: 1.1em;
    height: 1.1em;
    object-fit: contain;
}

@media (min-width: 768px) {
    button img {
        width: 1.4em;
        height: 1.4em;
    }
}



</style>