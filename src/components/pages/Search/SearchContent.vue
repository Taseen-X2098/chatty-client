<template>
  <div class="row">
    <div class="col s12">
      <div class="row">
        <SearchResult v-for="user in result" :key="user.id" :user="user"/>
      </div>
    </div>
  </div>
</template>

<script>
import { inject } from 'vue'
import SearchResult from './SearchResult.vue'
export default {
  components: { SearchResult },
  name: 'SearchContent',
  setup() {
    const result = inject('search_result')
    return{ 
      result
    }
  }
}
</script>

<style lang="scss" scoped>
.row{
  margin: 5px 2px !important;
  padding:10px 7px;
}

.col{
  border-radius: .3em;
  background-color: white;
}
</style>