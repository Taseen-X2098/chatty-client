<template>
  <section class="cont row">
    <header class="center">
      <h5>Friend Requests</h5>
    </header>
    <RequestsView v-for="request in requests" :key="Math.random()+''+request.id" :user="request">
      <RequestsButtons :user_id="user_id" #default="{ user_id }"/>
    </RequestsView>
  </section>
</template>

<script>
import { provide } from 'vue';
import axios from "axios";
import getFriendRequests from "@/composables/getFriendRequests";
import RequestsView from './RequestsView.vue';
import RequestsButtons from './RequestsButtons.vue'


export default {
  components: { RequestsButtons, RequestsView },
  name: 'Requests', 
  setup(){
    const requests = getFriendRequests();
    const clickHandler = (user_id, action) => {
      requests.value.splice(requests.value.findIndex(({ id }) => id == user_id), 1)
      if(action == 'accept') {
        axios.post('/accept-request', { friend_id: user_id })
      }else{
        axios.post('/cancel-request', { friend_id: user_id })
      }
    }

    provide('clickHandler', clickHandler);
    return {
      requests
    }
  }
}
</script>

<style lang="scss" scoped>
section{
  background: #f9f9f9;
  border-radius: .3em;
  padding: 10px;
}

header{
  background: white;
  padding: 7px;
}

.cont{
  padding-left: 10%;
  padding-right: 10%;
}
</style>