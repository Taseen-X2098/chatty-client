import { ref } from "vue";
import axios from "axios";

export default () => {
  const requests = ref([]);

  axios.post('/friend-requests')
    .then(({ data }) => requests.value = data)  
  
  return requests;
}