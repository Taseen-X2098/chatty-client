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
import { computed, inject } from 'vue'
import ChatHead from './ChatHead.vue'

export default {
  components: { ChatHead },
  setup(){
    const allMessages = inject('allMessages');
    const friends = inject('friends');

    const heads = computed(() => {
      return Object.keys(allMessages).map(val => {
        const { name = '', profile_picture = '', friendship_id = 0 } = friends.value.find(friend => friend.id == +val);

        return {
          id: val,
          name,
          profile_picture,
          chatRoom: friendship_id
        }
      });
    });

    const getMessage = id => {
      const m = allMessages[id]
      return m[m.length - 1]
    }

    return {
      heads, allMessages, getMessage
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