<template>
  <div class="col s12 panel-col">
    <div class="panel row" @click="chatNow(head.id, head.chatRoom)">

      <a :href="`http://localhost:8000/profile/${head.id}`" target="_blank" class="col s2">
        <div class="image-container circle valign-wrapper">
          <img :src="`http://localhost:8000/storage/profiles/${head.profile_picture}`" class="responsive-img">
        </div>
      </a>
      
      <div class="content col s10">
        <h5> {{ head.name }} </h5>
        <p class="truncate black-text"> {{ text }} </p>
      </div>
    </div>
  </div>
  <div class="divider col s12"></div>
</template>

<script>
import { inject, ref, toRefs } from 'vue'
export default {
  props: {
    message: Object,
    head: Object
  },
  setup(props){
    const userId = inject('userId');
    const text = ref('');
    const { message } = toRefs(props)
    const friends = inject('friends');

    const chat = inject('chat')
    const setCurrentHead = inject('setCurrentHead');
    
    if(message.value[1] == 'text') {
      text.value = message.value[2]
    }else if(message.value[1] == 'image') {
      let user;
      if(message.value[0] == userId.value){
        user = 'You';
      }else{
        user = friends.value.find(friend => friend.id == message.value[0]).name;
      }
      text.value = `${user} sent an image`
    }

    const chatNow = (id, room) => {
      chat(id, room)
      setCurrentHead(id)
    }

    return {
      text, chatNow
    }
  }
}
</script>

<style lang="scss" scoped>
.panel-col:hover{
  background: #fcfcfc;
}

.panel{
  padding: 10px;
  max-height: 65px;
  cursor: pointer;
  .image-container{
    overflow: hidden;
    height: 65px;
    width: 65px;
    background: #f0f0f0;
    img{
      max-height: 65px;
    }
  }
  .content, .img-container{
    display: inline-block;
  }
  .content{
    h5{
      margin-top: 0;
    }
  }
}

</style>