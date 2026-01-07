<template>
  <div class="row white heads">
    <ChatHead 
      v-for="head in heads" 
      :key="head" 
      :head="head" 
      :message="getMessage(head.id)"/>
    </div>
</template>

<script>
import { inject } from 'vue'
import ChatHead from './ChatHead.vue'

export default {
  components: { ChatHead },
  props: {
    heads: Array
  },
  setup(){
    const allMessages = inject('allMessages');

    const getMessage = id => {
      try{
        const m = allMessages[id];
        return m[m.length - 1]
      }catch(_){
        return {}
      }
    }

    return {
     getMessage
    }
  }
}
</script>

<style scoped>
.heads{
  margin:4px;
  margin-top: 10px;
  border-radius: .3em;
  box-shadow: 0 0 5px 1px #ececec;
  border-radius: .3em;
}
</style>