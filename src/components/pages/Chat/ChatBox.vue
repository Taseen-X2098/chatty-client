<template>
  <div class="chat-box" ref="chatBox">
    <template v-for="message in currentMessages" :key="`${message[0]}_${performance.now()}`">
      <ChatMessage :message="message"/>
    </template>
  </div>
</template>

<script>
import { inject, onMounted, onUpdated, ref } from 'vue'
import ChatMessage from './ChatMessage.vue';

export default {
  components: { ChatMessage },
  props: {
    shouldScrollOnUpdate: Boolean
  },
  setup(props){
    const chatBox = ref(null);
    const currentMessages = inject('currentMessages');
    const scrollToBottom = () => chatBox.value.scrollTop = chatBox.value.scrollHeight;

    onMounted(scrollToBottom)
    onUpdated(() => {
      if(props.shouldScrollOnUpdate) {
        scrollToBottom()
      }
    })

    return {
      chatBox, currentMessages, performance, scrollToBottom
    }
  }
}
</script>

<style lang="scss" scoped>
.chat-box{
  margin-top: 45px;
  padding-top: 10px;
  width: 100%; 
  height: 72vh;
  background: #fff;
  padding: 10px;
  overflow-y: auto;
}
</style>