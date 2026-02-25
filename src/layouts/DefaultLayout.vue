<script setup lang="ts">
import { RouterView } from 'vue-router';


</script>


<template>
    <section id="default-layout">
        <RouterView />
    </section>
</template>

<style scoped>
#default-layout {
    width: 100%;
    height: 100vh;
    background-color: var(--color-bg-main);
}
</style>