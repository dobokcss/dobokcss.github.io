<template>
  <DbkHeader />

  <main class="fx_content pt_3">
    <RouterView />
  </main>

  <DbkFooter />
</template>

<script setup>
import DbkHeader from '@/components/DbkHeader.vue'
import DbkFooter from '@/components/DbkFooter.vue'
</script>
