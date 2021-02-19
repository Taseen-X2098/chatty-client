<template>
  <div class="row">
    <div class="col s10">
      <input 
        type="text"
        id="first_name" 
        class="browser-default" 
        spellcheck="false"
        v-model="search_term"
        @keyup.enter="search">
    </div>
    <div class="col s2">
      <button class="btn-small z-depth-0 blue lighten-1" @click="search">
        <i class="material-icons">search</i>
      </button>
    </div>
  </div>
</template>

<script>
import { inject } from 'vue'
export default {
  name: 'SearchBar',
  setup(){
    const search_term = inject('search_term');
    const search = inject('search');

    return { 
      search_term, search
    }
  }
}
</script>

<style lang="scss" scoped>
.row{
  border-radius: .3em;
  margin: 0 2px;
  padding:10px 7px;
  background-color: white;
  .col {

    input{
      width: 100%;
      padding: 6px;
      border: 1px solid #a3a3a3;
      border-radius: .3rem;
      &:focus{
        box-shadow: 0 0 0 2px rgba(220, 220, 220, .5);
        outline: none;
      }
    }
    
    button{
      border-radius: .3em;
      i{
        font-size: 1.4rem;
      }
      &:hover{
        box-shadow: 
          0 1px 1px -2px rgb(0 0 0 / 12%), 
          0 1px 1px 0 rgb(0 0 0 / 15%) !important;
      }
    }
  }
}
</style>