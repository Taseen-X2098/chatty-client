<template>
  <ChatNav :chat="chat"/>
  <ChatBox :shouldScrollOnUpdate="shouldScrollOnUpdate"/>
  <ChatBottomBar/>
  <ImageModal :id="'modal2'" :imageEndPoint="imageEndPoint" :optFunction="optFunction"/>
</template>

<script>
import { ref, inject, provide, computed } from 'vue'
import messageRef from '@/composables/messageRef';
import { addMessage, send, addSocketId, errMsg, whisper } from '@/composables/chatCallbacks';
import ChatNav from './ChatNav.vue'
import ChatBottomBar from './ChatBottomBar.vue'
import ChatBox from './ChatBox.vue'
import ImageModal from '../../ui/ImageModal.vue';

export default {
  components: { ChatNav, ChatBottomBar, ChatBox, ImageModal },
  setup(){
    const axios = inject('axios');

    const userId = inject('userId');
    const Echo = inject('Echo');
    const chat = inject('chat');
    const mate = inject('mate');
    const chatRoom = inject('chatRoom');

    const imageEndPoint = computed(() => {
      return {
        url: '/chat-image',
        reciever_id: mate.value
      };
    });

    const allMessages = inject('allMessages');
    const message = messageRef();
    const typing = ref(false);
    const setTyping = val => typing.value = val;
    const shouldScrollOnUpdate = ref(false);

    if(mate.value != 0){
      Echo.private(`chatroom.${chatRoom.value}`)
        .on('pusher:subscription_succeeded', () => addSocketId(axios, Echo))
        .on("pusher:subscription_error", errMsg)
        .listen('.chat', () => shouldScrollOnUpdate.value = false)
        .listenForWhisper('typing', setTyping);
    }

    const optFunction = (src, modal) => {
      addMessage(allMessages, userId.value, mate.value, 'image', src);
      modal.close()
    }

    provide('send', () => {
      send(allMessages, message, { userId: userId.value, axios, to: mate.value })
      shouldScrollOnUpdate.value = true;
    });

    provide('whisper', () => whisper(Echo, message));
    provide('message', message);
    provide('typing', typing);
    provide('setTyping', setTyping);

    return {
       chat, mate, userId, typing, message, shouldScrollOnUpdate,
       imageEndPoint, optFunction
    }
  }
}
</script>

<style lang="scss" scoped>

</style>