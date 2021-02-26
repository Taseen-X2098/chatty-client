<template>
  <section id="profile">

    <div class="top center">
      <div class="image-container circle valign-wrapper">
        <img :src="`http://localhost:8000/storage/profiles/${user['profilePicture']}`" class="materialboxed">
      </div>
        <h4 class="center">{{ user.name }}</h4>
        <a class="waves-effect waves-light btn modal-trigger blue" href="#modal1">Change profile picture</a>
        <RequestButton/>
    </div>

    <div class="friends">
      <h4 class="center head"><span>
        &nbsp;&nbsp;Friends
        <span class="badge blue white-text">&nbsp;{{ user.friends.length }}</span>&nbsp;&nbsp;
      </span></h4>
      
      <div class="row">
        <FriendCard v-for="friend in user.friends" :key="Date.now()+friend.id" :friend="friend"/>
      </div>
    </div>

    <ImageModal :id="'modal1'" :imageEndPoint="imageEndPoint" :defaultImageUrl="user.profilePicture"/>
  </section>
</template>

<script>
import { onMounted, provide } from 'vue';
import RequestButton from './RequestButton.vue';
import FriendCard from './FriendCard.vue';
import ImageModal from '../../ui/ImageModal.vue';

export default {
  name: 'Profile',
  components: { RequestButton, FriendCard, ImageModal },
  props: {
    user: Object
  },
  setup(props) {
    provide('profile', props.user);
    onMounted(() => window.M.Materialbox.init(document.querySelectorAll('.materialboxed')))

    const imageEndPoint = '/add-profile-picture';

    return {
      imageEndPoint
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

div.top, div.friends{
  background: white;
  margin-bottom: 10px;
  border-radius: .3em;
  padding: 7px;
  padding-top: 15px;
}

div.top button, a.modal-trigger{
  width: 100%;
  span{
    line-height: inherit;
    display: inline-block;
    transform: translateY(-2px);
  }
}

.image-container{
  margin-left: calc((100% - 300px) / 2);
  overflow: hidden;
  height: 300px;
  background: #f0f0f0;
  img, &{
    max-width: 300px;
  }
}

div.friends{
  padding: 20px;
  h4.head {
    margin-bottom: 50px;

    & > span {
      border-bottom: 3px solid black;
      padding-bottom: 3px;
    }
  }

  .badge {
    border-radius: 0.5em;
    float: none;
    display: inline-block;
    position: relative;
    top: -5px;
  }

  .card {
    max-height: 250px;

    .card-image{
      height: 170px;
      overflow: hidden;

      img {
        max-width: 100%;
        margin-top: 50%;
        transform: translateY(-50%);
      }
    }

    .card-content {
      height: 80px;
    } 
  }
}


@-moz-document url-prefix() {
  div.top button span{
    transform: translateY(-6px);
  }
}

</style>

