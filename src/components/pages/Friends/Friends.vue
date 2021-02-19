<template>
  <section>
    <div class="row">
      <RequestsView v-for="friend in friends" :key="friend.id" :user="friend" :chatRoom="friend.friendship_id">
        <template #default="props">
          <button 
            @click="chat(props.user_id, props.chatRoom)"
            class="blue waves-effect waves-light btn z-depth-0">
            <i class="material-icons white-text">chat</i>
          </button>
        </template>
      </RequestsView>
     </div>
  </section>
</template>

<script>
import { inject, toRefs } from 'vue'
import RequestsView from '../Requests/RequestsView.vue';

export default {
  components: { RequestsView },
  name: 'Friends',
  setup(){
    const chat = inject('chat');
    const { friends } = toRefs(inject('user'));

    return { 
      friends, chat
    }
  }
}
</script>

<style lang="scss" scoped>
section{
  background: #f9f9f9;
  border-radius: .3em;
  padding: 10px;
  .row{
    padding: 0 20px;
  }
}

.btn{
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
