const movieInput = document.getElementById('movieInput');
const addMovie = document.getElementById('addMovie');
const clearMovie = document.getElementById('clearMovie');
const movieList = document.getElementById('movieList');
const countMovies = document.getElementById('countMovies');
    
let movies = [];

function updateMovieList() 
{
movieList.innerHTML = '';
movies.forEach((movie, index) => {
const li = document.createElement('li');
li.textContent = movie;
li.addEventListener('click', () => {
removeMovieFunction(index);
});
movieList.appendChild(li);
});
countMovies.textContent = `Total Movies: ${movies.length}`;
}
    
function addMovieFunction() 
{
const movieName = movieInput.value.trim();
if (movieName === '') {
alert('Please enter a movie name!');
return;
}
    
movies.push(movieName);
movieInput.value = '';
updateMovieList();
}
    
function removeMovieFunction(index) 
{
movies.splice(index, 1);
updateMovieList();
}
    

function clearList() 
{
movies = [];
updateMovieList();
}
    
addMovie.addEventListener('click', addMovieFunction);
clearMovie.addEventListener('click', clearList);