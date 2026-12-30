import axios from 'axios';
const BASE_URL = 'https://pixabay.com/api/';
const API_KEY = '41202229-1e46ba6310cb4aac473b29a70';
export const getImagesByQuery = query => {
  return axios
    .get(BASE_URL, {
      params: {
        key: API_KEY,
        q: query,
        image_type: 'photo',
        orientation: 'horizontal',
        safesearch: true,
      },
    })
    .then(response => response.data.hits);
};
