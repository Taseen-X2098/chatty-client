<template>
  <div
    class="chat-message white-text blue"
    :class="[color, align]"
    :style="{
      width: '80%', 
      borderRadius: '.5em',
      ...messageStyle
    }">
      <span class="message">{{ message[2] }} &nbsp;</span>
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
      color, align, messageStyle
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
</style>