import axios from "axios";
import { reactive } from "vue"

export default (id = '') => {
  const person = reactive({
    id: 0,
    self: false,
    authenticated: false,
    name: '',
    email: '',
    profilePicture: '',
    friends: []
  })

  axios.get(`/profile-api/${id}`)
    .then(({ data }) => {
      const { user, friends, self } = data;
      const { name, email, 'profile_picture': profilePicture, id } = user;
      person.self = self;
      person.id = id;
      person.authenticated = true;
      person.name = name;
      person.email = email;
      person.profilePicture = profilePicture;
      person.friends = friends;
    });

  return person;
}