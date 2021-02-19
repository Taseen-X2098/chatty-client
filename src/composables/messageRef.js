import { reactive } from "vue"

export default () => {
  const message = reactive({
    reciever: 0,
    type: 'text',
    content: ''
  })

  return message;
  
}