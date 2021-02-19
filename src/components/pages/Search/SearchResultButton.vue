<template>
  <button 
    @click.prevent.capture="data.clickHandler"
    class="btn-small waves-effect search-result-btn z-depth-0"
    :class="data.color">
    <i class="material-icons"> {{ data.icon }} </i>
  </button>
</template>

<script>
import axios from "axios";
import { computed, toRefs, inject } from 'vue';

export default {
  props: {
    friendship: String, 
    id: Number
  },
  setup(props) {
    const { authenticated } = inject('user');
    const { friendship, id } = toRefs(props);

    const data = computed(() => {
      
      if(!authenticated || friendship.value == undefined){
        return {
          clickHandler: () => {
            axios.post('/add-friend', { friend_id: id.value});
          },
          icon: 'add',
          color: 'blue'
        }
      }else if(authenticated && friendship.value  == 'accepted') {
        return {
          clickHandler: () => axios.post('/remove-friend', { friend_id: id.value}),
          icon: 'delete',
          color: 'red'
        }
      }else if(authenticated && friendship.value == 'pending'){
        return {
          clickHandler: () => axios.post('/cancel-request', { friend_id: id.value}),
          icon: 'close',
          color: 'orange'
        }
      }

      return {}
    });

    return {
      data
    }
  }
}
</script>

<style lang="scss" scoped>
.search-result-btn{
  position: absolute;
  right: 15px;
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