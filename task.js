const API_KEY = '5bd8dd09';

const moviesDiv = document.getElementById('movies');
const searchBtn = document.getElementById('searchBtn');
const searchInput = document.getElementById('searchInput');
const statusText = document.getElementById('statusText');

// ✅ Film axtarma funksiyası
async function searchMovie() {
  const query = searchInput.value.trim();

  if (query === '') {
    statusText.innerText = 'Film adı yaz!';
    return;
  }

  statusText.innerText = 'Axtarılır...';
  moviesDiv.innerHTML = '';

  const res = await fetch(
    `https://www.omdbapi.com/?s=${query}&apikey=${API_KEY}`,
  );

  const data = await res.json();

  if (data.Search) {
    statusText.innerText = '';

    data.Search.forEach((movie) => {
      // ✅ Poster yoxdursa default şəkil
      const poster =
        movie.Poster !== 'N/A'
          ? movie.Poster
          : 'https://via.placeholder.com/300x450?text=No+Image';

      moviesDiv.innerHTML += `
        <div class="movie-card">
          <img src="${poster}" alt="poster">
          <h3>${movie.Title}</h3>
          <p>Year: ${movie.Year}</p>
        </div>
      `;
    });
  } else {
    statusText.innerText = 'Film tapılmadı!';
  }
}

// ✅ Button ilə axtarış
searchBtn.addEventListener('click', searchMovie);

// ✅ Enter basanda da axtarsın
searchInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    searchMovie();
  }
});
