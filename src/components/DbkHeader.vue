<template>
    <header class="bg_prm">
        <div class="container">
            <input type="checkbox" id="mn_h_bt" />
            <label for="mn_h_bt" class="tx_lgt">&#9776;</label>
            <nav class="mn_h mn_prm">
                <ul>
                    <li><RouterLink to="/">Dobok CSS</RouterLink></li>
                    <li>
                        <a href="#">Essential</a>
                        <ul>
                            <li><RouterLink to="/essential/menu">Menu</RouterLink></li>
                            <li><RouterLink to="/essential/layout">Layout</RouterLink></li>
                            <li><RouterLink to="/essential/forms">Form</RouterLink></li>
                            <li><RouterLink to="/essential/tables">Table</RouterLink></li>
                        </ul>
                    </li>
                    <li>
                        <a href="https://github.com/dobokcss/dobokcss" target="_blank" rel="noopener">Github</a>
                    </li>
                </ul>
            </nav>
        </div>
    </header>
</template>

