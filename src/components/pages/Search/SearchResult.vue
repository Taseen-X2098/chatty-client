<template>
  <div class="col s12">
    <a :href="`/profile/${user.id}`" class="black-text">
      <div class="card row">
        <div class="card-image col s3 valign-wrapper">
          <img :src="`storage/profiles/${user.profile_picture}`">
        </div>
        <div class="card-content col s9">
          <span class="card-title"> {{ user.name }} </span>
          <SearchResultButton :friendship="user.friendship" :id="user.id"/>
        </div>
      </div>
    </a>
  </div>
</template>

<script>
import SearchResultButton from './SearchResultButton.vue'
export default {
  components: { SearchResultButton },
  name: 'SearchResult',
  props: {
    user: Object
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
    &:hover{
      transition: .7s;
      transform: scale(1.005);
    }
  }
</style>