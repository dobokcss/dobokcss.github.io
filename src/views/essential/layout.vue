<template>
    <main>
        <div class="container">
            <div class="fold mt_3">
                <div class="row">
                    <div class="gr gr_12">
                        <h1 class="mb_3">Layout</h1>
                    </div>

                    <div class="gr gr_12">
                        <ul class="lt_h lt_dropdown lt_dropdown_r fl_r">
                            <DbkEssentialSubMenu />
                        </ul>
                    </div>
                </div>
                <div class="w_100 mb_100">
                    <div class="row">
                        <div class="gr gr_12 mb_4">
                            <h1 class="tx_md_md tx_b mb_2">Twelve-column system</h1>
                            <p>
                                Use our grid to create layouts of all shapes 
                                and sizes thanks to a twelve-column system. 
                                Simple and intuitive
                            </p>
                        </div>
                    </div>
                    <div class="row">
                        <div class="gr gr_12">
                            <!-- main -->
                            <div class="fold bg_gr">
                                <div class="row">
                                    <div class="gr gr_1 bg_info">1</div>
                                    <div class="gr gr_11">11</div>

                                    <div class="gr gr_2 bg_info">2</div>
                                    <div class="gr gr_10">10</div>

                                    <div class="gr gr_3 bg_info">1</div>
                                    <div class="gr gr_9">9</div>

                                    <div class="gr gr_4 bg_info">4</div>
                                    <div class="gr gr_8">8</div>

                                    <div class="gr gr_5 bg_info">5</div>
                                    <div class="gr gr_7">7</div>

                                    <div class="gr gr_6 bg_info">6</div>
                                    <div class="gr gr_6">6</div>

                                    <div class="gr gr_7 bg_info">7</div>
                                    <div class="gr gr_5">5</div>

                                    <div class="gr gr_8 bg_info">8</div>
                                    <div class="gr gr_4">4</div>

                                    <div class="gr gr_9 bg_info">9</div>
                                    <div class="gr gr_3">3</div>

                                    <div class="gr gr_10 bg_info">10</div>
                                    <div class="gr gr_2">2</div>

                                    <div class="gr gr_11 bg_info">11</div>
                                    <div class="gr gr_1">1</div>

                                    <div class="gr gr_12 bg_info">12</div>

                                    <div class="gr gr_1">1</div>
                                    <div class="gr gr_1">1</div>
                                    <div class="gr gr_1">1</div>
                                    <div class="gr gr_1">1</div>
                                    <div class="gr gr_1">1</div>
                                    <div class="gr gr_1">1</div>
                                    <div class="gr gr_1">1</div>
                                    <div class="gr gr_1">1</div>
                                    <div class="gr gr_1">1</div>
                                    <div class="gr gr_1">1</div>
                                    <div class="gr gr_1">1</div>
                                    <div class="gr gr_1">1</div>

                                    <div class="gr gr_2">2</div>
                                    <div class="gr gr_2">2</div>
                                    <div class="gr gr_2">2</div>
                                    <div class="gr gr_2">2</div>
                                    <div class="gr gr_2">2</div>
                                    <div class="gr gr_2">2</div>

                                    <div class="gr gr_3">3</div>
                                    <div class="gr gr_3">3</div>
                                    <div class="gr gr_3">3</div>
                                    <div class="gr gr_3">3</div>

                                    <div class="gr gr_4">4</div>
                                    <div class="gr gr_4">4</div>
                                    <div class="gr gr_4">4</div>
                                </div>

                                <div class="accordion">
                                    <details>
                                        <summary> View source code</summary>
                                        <div class="accordion-content">
                                            <DbkGist src="https://gist.github.com/estefanionsantos/22ec1f5653a2f6c26aac526105f8d067.js" />
                                        </div>
                                    </details>
                                </div>

                            </div>

                            <!--  -->
                            <div class="fold bd bd_b_stn bg_gr">
                                <div class="w_100 mb_4">
                                    <h1 class="mb_2 tx_md_md tx_b">From column to row</h1>
                                    <p class="mb_1">
                                        When the width decreases, the 3 columns become rows
                                    </p>
                                </div>
                                <div class="w_100 mb_1">
                                    <div class="row">
                                        <div class="gr gr_lg_4 gr_12">4</div>
                                        <div class="gr gr_lg_4 gr_12">4</div>
                                        <div class="gr gr_lg_4 gr_12">4</div>
                                    </div>
                                </div>
                                <div class="w_100">
                                </div>
                                <div class="accordion">
                                    <details>
                                        <summary> View source code</summary>
                                        <div class="accordion-content">
                                            <DbkGist src="https://gist.github.com/estefanionsantos/544cbe5277b25db9a5c59e1206d53079.js" />
                                        </div>
                                    </details>
                                </div>

                            </div>

                            <div class="fold bd bd_b_stn bg_gr">
                                <div class="w_100 mb_4">
                                    <h1 class="mb_2 tx_md_md tx_b">One row and 2 columns for mobile</h1>
                                    <p class="mb_1">
                                        Fully responsive. Below is an example and an in-depth look at how the grid comes together.
                                    </p>
                                </div>
                                <div class="w_100 mb_1">
                                    <div class="row">
                                        <div class="gr gr_lg_4 gr_12">4</div>
                                        <div class="gr gr_lg_4 gr_6">4</div>
                                        <div class="gr gr_lg_4 gr_6">4</div>
                                    </div>
                                </div>

                                <div class="accordion">
                                    <details>
                                        <summary> View source code</summary>
                                        <div class="accordion-content">
                                            <DbkGist src="https://gist.github.com/estefanionsantos/dee2bce1e6f90f2697cc6f8d5ec4d3b3.js" />
                                        </div>
                                    </details>
                                </div>
                            </div>

                            <div class="fold bg_gr">
                                <h1 class="mb_3">Grid flex 4</h1>
                                <p class="mb_3">If there are 4 blocks and only 3 fit in the line, this 4th one falls to the bottom line and fills 100% by itself!</p>
                                <div class="row_flex">
                                    <div class="gr_flex_4">1</div>
                                    <div class="gr_flex_4">2</div>
                                    <div class="gr_flex_4">3</div>
                                    <div class="gr_flex_4">4</div>
                                </div>

                                <div class="fold accordion">
                                    <details>
                                        <summary>View source code</summary>
                                        <div class="accordion-content">
                                            <DbkGist src="https://gist.github.com/estefanionsantos/2a543e93dbd612fccbdfd225e61f5c43.js" />
                                        </div>
                                    </details>
                                </div>
                            </div>

                            <div class="fold bg_gr">
                                <h1 class="mb_3">Grid flex 3</h1>
                                <p class="mb_3">Item 4 (Expands on the line below)</p>

                                <div class="row_flex">
                                    <div class="gr_flex_3">1</div>
                                    <div class="gr_flex_3">2</div>
                                    <div class="gr_flex_3">3</div>
                                    <div class="gr_flex_3">4</div>
                                </div>


                                <div class="fold accordion">
                                    <details>
                                        <summary>View source code</summary>
                                        <div class="accordion-content">
                                            <DbkGist src="https://gist.github.com/estefanionsantos/c47c5606c683ea3450a6c50fa5c86abf.js" />
                                        </div>
                                    </details>
                                </div>
                            </div>

                            <div class="fold bg_gr">
                                <h1 class="mb_3">Grid flex 2</h1>
                                <p class="mb_3">if the total is odd, the last block w_100</p>

                                <div class="row_flex">
                                    <div class="gr_flex_2">1</div>
                                    <div class="gr_flex_2">2</div>
                                    <div class="gr_flex_2">3</div>
                                    <div class="gr_flex_2">4</div>
                                    <div class="gr_flex_2">5</div>
                                </div>


                                <div class="fold accordion">
                                    <details>
                                        <summary>View source code</summary>
                                        <div class="accordion-content">
                                            <DbkGist src="https://gist.github.com/estefanionsantos/c47c5606c683ea3450a6c50fa5c86abf.js" />
                                        </div>
                                    </details>
                                </div>
                            </div>
                            <!-- main end -->
                        </div>
                    </div>
                </div>

            </div>
        </div>
    </main>

</template>

<script setup>
import DbkEssentialSubMenu from '@/components/menu/essential/DbkEssentialSubMenu.vue'
</script>
