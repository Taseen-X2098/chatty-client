<template>
  <Navbar/>
  <div class="row root">
    <div class="col s3 side">
      <Sidebar :handler="setCurrentPage" :currentPage="currentPage"/>
    </div>
    <div class="col s9">
      <Profile :user="user" v-show="currentPage == 'profile'"/>
      <Chats :mate="personToChat" :chatRoom="chatRoomId" v-show="currentPage == 'chats'"/>
      <Friends v-show="currentPage == 'friends'"/>
      <Requests v-show="currentPage == 'requests'"/>
      <Search v-show="currentPage == 'search'"/>
    </div>
  </div>
</template>

<script>
import axios from 'axios';
import { provide, ref, toRefs } from 'vue';

import getEcho from './composables/getEcho';
import getUser from './composables/getUser';

import Sidebar from './components/ui/Sidebar.vue';
import Navbar from './components/ui/Navbar.vue';
import Profile from './components/pages/profile/Profile.vue';
import Chats from './components/pages/Chats/Chats.vue';
import Requests from './components/pages/Requests/Requests.vue';
import Search from './components/pages/Search/Search.vue';
import Friends from './components/pages/Friends/Friends.vue';

export default {
  name: 'App',
  components: { Profile, Sidebar, Navbar, Chats, Requests, Search, Friends },
  setup() {
    const user = getUser();
    const { friends, id: userId } = toRefs(user);

    const Echo = getEcho(); 
    const personToChat = ref(0);
    const chatRoomId = ref(0);

    const currentPage = ref('chats');
    const setCurrentPage = name => currentPage.value = name;

    const chat = (user_id, chatRoom) => {
      console.log(user_id, chatRoom);

      currentPage.value = 'chats';
      personToChat.value = +user_id;
      chatRoomId.value = +chatRoom;
    }

    provide('user', user);
    provide('userId', userId)
    provide('friends', friends);
    provide('personToChat', personToChat);

    provide('chat', chat);

    provide('Echo', Echo);
    provide('axios', axios);
    
    return {
      user, setCurrentPage, currentPage, personToChat, chatRoomId
    }
  }
}
</script>

<style lang="scss">
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  color: #2c3e50;
}

.row.root {
  margin: 0;
  margin-top: 64px;
  & > .col {
    padding: 0;
  }
}
</style>
