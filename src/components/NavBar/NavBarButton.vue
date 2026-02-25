<script setup lang="ts">

const props = defineProps({
    isSelected: Boolean,
    classStyle: String,
})


</script>


<template>
    <button :class="['nav-bar-button', isSelected ? 'selected' : '']">
        <slot />
    </button>
</template>

<style scoped>
.nav-bar-button {
    display: flex;
    align-items: center;
    justify-content: center;
    border: none;
    height: 100%;
    min-width: 75px;
    font-size: 12px;
    font-weight: 600;
    padding: 0px 15px;
    color: var(--color-text-secondary);
    background-color: var(--color-bg-elevated);
}

.nav-bar-button:hover {
    cursor: pointer;
    color: var(--color-text-primary);
    background-color: var(--color-bg-soft);
}


.nav-bar-button:focus,
.selected {
    cursor: pointer;
    color: var(--color-text-primary);
    background-color: var(--color-primary);
    box-shadow: 0px 4px var(--color-primary-dark);
}
</style>