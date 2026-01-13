<template>
  <div class="page-container">
    <div class="ui-layer">
      <h1>My Nuxt 3D App</h1>
      <p>This text is a regular HTML layer on top of the 3D scene.</p>
    </div>
    
    <div class="canvas-container">
      <The3DCube />
    </div>
  </div>
</template>

<style scoped>
.page-container {
  position: relative;
  width: 100vw;
  height: 100vh;
  background-color: #000;
}

/* This layer sits on top of the 3D canvas for buttons, text, etc. */
.ui-layer {
  position: absolute;
  top: 0;
  left: 0;
  z-index: 10; /* Ensure it's above the canvas */
  padding: 2rem;
  color: white;
  pointer-events: none; /* Let clicks pass through to the 3D scene */
}

/* If you have interactive buttons, re-enable pointer-events for them */
.ui-layer button {
  pointer-events: auto;
}

/* The container for the 3D canvas */
.canvas-container {
  width: 100%;
  height: 100%;
}
</style>