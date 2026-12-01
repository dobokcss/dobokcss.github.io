<template>

  <dialog 
    ref="modalRef" 
    class="dialog js_modal_example1"
    @close="closeDialogButtons"
    @click="clickOutside"
  >
    <!-- Um container interno garante que cliques dentro do conteúdo não fechem o modal -->
    <div class="dialog_content">
      <div class="dialog_header">
        <button type="button" class="bt bt_lgt fl_r" @click="closeDialogButtons">X</button>
        <h1>Title Modal</h1>
      </div>

      <div class="dialog_body">
        <p>
          aliquam tincidunt ligula nulla, tincidunt laoreet <br />
          risus laoreet in. sed a mi magna. aenean neque ligula, <br />
          venenatis a metus id, sollicitudin dignissim elit. <br />
          donec egestas purus id pulvinar condimentum.
        </p>
      </div>

      <div class="dialog_footer">
        <button type="button" class="bt bt_ntl" @click="closeDialogButtons">Close</button>
        <button type="button" class="bt bt_info">Save</button>
      </div>
    </div>
  </dialog>

    <div class="container">
        <div class="fold mt_1 mb_3">
            <div class="row">
                <div class="gr gr_9">
                    <h1 class="mb_3">Dialog</h1>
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
                <p>
                    A modern component built on the native <code class="bg_soft px_1">&lt;dialog&gt;</code> element with built-in accessibility and <code class="bg_soft px_1">::backdrop</code> support—plus lightweight <code class="bg_soft px_1">.manual_*</code> utilities for custom overlays—replacing the old Modal component.
                </p>
            </div>
            <div class="fold">
                <div class="w_100 bg_soft mb_4 p_3">
                <div class="w_100 h_4"></div>
                <div class="dialog js_modal_example1">
                    <div class="dialog_content">
                        <div class="dialog_header">
                            <button type="button" class="bt bt_lgt fl_r">X</button>
                            <h1>Title Modal</h1>
                        </div>

                        <div class="dialog_body">
                            <p>
                                aliquam tincidunt ligula nulla, tincidunt laoreet <br />
                                risus laoreet in. sed a mi magna. aenean neque ligula, <br />
                                venenatis a metus id, sollicitudin dignissim elit. <br />
                                donec egestas purus id pulvinar condimentum.
                            </p>
                        </div>

                        <div class="dialog_footer">
                            <button type="button" class="bt bt_ntl">Close</button>
                            <button type="button" class="bt bt_info">Save</button>
                        </div>
                    </div>
                </div>


                <div class="w_100 h_5"></div>

                </div>

            <div class="accordion mt_2">
                <details>
                    <summary> View source code</summary>
                    <div class="accordion-content">
                        <DbkGist src="https://gist.github.com/estefanionsantos/9911b99264536ab4d1c4d1be65dbb3ab.js" />
                    </div>
                </details>
            </div>

            </div>

            <div class="fold">
            <p class="mb_2">
                Open a dialog by clicking the button below. It leverages the native 
                <code class="bg_soft px_1">showModal()</code> API for true modal 
                behavior and built-in backdrop support.
            </p>
            <p class="mb_2">
                <button class="bt bt_info" @click="isModalOpen = true">Open demonstration dialog</button>
            </p>
            <div class="accordion mt_2">
                <details>
                    <summary> View source code</summary>
                    <div class="accordion-content">
                        <DbkGist src="https://gist.github.com/estefanionsantos/4dc9d1a6dcd597b8e0eda46c8c1bcf82.js" />
                    </div>
                </details>
            </div>
            </div>


        </div>
    </main>
</template>

<script setup>
import { ref, watch, onMounted, onUnmounted } from 'vue'
import DbkComponentsSubMenu from '@/components/menu/components/DbkComponentsSubMenu.vue'

const isModalOpen = ref(false);
const modalRef = ref(null);

watch(isModalOpen, (newValue) => {
  if (newValue) {
    modalRef.value?.showModal();
  } else {
    modalRef.value?.close();
  }
});


// Função para fechar o modal
const closeDialogButtons = () => {
  isModalOpen.value = false;
};

// Fecha se o clique ocorrer diretamente no fundo escuro (::backdrop)
const clickOutside = (event) => {
  if (event.target === modalRef.value) {
    closeDialogButtons();
  }
};

</script>

