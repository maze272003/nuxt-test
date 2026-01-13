<script setup lang="ts">
import { shallowRef, onMounted } from 'vue'

const cubeRef = shallowRef(null)

// Gamitin natin ang standard Vue animation loop para mas stable sa test
onMounted(() => {
  const animate = () => {
    if (cubeRef.value) {
      cubeRef.value.rotation.x += 0.01
      cubeRef.value.rotation.y += 0.01
    }
    requestAnimationFrame(animate)
  }
  animate()
})
</script>

<template>
  <div class="canvas-wrapper">
    <ClientOnly>
      <TresCanvas clear-color="#0f172a" shadows alpha>
        <TresPerspectiveCamera :position="[3, 3, 3]" :look-at="[0, 0, 0]" />
        
        <TresAmbientLight :intensity="1" />
        <TresPointLight :position="[5, 5, 5]" :intensity="1" />

        <TresMesh ref="cubeRef">
          <TresBoxGeometry :args="[1.5, 1.5, 1.5]" />
          <TresMeshBasicMaterial color="#00dc82" />
        </TresMesh>
      </TresCanvas>

      <template #fallback>
        <div class="loading-state">Initializing WebGL...</div>
      </template>
    </ClientOnly>
  </div>
</template>

<style scoped>
.canvas-wrapper {
  width: 100%;
  height: 500px; /* Bigyan natin ng fixed height para siguradong lilitaw */
  background: #000;
  position: relative;
}

.loading-state {
  color: white;
  padding: 20px;
}
</style>