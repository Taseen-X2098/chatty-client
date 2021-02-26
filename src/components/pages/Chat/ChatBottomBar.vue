<template>
  <div class="bottom-bar blue">
    <div class="row">
      
      <div class="col s2">
        <button class="btn white-text blue z-depth-0 modal-trigger" data-target="modal2">
          <i class="material-icons">image</i>
        </button>
      </div>

      <div class="col s8">
        <textarea class="browser-default white" v-model="message.content"></textarea>
      </div>
      
      <div class="col s2 send">
        <button class="btn white-text blue z-depth-0" @click="sendNow">
          <i class="material-icons">send</i>
        </button>
      </div>
    </div>
  </div>
</template>

<script>
import { inject } from 'vue';
export default {
  setup(){
    const send = inject('send');
    const message = inject('message');
    const setCurrentHead = inject('setCurrentHead');
    const personToChat = inject('personToChat');

    const sendNow = () => {
      console.log(personToChat.value);
      setCurrentHead(personToChat.value);
      send();
    }

    return {
      message, sendNow
    }
  }
}
</script>

<style lang="scss" scoped>
.bottom-bar{
  position: fixed;
  width: 75%;
  left: 25%;
  bottom: 0;
  height: 80px; 

  button{
    margin-top: 15px;
    margin-left: calc((100% - 40px) / 2);
    height: 50px;
    width: 50px;
    i{
      font-size: 1.5rem;
    }
  }

  .col.send > button{
    margin-left: 0;
  }

  .col.s8{
    padding: 15px;
    textarea{
      border-radius: .3em;
      height: 50px;
      width: 100%;
      border: none;
      padding: 10px;
      resize: none;
      &:focus{
        outline: none;
      }
    }
  }
}
</style>