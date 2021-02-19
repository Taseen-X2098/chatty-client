<template>
  <section class="chats">
    <template v-if="mate == 0">
      <ChatHeads/>
    </template>
    <Chat v-else/>
  </section>
</template>

<script>
import { ref, inject, toRefs, provide, computed } from 'vue'
import getMessages from '@/composables/getMessages';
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
    const id = inject('userId');
    const allMessages = getMessages(id);
    const currentHead = ref('');
    const currentMessages = computed(() => allMessages[currentHead.value])
    const setCurrentHead = head => currentHead.value = head;

    provide('allMessages', allMessages);
    provide('mate', mate);
    provide('chatRoom', chatRoom);
    provide('setCurrentHead', setCurrentHead);
    provide('currentMessages', currentMessages);

    return {
      currentHead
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