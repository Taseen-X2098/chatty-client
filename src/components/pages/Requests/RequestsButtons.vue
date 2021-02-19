<template>
  <button 
    @click="clickHandler(user_id, 'accept')"
    class="btn one waves-effect blue z-depth-0">
    <i class="material-icons"> add </i>
  </button>
  <button 
    @click="clickHandler(user_id, 'reject')"
    class="btn two waves-effect red z-depth-0">
    <i class="material-icons"> delete </i>
  </button>
</template>

<script>
import { inject } from 'vue'
export default {
  name: 'RequestsButtons',
  props: {
    user_id: Number
  },
  setup() {
    const clickHandler = inject('clickHandler');
    return {
      clickHandler
    }
  }
}
</script>

<style lang="scss" scoped>
.btn{
  position: absolute;
  &.one{
    right: 15px;
  }
  &.two{
    right: 85px;
  }
  border-radius: .3em;
  &:hover{
    box-shadow: 
          0 1px 1px -2px rgb(0 0 0 / 12%), 
          0 1px 1px 0 rgb(0 0 0 / 15%) !important;
    transition: all 0.2s;
    transform: scale(1.005);
  }
}
</style>