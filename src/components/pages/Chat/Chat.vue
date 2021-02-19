<template>
  <ChatNav :chat="chat"/>
  <ChatBox ref="chatBoxComponent" :shouldScrollOnUpdate="shouldScrollOnUpdate"/>
  <ChatBottomBar/>
</template>

<script>
import { ref, inject, provide } from 'vue'
import messageRef from '@/composables/messageRef';
import { addMessage, send, addSocketId, errMsg, whisper } from '@/composables/chatCallbacks';
import ChatNav from './ChatNav.vue'
import ChatBottomBar from './ChatBottomBar.vue'
import ChatBox from './ChatBox.vue'

export default {
  components: { ChatNav, ChatBottomBar, ChatBox },
  setup(){
    const axios = inject('axios');

    const userId = inject('userId');
    const Echo = inject('Echo');
    const chat = inject('chat');
    const mate = inject('mate');
    const chatRoom = inject('chatRoom');

    const chatBoxComponent = ref(null);
    const allMessages = inject('allMessages');
    const message = messageRef();
    const typing = ref(false);
    const setTyping = val => typing.value = val;
    const shouldScrollOnUpdate = ref(false);

    if(mate.value != 0){
      Echo.private(`chatroom.${chatRoom.value}`)
        .on('pusher:subscription_succeeded', () => addSocketId(axios, Echo))
        .on("pusher:subscription_error", errMsg)
        .listen('.chat', ({ sender_id, reciever_id, type, message }) => {
          shouldScrollOnUpdate.value = false;
          addMessage(allMessages, sender_id, reciever_id, type, message, userId.value)
        })
        .listenForWhisper('typing', setTyping);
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
       chat, mate, userId, typing, message, chatBoxComponent, shouldScrollOnUpdate
    }
  }
}
</script>

<style lang="scss" scoped>

</style>