<template>
  <div
    class="chat-message white-text blue"
    :class="[color, align]"
    :style="{
      width: '80%', 
      borderRadius: '.5em',
      ...messageStyle
    }">
      <span class="message" v-if="type == 'text'">{{ message[2] }} &nbsp;</span>
      <div class="chat-img-container valign-wrapper" v-else-if="type == 'image'">
        <img class="chat-img" :src="(message[2].startsWith('blob')) ? message[2] :`http://localhost:8000/storage/images/${message[2]}`">
      </div>
  </div>
</template>

<script>
import { toRef, inject, ref } from 'vue'

export default {
  props: {
    message: Array
  },
  setup(props){
    const userId = inject('userId');
    const message = toRef(props, 'message');
    const type = message.value[1];
    const color = ref('');
    const align = ref('');
    const messageStyle = ref({});
    
    if(message.value[0] == userId.value) {
      color.value = 'lighten-1'
      align.value = 'right';
      messageStyle.value = { borderBottomRightRadius: '0' };
    }else{
      color.value = 'lighten-2';
      align.value = 'left';
      messageStyle.value = { borderBottomLeftRadius: '0' };
    }

    return {
      color, align, messageStyle, type
    }
  }
}
</script>

<style lang="scss" scoped>
.chat-message{
  margin-bottom: 20px;
  padding: 5px 10px;
}
.message{
  width: 80%;
}
.chat-img-container{
  min-height: 400px;
}
.chat-img{
  width: 80%;
  margin-left: 10%;
}
</style>