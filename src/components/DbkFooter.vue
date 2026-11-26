<template>
  <footer class="fold">
    <div class="container">
      <ul class="lt_h fl_r lk_info">
        <li>{{ currentYear }}</li>
        <li><RouterLink to="/">DobokCSS</RouterLink></li> <li>|</li>
        <li><a href="https://github.com/dobokcss/core" target="_blank" rel="noopener">GitHub</a></li> <li>|</li>
        <li><a href="https://estefanionsantos.github.io/" title="@estefanionsantos" target="_blank" rel="noopener">by: ens</a></li>
      </ul>
    </div>
  </footer>
</template>

<script setup>
const currentYear = new Date().getFullYear()
</script>
