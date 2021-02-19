<template>
  <ul class="side">
    <template v-for="bar in bars" :key="bar[0]">
      <li class="valign-wrapper" :class="{ active: currentPage == bar[0] }" @click="handler(bar[0])">
        <i class="material-icons"> {{ bar[2] }} </i>
        <a> {{ bar[1] }} </a>
      </li>
      <div class="divider"></div>
    </template>
  </ul>
</template>

<script>
export default {
  name: 'Sidebar',
  props: {
    handler: Function,
    currentPage: String
  },
  data() {
    return {
      bars: [
        ['profile', 'Profile', 'account_circle'],
        ['chats', 'Chats', 'chat'],
        ['requests', 'Friend requests', 'notifications'],
        ['search', 'Find others', 'search'],
        ['friends', 'Friends', 'people']
      ]
    }
  }
}
</script>

<style lang="scss" scoped>
ul.side {
  margin-top: 0;
  position: fixed;
  width: calc(25% - 10px);
  margin-left: 5px;

  li {
    height: 60px;
    cursor: pointer;
    padding-left: 30px;
    a{
      margin-left: 5px;
      font-size: 1.2rem;
      color: #707070;
    }
    i {
      color: #757575;
    }

    &:hover, &:hover > a, &:hover > i{
      color: #29a4ff !important;
      transition: all 0.5s;
      transform: translateX(.5px);
    }
  }

  li.active{
    background: #f9f9f9;
    a, i{
      color: #2196f4 !important;
    }
  }
}
</style>