        <template>
        <div class="container">
            <div class="fold mt_1 mb_3">
                <div class="row">
                    <div class="gr gr_12">
                        <h1 class="mb_3">Alerts</h1>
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

                    <div class="al al_high">
                        <h1>lorem ipsum</h1>
                        <button class="bt_close">X</button>
                        <p>
                            lorem ipsum dolor sit amet
                            <a href="javascript:void()">linkname here</a>
                        </p>
                    </div>
                    <div class="al al_mid">
                        <h1>lorem ipsum</h1>
                        <button class="bt_close">X</button>
                        <p>
                            lorem ipsum dolor sit amet
                            <a href="javascript:void()">linkname here</a>
                        </p>
                    </div>
                    <div class="al al_low">
                        <h1>lorem ipsum</h1>
                        <button class="bt_close">X</button>
                        <p>
                            lorem ipsum dolor sit amet
                            <a href="javascript:void()">linkname here</a>
                        </p>
                    </div>
                    <div class="al al_info">
                        <h1>lorem ipsum</h1>
                        <button class="bt_close">X</button>
                        <p>
                            lorem ipsum dolor sit amet
                            <a href="javascript:void()">linkname here</a>
                        </p>
                    </div>
                </div>
            </div>
        </main>
        </template>
<script setup>
import DbkComponentsSubMenu from '@/components/menu/components/DbkComponentsSubMenu.vue'
</script>
