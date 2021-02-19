export const errMsg = () => {
  window.M.toast({ html: 'Oops! Something went wrong', classes: 'blue lighten-2 white-text'})
}

export const addSocketId = (axios, Echo) => {
  axios.defaults.headers.common['X-Socket-Id'] = Echo.socketId();
}

export const addMessage = (messages, sender_id, reciever_id, type, content, real_user_id = false) => {

  if(reciever_id == real_user_id) {
    messages[sender_id] ??= [];

    console.log(messages[sender_id]);

    messages[sender_id].push([sender_id, type, content]);

    console.log(messages[sender_id]);
  }else{
    messages[reciever_id] ??= [];
    messages[reciever_id].push([sender_id, type, content]);
  }

  console.log(messages, sender_id, reciever_id, real_user_id);
}

export const send = (messages, message, { userId, to,  axios }) => {
  addMessage(messages, userId, to, message.type, message.content)

  axios.post('http://localhost:8000/chat', { 
    reciever_id: to,
    type: message.type,
    message: message.content
  })
    .catch(errMsg);
    message.content = ''
}

export const whisper = (Echo, message) => {
  Echo.private('chat')
    .whisper('typing', { message: message.content});
}
