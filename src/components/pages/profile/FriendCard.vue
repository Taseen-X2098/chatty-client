<template>
  <div class="col s4 l3 xl2">
    <a :href="`/profile/${friend['id']}`" class="black-text">
      <div class="card">
        <div class="card-image valign-wrapper">
          <img :src="`http://localhost:8000/storage/profiles/${friend['profile_picture']}`" class="img-responsive">
        </div>
        <div class="card-content">
          <span class="card-title">{{ friend['name'] }}</span>
          <slot></slot>
        </div>
      </div>
    </a>
  </div>
</template>

<script>
export default {
  name: 'FriendCard',
  props: { 
    friend: Object
  }
}
</script>

<style>
.card-image{
  height: 180px;
  overflow: hidden;
}
</style>