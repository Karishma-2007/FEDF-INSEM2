// ui.js
export function renderMovies(movies) {
  const list = document.getElementById('movie-list');
  list.innerHTML = '';

  movies.forEach((movie) => {
    const li = document.createElement('li');
    li.innerHTML = `
      <strong>${movie.title}</strong> <br>
      Genre: ${movie.genre} <br>
      Rating: ⭐ ${movie.rating} <br>
      <em>${movie.availability}</em>
    `;
    li.className = movie.availability === 'Now Showing' ? 'now-showing' : 'coming-soon';
    list.appendChild(li);
  });
}
