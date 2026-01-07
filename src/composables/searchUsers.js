import axios from 'axios';

export default async (term) => {
  const { data } = await axios.get(`/search/${term}`);
  return data;
}