<template>
    <div class="container">
        <div class="fold mt_1 mb_3">
            <div class="row">
                <div class="gr gr_12">
                    <h1 class="mb_3">Spinner</h1>
                </div>
                <div class="gr gr_12">
                    <ul class="lt_h lt_dropdown lt_dropdown_r fl_r">
                        <DbkComponentsSubMenu />
                    </ul>
                </div>
            </div>
        </div>
    </div>

    <main>
        <div class="container">

            <div class="fold">
                <span class="bd_spinner bd_spinner_sm bd_prm mr_2"></span>
                <button class="bt bt_prm" disabled>
                    <span class="bd_spinner bd_spinner_sm bd_lgt mr_2"></span>
                    <span role="status">Loading</span>
                </button>
            </div>

            <div class="fold">
                <div class="p_3">
                    <div class="bd_spinner bd_spinner_sm"></div>
                    <div class="bd_spinner bd_spinner_md"></div>
                    <div class="bd_spinner bd_spinner_lg"></div>
                </div>

                <div class="p_3">
                    <div class="bd_spinner bd_spinner_md bd_drk"></div>
                    <div class="bd_spinner bd_spinner_md bd_prm"></div>
                    <div class="bd_spinner bd_spinner_md bd_scn"></div>
                    <div class="bd_spinner bd_spinner_md bd_nlt"></div>
                    <div class="bd_spinner bd_spinner_md bd_low"></div>
                    <div class="bd_spinner bd_spinner_md bd_mid"></div>
                    <div class="bd_spinner bd_spinner_md bd_high"></div>
                    <div class="bd_spinner bd_spinner_md bd_info"></div>
                </div>
            </div>
        </div>
    </main>
</template>
<script setup>
import DbkComponentsSubMenu from '@/components/menu/components/DbkComponentsSubMenu.vue'
</script>
