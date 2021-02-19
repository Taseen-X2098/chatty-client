import axios from 'axios';
import { reactive } from 'vue';

export default (id) => {
  const messages = reactive({});

  axios.post('/messages')
    .then(({ data }) => {
      data.forEach(({ sender_id: sender, reciever_id: reciever, type, content }) => {
        const selfIsReciever = reciever == id.value.toString();
        const notArray = arr => !Array.isArray(arr);

        if(selfIsReciever) {
          if(notArray(messages[sender])){
            messages[sender] = [];
          }
          messages[sender].push([sender, type, content]);
        }else{
          if(notArray(messages[reciever])) {
            messages[reciever] = [];
          }
          messages[reciever].push([sender, type, content]);
        }

      })
    })
  
  return messages;
}