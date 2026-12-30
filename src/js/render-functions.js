import GLightbox from 'glightbox';
import 'glightbox/dist/css/glightbox.min.css';

const galleryEl = document.querySelector('.gallery');
const loaderEl = document.querySelector('.loader');
const lightbox = new GLightbox({ selector: '.gallery-link', loop: true });

export const createGallery = images => {
  const markup = images
    .map(
      ({
        webformatURL,
        largeImageURL,
        tags,
        likes,
        views,
        comments,
        downloads,
      }) =>
        `<li class="gallery-item"><a class="gallery-link" href="${largeImageURL}"
    data-description="${tags}">
    <img
      class="gallery-image"
      src="${webformatURL}"
      alt="${tags}"
    />
  </a>
  <ul class ="gallery-info">
      <li class ="info-item"><p>Likes ${likes}</p></li>
      <li class ="info-item"><p>Views ${views}</p></li>
      <li class ="info-item"><p>Comments ${comments}</p></li>
      <li class ="info-item"><p>Downloads ${downloads}</p></li>
    </ul>
  </li>`
    )
    .join('');
  galleryEl.insertAdjacentHTML('beforeend', markup);
  lightbox.reload();
};
export const clearGallery = () => {
  galleryEl.innerHTML = '';
};
export const showLoader = () => {
  loaderEl.classList.remove('is-hidden');
};
export const hideLoader = () => {
  loaderEl.classList.add('is-hidden');
};
