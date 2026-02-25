<script setup lang="ts">
import { ref } from 'vue';
import NavBarButton from './NavBarButton.vue';
import type { NavBarButtonModel } from '@/models/Buttons/NavBarButtonModel';


const selectedButtonId = ref<string>('feed')

const buttonsList: NavBarButtonModel[] = [
    {
        id: 'feed',
        icon: 'feed-icon',
        title: 'Feed',
        nav_path_name: 'feed-path',
    },
    {
        id: 'movies',
        icon: 'movies-icon',
        title: 'Filmes',
        nav_path_name: 'movies-path',
    },
    {
        id: 'lists',
        icon: 'lists-icon',
        title: 'Listas',
        nav_path_name: 'lists-path',
    },
    {
        id: 'trending',
        icon: 'trending-icon',
        title: 'Em Alta',
        nav_path_name: 'trending-path',
    },
    {
        id: 'perfil',
        icon: 'perfil-icon',
        title: 'Perfil',
        nav_path_name: 'perfil-path',
    },
]

function isSelectedButton(id: string) {
    return selectedButtonId.value === id
}
function handleNavButtonClick(navButton: NavBarButtonModel) {
    selectedButtonId.value = navButton.id
}
</script>


<template>

    <nav>
        <NavBarButton v-for="button in buttonsList" :key="button.id" :is-selected="isSelectedButton(button.id)"
            @click="handleNavButtonClick(button)">
            <div class="nav-button">
                <p>I</p>
                <p>{{ button.title }}</p>
            </div>
        </NavBarButton>
    </nav>
</template>

<style scoped>
nav {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: flex-start;
    padding-left: 75px;
    gap: 5px;
    background-color: var(--color-navbar-bg-primary);
}

.nav-button {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 5px;
}
</style>