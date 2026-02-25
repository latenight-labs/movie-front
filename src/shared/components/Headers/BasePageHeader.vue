<script setup lang="ts">
import NavBar from '@/components/NavBar/NavBar.vue';
</script>

<template>
    <header class="flex-aligned">
        <div class="flex-aligned  main-header ">
            <div class="flex-aligned main-header-container">

                <h1>CINEQUEST</h1>

                <div class=" flex-aligned user-score">
                    <p class="trophyIcon">T</p>
                    <p>1,268 XP</p>
                </div>
            </div>
        </div>

        <NavBar class="navbar" />
    </header>

</template>

<style scoped>
.flex-aligned {
    display: flex;
    align-items: center;
}

header {
    width: 100%;
    height: 110px;
    flex-direction: column;
    background-color: var(--color-bg-main);
}

.main-header {
    width: 100%;
    height: 80%;
    justify-content: center;
    border-bottom: 4px solid var(--color-primary);
}

.main-header-container {
    width: 90%;
    justify-content: space-between;
}

h1 {
    color: var(--color-secondary);
    text-shadow: 2px 3px var(--color-shadow-primary);
}

.user-score {
    gap: 10px;
    padding: 5px 10px;
    color: var(--color-text-primary);
    border: 1.5px solid var(--color-primary-border);
    border-radius: 2px;

}

.navbar {
    height: 40%;
}
</style>