async function fetchStarWarsMovies() {
    const response = await fetch("https://swapi.info/api/films/");
    const data = await response.json();

    const movies = data.map(movie => movie.title);
    movies.sort();

    console.log("Star Wars Movies in Alphabetical Order:");
    movies.forEach(title => console.log(title));
}

fetchStarWarsMovies();

