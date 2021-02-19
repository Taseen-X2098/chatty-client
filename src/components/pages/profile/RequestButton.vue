<template>
  <button 
    v-if="text"
    @click="clickHandler"
    class="btn waves-effect blue">
    <i class="material-icons"> {{ icon }} </i>&nbsp;&nbsp;
    <span> {{ text }} </span>
  </button>
</template>

<script>
import axios from 'axios';
import { computed, inject } from 'vue'

export default {
  name: 'RequestButton',
  inheritAttrs: false,
  setup() {
    const { authenticated, self, friendship, id } = inject('profile');

    const { clickHandler, icon, text } = computed(() => {
      if(!authenticated || (!self && friendship == undefined)){
        return {
          clickHandler: () => axios.post('/add-friend', { friend_id: id}),
          icon: 'add',
          text: 'Add friend'
        }
      }else if(authenticated && friendship == 'accepted') {
        return {
          clickHandler: () => axios.post('/remove-friend', { friend_id: id}),
          icon: 'delete',
          text: 'Remove Friend'
        }
      }else if(authenticated && friendship == 'pending'){
        return {
          clickHandler: () => axios.post('/cancel-request', { friend_id: id}),
          icon: 'close',
          text: 'Cancel Request'
        }
      }

      return {};
    });

    return {
      clickHandler, icon, text
    }
  }
}
</script>

<style>

</style>