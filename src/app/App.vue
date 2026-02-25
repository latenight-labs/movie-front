<script setup lang="ts">
import '@/styles/main.css'
import '@/styles/designTokens.css'
import { RouterView } from 'vue-router';
import BasePageHeader from '@/shared/components/Headers/BasePageHeader.vue';


</script>

<template>
  <BasePageHeader />

  <RouterView />
</template>

<style scoped></style>
