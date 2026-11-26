<template>
    <div class="container">
        <div class="fold mt_3">
            <div class="row">
                <div class="gr gr_12">
                    <h1 class="mb_3">Form</h1>
                </div>
                <div class="gr gr_12">
                    <ul class="lt_h lt_dropdown lt_dropdown_r fl_r">
                        <DbkEssentialSubMenu />
                    </ul>
                </div>
            </div>
        </div>
    </div>

    <main class="fx_content">
        <div class="container">
            <div class="fold">
                <div class="mb_3">
                    <h1>Basic</h1>
                </div>

                <form>
                    <div class="row">
                        <div class="gr gr_12 gr_field">
                            <label for="email">E-mail:</label>
                            <input type="email" name="email" id="email" value="" />
                        </div>
                        <div class="gr gr_12 gr_field">
                            <label for="password">Password:</label>
                            <input type="email" name="email" id="password" value="" />
                        </div>
                        <div class="gr gr_12">
                            <input type="button" name="submit" class="bt bt_prm" value="Submit" />
                        </div>
                    </div>
                </form>


                <div class="w_100 mt_2">
                    <div class="accordion">
                        <details>
                            <summary> view source code</summary>
                            <div class="accordion-content">
                                <DbkGist src="https://gist.github.com/estefanionsantos/0618d164839e60d9370149acfad5d961.js" />
                            </div>
                        </details>
                    </div>
                </div>

            </div>


            <div class="fold">
                <div class="mb_3">
                    <h1>Grid</h1>
                </div>
                <form>
                    <div class="row">
                        <div class="gr gr_lg_6 gr_12 gr_field">
                            <input type="text" name="first_name" placeholder="First Name" />
                        </div>
                        <div class="gr gr_lg_6 gr_12 gr_field">
                            <input type="text" name="last_name" placeholder="Last Name" />
                        </div>
                        <div class="gr gr_12">
                            <input type="button" name="submit" class="bt bt_prm fl_r" value="Submit" />
                        </div>
                    </div>
                </form>

                <div class="w_100 mt_2">
                    <div class="accordion">
                        <details>
                            <summary> View source code</summary>
                            <div class="accordion-content">
                                <DbkGist src="https://gist.github.com/estefanionsantos/1aa48d516dd0270519d238d3366351ca.js" />
                            </div>
                        </details>
                    </div>
                </div>

            </div>

            <div class="fold">
                <div class="mb_3">
                    <h1>layout</h1>
                </div>
                <form>
                    <div class="row">
                        <div class="gr gr_lg_6 gr_12 gr_field">
                            <label for="first_name">First Name:</label>
                            <input type="text" id="first_name" name="first_name" />
                        </div>
                        <div class="gr gr_lg_6 gr_12 gr_field">
                            <label for="last_name">Last Name:</label>
                            <input type="text" id="last_name" name="last_name" />
                        </div>

                        <div class="gr gr_12 gr_field">
                            <label for="address">Address:</label>
                            <input type="text" id="address" name="address" />
                        </div>
                        <div class="gr gr_lg_4 gr_12 gr_field">
                            <label for="city">City:</label>
                            <input type="text" id="city" name="city" />
                        </div>
                        <div class="gr gr_lg_4 gr_12 gr_field">
                            <label for="state">State:</label>
                            <select id="state" name="state">
                                <option value="choose">choose</option>    
                                <option value="rs">RS</option>    
                                <option value="rj">RJ</option>    
                                <option value="sp">SP</option>    
                            </select>
                        </div>
                        <div class="gr gr_lg_4 gr_12 gr_field">
                            <label for="zip">Zip:</label>
                            <input type="text" id="zip" name="zip" />
                        </div>

                        <div class="gr gr_12 gr_field">
                            <label for="deDbkGistion">DeDbkGistion:</label>
                            <textarea id="deDbkGistion" name="deDbkGistion" rows="8" cols="30"></textarea>
                        </div>

                        <div class="gr gr_12">
                            <input type="button" name="submit" class="bt bt_scn" value="Submit" />
                        </div>
                    </div>
                </form>


                <div class="w_100 mt_2">
                    <div class="accordion">
                        <details>
                            <summary> View source code</summary>
                            <div class="accordion-content">
                                <DbkGist src="https://gist.github.com/estefanionsantos/280550a80ebe319fe4f6119cf4e3fff9.js" />
                            </div>
                        </details>
                    </div>
                </div>

            </div>

            <div class="fold">
                <div class="mb_3">
                    <h1>check</h1>
                </div>

                <div class="row_flex">
                    <div class="gr_flex">
                        <ul class="lt_v">
                            <li>
                                <input type="checkbox" id="c1" name="lorem" value="lorem" checked /> 
                                <label for="c1">lorem</label>
                            </li>
                            <li>
                                <input type="checkbox" id="c2" name="ipsum" value="ipsum" /> 
                                <label for="c2">ipsum</label>
                            </li>
                            <li>
                                <input type="checkbox" id="c3" name="dolor" value="dolor" /> 
                                <label for="c3">dolor</label>
                            </li>
                        </ul>
                    </div>

                    <div class="gr_flex">
                        <ul class="lt_v lt_high">
                            <li>
                                <input type="checkbox" id="c4" name="sit" value="sit" checked  /> 
                                <label for="c4">sit</label>
                            </li>
                            <li>
                                <input type="checkbox" id="c5" name="amet" value="amet" /> 
                                <label for="c5">amet</label>
                            </li>
                            <li>
                                <input type="checkbox" id="c6" name="cursus" value="cursus" /> 
                                <label for="c6">cursus</label>
                            </li>
                        </ul>
                    </div>

                    <div class="gr_flex">
                        <ul class="lt_v lt_mid">
                            <li>
                                <input type="checkbox" id="c7" name="aliquam" value="aliquam" checked /> 
                                <label for="c7">aliquam</label>
                            </li>
                            <li>
                                <input type="checkbox" id="c8" name="tincidunt" value="tincidunt" /> 
                                <label for="c8">tincidunt</label>
                            </li>
                            <li>
                                <input type="checkbox" id="c9" name="ligula" value="ligula"  /> 
                                <label for="c9">ligula</label>
                            </li>
                        </ul>
                    </div>

                    <div class="gr_flex">
                        <ul class="lt_v lt_low">
                            <li>
                                <input type="checkbox" id="c10" name="nulla" value="nulla" checked /> 
                                <label for="c10">nulla</label>
                            </li>
                            <li>
                                <input type="checkbox" id="c11" name="proin" value="proin" /> 
                                <label for="c11">proin</label>
                            </li>
                            <li>
                                <input type="checkbox" id="c12" name="aliquam" value="aliquam" /> 
                                <label for="c12">aliquam</label>
                            </li>
                        </ul>
                    </div>
                </div>

                <div class="gr_flex">
                    <div class="accordion mt_4">
                        <details>
                            <summary> View source code</summary>
                            <div class="accordion-content">
                                <DbkGist src="https://gist.github.com/estefanionsantos/992d1ef58b342cb50d410d7064268aa0.js" />
                            </div>
                        </details>
                    </div>
                </div>

            </div>




            <div class="fold">
                <div class="mb_3">
                    <h1>Radio</h1>
                </div>

                <div class="row">
                    <div class="gr gr_12 gr_field">
                        <ul class="lt_v">
                            <li>
                                <input type="radio" id="r1" name="radio" value="1" /> 
                                <label for="r1">Lorem</label>
                            </li>
                            <li>
                                <input type="radio" id="r2" name="radio" value="2" /> 
                                <label for="r2">ipsum</label>
                            </li>
                            <li>
                                <input type="radio" id="r3" name="radio" value="3" /> 
                                <label for="r3">dolor</label>
                            </li>
                        </ul>    
                    </div>
                </div>


                <div class="w_100 mt_2">
                    <div class="accordion">
                        <details>
                            <summary> View source code</summary>
                            <div class="accordion-content">
                                <DbkGist src="https://gist.github.com/estefanionsantos/d3111d22d76ab47ab9036d3ac1b8d62f.js" />
                            </div>
                        </details>
                    </div>
                </div>
            </div>

            <div class="fold">
                <div class="mb_3">
                    <h1>Select</h1>
                </div>

                <div class="row_flex">
                    <div class="gr_flex_2 gr_field">
                        Default:
                        <select>
                            <option value="1">lorem</option>
                            <option value="2">ipsum</option>
                            <option value="3">dolor</option>
                            <option value="4">sit</option>
                        </select>
                    </div>

                    <div class="gr_flex_2 gr_field">
                        Multiple:
                        <select multiple>
                            <option value="1">lorem</option>
                            <option value="2">ipsum</option>
                            <option value="3">dolor</option>
                            <option value="4">sit</option>
                        </select>
                    </div>
                </div>


                <div class="w_100 mt_2">
                    <div class="accordion">
                        <details>
                            <summary> View source code</summary>
                            <div class="accordion-content">
                                <DbkGist src="https://gist.github.com/estefanionsantos/55b40cc673725eaa79cf1030cb0ab242.js" />
                            </div>
                        </details>
                    </div>
                </div>
            </div>

        </div>


</main>

</template>
<script setup>
import DbkEssentialSubMenu from '@/components/menu/essential/DbkEssentialSubMenu.vue'
</script>
