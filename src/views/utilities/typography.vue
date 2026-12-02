<template>
    <div class="container">
        <div class="container">
            <div class="fold mt_1 mb_3">
                <div class="row">
                    <div class="gr gr_12">
                        <h1 class="mb_3">Typography</h1>
                    </div>
                    <div class="gr gr_12">
                        <ul class="lt_h lt_dropdown lt_dropdown_r fl_r">
                            <DbkUtilitiesSubMenu />
                        </ul>
                    </div>
                </div>
            </div>
        </div>
        <div class="fold">
            <!-- content START -->
            aliquam tincidunt ligula nulla, tincidunt laoreet <br />
            risus laoreet in. sed a mi magna. aenean neque ligula, <br />
            venenatis a metus id, sollicitudin dignissim elit.  <br />
            donec egestas purus id pulvinar condimentum.
            <!-- content END -->
        </div>
    </div>
</template>
<script setup>
import DbkUtilitiesSubMenu from '@/components/menu/utilities/DbkUtilitiesSubMenu.vue'
</script>
