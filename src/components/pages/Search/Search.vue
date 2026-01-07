<template>
  <section>
    <SearchBar/>
    <SearchContent/>
  </section>
</template>

<script>
import { provide, ref } from 'vue'
import searchUsers from '@/composables/searchUsers';
import SearchBar from './SearchBar.vue'
import SearchContent from './SearchContent.vue'

export default {
  components: { SearchBar, SearchContent },
  name: 'Search',
  setup(){
    const search_term = ref('');
    const search_result = ref([]);
    
    const search = async() => {
      search_result.value = await searchUsers(search_term.value);
    };

    provide('search_term', search_term);
    provide('search_result', search_result);
    provide('search', search);
  }
}
</script>

<style scoped>
section{
  background: #f9f9f9;
  border-radius: .3em;
  padding: 10px;
}
</style>