<template>
        <div class="container">
            <div class="fold mt_1 mb_3">
                <div class="row">
                    <div class="gr gr_12">
                        <h1 class="mb_3">Buttons</h1>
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
                        <ul class="lt_h">
                            <li><button class="bt bt_drk">Dark</button> </li>
                            <li><button class="bt bt_prm">Primary</button> </li>
                            <li><button class="bt bt_scn">Secondary</button> </li>
                            <li><button class="bt bt_ntl">Neutral</button> </li>
                            <li><button class="bt bt_soft">Soft</button> </li>
                            <li><button class="bt bt_lgt">Light</button> </li>
                        </ul>
                    </div>

                    <div class="fold">
                        <ul class="lt_h">
                            <li><button class="bt bt_high">High</button> </li>
                            <li><button class="bt bt_mid">Mid</button> </li>
                            <li><button class="bt bt_low">Low</button> </li>
                            <li><button class="bt bt_info">Info</button> </li>
                        </ul>
                    </div>

                    <div class="fold">
                        <ul class="lt_h">
                            <li><button class="bt bd_high bg_hv_high">High</button> </li>
                            <li><button class="bt bd_mid bg_hv_mid">Mid</button> </li>
                            <li><button class="bt bd_low bg_hv_low">Low</button> </li>
                            <li><button class="bt bd_info bg_hv_info">Info</button> </li>
                        </ul>
                    </div>


                    <div class="fold">
                        <ul class="lt_h">
                            <li><button class="bt bd bd_prm bg_hv_prm">Primary</button></li>
                            <li><button class="bt bd bd_scn bg_hv_scn">Secondary</button></li>
                            <li><button class="bt bd bd_ntl bg_hv_ntl">Neutral</button></li>
                        </ul>
                    </div>

                    <div class="fold">
                        <ul class="lt_h">
                            <li><button class="bt bg_hv_prm tx_prm">Primary</button></li>
                            <li><button class="bt bg_hv_scn tx_scn">Secondary</button></li>
                            <li><button class="bt bg_hv_ntl">Neutral</button></li>
                        </ul>
                    </div>


                    <div class="fold">
                        <ul class="lt_h">
                            <li><a class="bt bt_ntl">anchor</a> </li>
                            <li><div class="bt bt_ntl">div</div> </li>
                            <li><span class="bt bt_ntl">span</span> </li>
                            <li><input type="submit" class="bt bt_ntl" value="type submit"/> </li>
                        </ul>
                    </div>

            </div>
        </main>
</template>
<script setup>
import DbkComponentsSubMenu from '@/components/menu/components/DbkComponentsSubMenu.vue'
</script>
