<template>
  <section class="chats">
    <template v-if="mate == 0">
      <ChatHeads :heads="heads"/>
    </template>
    <Chat v-else/>
  </section>
</template>

<script>
import { ref, inject, toRefs, provide, computed, watch, watchEffect } from 'vue'
import getMessages from '@/composables/getMessages';
import { addMessage, addSocketId } from '@/composables/chatCallbacks';
import Chat from '../Chat/Chat.vue';
import ChatHeads from './ChatHeads.vue';

export default {
  components: { Chat, ChatHeads },
  props: {
    mate: Number,
    chatRoom: Number
  },
  setup(props) {
    const { mate, chatRoom } = toRefs(props);

    const axios = inject('axios');
    const Echo = inject('Echo');

    const id = inject('userId');
    const allMessages = getMessages(id);
    const currentHead = ref('');
    const currentMessages = computed(() => allMessages[currentHead.value])
    const setCurrentHead = head => currentHead.value = head;

    const friends = inject('friends');

    const heads = computed(() => {
      return Object.keys(allMessages).map(val => {
        try{
          const { name = '', profile_picture = '', friendship_id = 0 } = friends.value.find(friend => friend.id == +val);

          return {
            id: val,
            name,
            profile_picture,
            chatRoom: friendship_id
          }
        }catch(_){
          return {};
        }
      }).filter(item => item.id !== undefined);
    });

    // setInterval(() => {
    //   console.log(heads);
    // }, 10000)

    watch(friends, () => {
      friends.value.forEach(friend => {
        Echo.private(`chatroom.${friend.friendship_id}`)
          .on('pusher:subscription_succeeded', () => addSocketId(axios, Echo))
          .listen('.chat', ({ sender_id, reciever_id, type, message }) => {
            addMessage(allMessages, sender_id, reciever_id, type, message, id.value)
          })
      })
    })
    
    provide('allMessages', allMessages);
    provide('mate', mate);
    provide('chatRoom', chatRoom);
    provide('setCurrentHead', setCurrentHead);
    provide('currentMessages', currentMessages);

    return {
      currentHead, heads, console
    }
  }
}
</script>

<style scoped>
section.chats{
  background: #f9f9f9;
  border-radius: .3em;
}

</style>