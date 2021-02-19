import axios from 'axios';
import { ref } from 'vue';

export default (term) => {
  const result = ref([]);
  axios.get(`/search/${term}`)
    .then(({ data }) => result.value = data)
  return result;
}