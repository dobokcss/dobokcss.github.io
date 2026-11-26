<template>
    <div class="container">
        <div class="fold mt_3">
            <div class="row">
                <div class="gr gr_12">
                    <h1 class="mb_3">Tables</h1>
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
                <h1>border</h1>
                <table class="tb tb_border">
                    <thead>
                        <tr>
                            <th>#</th>
                            <th>Name</th>
                            <th>Occupation</th>
                            <th>User</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>1</td>
                            <td>John</td>
                            <td>Engineer</td>
                            <td>@john</td>
                        </tr>
                        <tr>
                            <td>2</td>
                            <td>Mary</td>
                            <td>Doctor</td>
                            <td>@mary</td>
                        </tr>
                        <tr>
                            <td>3</td>
                            <td>Joseph</td>
                            <td>dentist</td>
                            <td>@Joseph</td>
                        </tr>
                    </tbody>
                </table>

                <div class="w_100 mt_2">
                    <div class="accordion">
                        <details>
                            <summary> View source code</summary>
                            <div class="accordion-content">
                                <DbkGist src="https://gist.github.com/estefanionsantos/00ee4837b0bc1afb77e5cb7abbcf608b.js" />
                            </div>
                        </details>
                    </div>
                </div>
            </div>

            <div class="fold">
                <h1>Fill</h1>
                <table class="tb tb_fill">
                    <thead>
                        <tr>
                            <th>#</th>
                            <th>Name</th>
                            <th>Occupation</th>
                            <th>User</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>1</td>
                            <td>John</td>
                            <td>Engineer</td>
                            <td>@john</td>
                        </tr>
                        <tr>
                            <td>2</td>
                            <td>Mary</td>
                            <td>Doctor</td>
                            <td>@mary</td>
                        </tr>
                        <tr>
                            <td>3</td>
                            <td>Joseph</td>
                            <td>dentist</td>
                            <td>@Joseph</td>
                        </tr>
                    </tbody>
                </table>

                <div class="w_100 mt_2">
                    <div class="accordion">
                        <details>
                            <summary> View source code</summary>
                            <div class="accordion-content">
                                <DbkGist src="https://gist.github.com/estefanionsantos/aa5c57167f91cb311b0a1ab1fa64429c.js" />
                            </div>
                        </details>
                    </div>
                </div>
            </div>

            <div class="fold">
                <h1>hover</h1>
                <table class="tb tb_hv">
                    <thead>
                        <tr>
                            <th>#</th>
                            <th>Name</th>
                            <th>Occupation</th>
                            <th>User</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>1</td>
                            <td>John</td>
                            <td>Engineer</td>
                            <td>@john</td>
                        </tr>
                        <tr>
                            <td>2</td>
                            <td>Mary</td>
                            <td>Doctor</td>
                            <td>@mary</td>
                        </tr>
                        <tr>
                            <td>3</td>
                            <td>Joseph</td>
                            <td>dentist</td>
                            <td>@Joseph</td>
                        </tr>
                    </tbody>
                </table>

                <div class="w_100 mt_2">
                    <div class="accordion">
                        <details>
                            <summary> View source code</summary>
                            <div class="accordion-content">
                                <DbkGist src="https://gist.github.com/estefanionsantos/e4bca1598d63c4b325dc809c1da885ef.js" />
                            </div>
                        </details>
                    </div>
                </div>
            </div>

            <div class="fold">
                <h1>Striped</h1>
                <table class="tb tb_striped">
                    <thead>
                        <tr>
                            <th>#</th>
                            <th>Name</th>
                            <th>Occupation</th>
                            <th>User</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>1</td>
                            <td>John</td>
                            <td>Engineer</td>
                            <td>@john</td>
                        </tr>
                        <tr>
                            <td>2</td>
                            <td>Mary</td>
                            <td>Doctor</td>
                            <td>@mary</td>
                        </tr>
                        <tr>
                            <td>3</td>
                            <td>Joseph</td>
                            <td>dentist</td>
                            <td>@Joseph</td>
                        </tr>
                    </tbody>
                </table>

                <div class="w_100 mt_2">
                    <div class="accordion">
                        <details>
                            <summary> View source code</summary>
                            <div class="accordion-content">
                                <DbkGist src="https://gist.github.com/estefanionsantos/5d6ae3566e6043801071466f03c6170c.js" />
                            </div>
                        </details>
                    </div>
                </div>
            </div>


            <div class="fold">
                <h1>Stack</h1>
                <table class="tb tb_border tb_stack">
                    <thead>
                        <tr>
                            <th>#</th>
                            <th>Name</th>
                            <th>Occupation</th>
                            <th>User</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td colname="Id">1</td>
                            <td colname="Name">John</td>
                            <td colname="Occupation">Engineer</td>
                            <td colname="User">@john</td>
                        </tr>
                        <tr>
                            <td colname="Id">2</td>
                            <td colname="Name">Mary</td>
                            <td colname="Occupation">Doctor</td>
                            <td colname="User">@mary</td>
                        </tr>
                        <tr>
                            <td colname="Id">3</td>
                            <td colname="Name">Joseph</td>
                            <td colname="Occupation">dentist</td>
                            <td colname="User">@Joseph</td>
                        </tr>
                    </tbody>
                </table>

                <div class="w_100 mt_2">
                    <div class="accordion">
                        <details>
                            <summary> View source code</summary>
                            <div class="accordion-content">
                                <DbkGist src="https://gist.github.com/estefanionsantos/e677371f4ef03cb13981d270a08cf858.js" />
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
