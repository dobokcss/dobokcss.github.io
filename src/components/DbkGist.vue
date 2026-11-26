<template>
  <div ref="gistContainer" class="gist-wrapper"></div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const props = defineProps({
  src: { type: String, required: true }
})

const gistContainer = ref(null)

onMounted(() => {
  const jsonUrl = props.src.replace(/\.js$/, '.json')
  const callbackName = 'gist_cb_' + Math.random().toString(36).substring(2, 10)

  window[callbackName] = (data) => {
    if (data.stylesheet && !document.querySelector(`link[href="${data.stylesheet}"]`)) {
      const link = document.createElement('link')
      link.rel = 'stylesheet'
      link.href = data.stylesheet
      document.head.appendChild(link)
    }

    if (gistContainer.value && data.div) {
      gistContainer.value.innerHTML = data.div
    }

    delete window[callbackName]
  }

  const script = document.createElement('script')
  script.src = `${jsonUrl}?callback=${callbackName}`
  document.body.appendChild(script)
})
</script>

