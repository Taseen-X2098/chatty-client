<template>
  <nav class="navbar-fixed nav-wrapper blue lighten-3 z-depth-0">
    <a class="left" @click="chat(0)">
      <i class="material-icons">keyboard_arrow_left</i>
    </a>
  </nav>
</template>

<script>
export default {
  props: {
    chat: Function
  }
}
</script>

<style lang="scss" scoped>
.navbar-fixed{
  position: fixed;
  top: 64px;
  left: 24.5%;
  &, a, a > i{
    max-height: 45px;
  }

  a{
    margin-left: 15px;
    cursor: pointer;
    i{
      line-height: 45px;    
    }
  }
}
</style>