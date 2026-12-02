<template>
    <header class="bg_prm">
        <div class="container">
            <input type="checkbox" id="mn_h_bt" />
            <label for="mn_h_bt" class="tx_lgt">&#9776;</label>
            <nav class="mn_h mn_prm">
                <ul>
                    <li><RouterLink to="/">Dobok CSS</RouterLink></li>
                     <DbkEssentialSubMenu />
                     <DbkComponentsSubMenu />
                     <DbkUtilitiesSubMenu />
                    <li>
                        <a href="https://github.com/dobokcss/dobokcss" target="_blank" rel="noopener">Github</a>
                    </li>
                </ul>
            </nav>
        </div>
    </header>
</template>

<script setup>
import DbkEssentialSubMenu from '@/components/menu/essential/DbkEssentialSubMenu.vue'
import DbkComponentsSubMenu from '@/components/menu/components/DbkComponentsSubMenu.vue'
import DbkUtilitiesSubMenu from '@/components/menu/utilities/DbkUtilitiesSubMenu.vue'
</script>
