<template>
  <div class="col s12">
      <div class="card row">
        <a :href="`/profile/${user.id}`" class="black-text">
          <div class="card-image col s3 valign-wrapper">
            <img :src="`storage/profiles/${user.profile_picture}`">
          </div>
        </a>
        <div class="card-content col s9">
          <a :href="`/profile/${user.id}`" class="black-text">
            <span class="card-title"> {{ user.name }} </span>
          </a>
          <slot :user_id="user.id" :chatRoom="chatRoom">
              
          </slot>
        </div>
      </div>
  </div>
</template>

<script>
export default {
  name: 'RequestsView',
  props: {
    user: Object,
    chatRoom: {
      required: false,
      type: Number
    }
  }
}
</script>

<style lang="scss" scoped>
  .card{
    position: relative;
    height: 100px;
    border-radius: .3em;
    .card-content {
      padding: 5px;
      .card-title {
        font-size: 1.3rem;
      }
    }
    .card-image{
      margin-top: 5px;
      height: 90px;
      overflow: hidden;
      height: 90px;
      width: 90px;
      background: #f0f0f0;
      border-radius: 50%;
      margin-left: 10px;
      padding: 0;
      img {
        width: 90px;
      }
    }
  }
</style>