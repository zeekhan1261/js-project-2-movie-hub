const movieForm = document.querySelector("#movieForm")
const movieInput = document.querySelector("#movieInput")
const movieHub = document.querySelector("#movieHub")

movieForm.addEventListener("submit", (e) => {
    e.preventDefault();

    let query = movieInput.value.trim()

    if (!query) {
        return
    }
    console.log(query);
    searchMovies(query)

})

async function searchMovies(movieName) {

    movieHub.innerHTML = `
        <div class="col-span-full flex items-center justify-center gap-3 rounded-xl border border-zinc-800/80 bg-zinc-900/40 px-6 py-16 text-sm text-zinc-400">
            <span class="h-2 w-2 animate-pulse rounded-full bg-amber-500" aria-hidden="true"></span>
            <p>Searching movies...</p>
        </div>
    `

    let response = await fetch(`https://www.omdbapi.com/?apikey=f93c0fc1&s=${encodeURIComponent(movieName)}`);
    let data = await response.json()

    console.log(data);

    if (data.Response === "True") {
        displayMovies(data.Search)
    } else {
        console.log(data.Error);
        movieHub.innerHTML = `
            <div class="col-span-full rounded-xl border border-zinc-800 bg-zinc-900/50 px-6 py-14 text-center">
                <p class="text-sm font-medium text-zinc-200">${data.Error}</p>
                <p class="mt-1.5 text-xs text-zinc-500">Try searching with a different title or keyword.</p>
            </div>
        `
    }

}

function displayMovies(movie) {


    movieHub.innerHTML = ""

    movie.forEach((movie) => {
        const div = document.createElement("div")

        div.dataset.imdbID = movie.imdbID
        div.setAttribute("class", "movie-card group cursor-pointer flex flex-col")

        div.innerHTML = `
            <div class="aspect-[2/3] w-full overflow-hidden rounded-lg border border-zinc-800/80 bg-zinc-900 transition-colors duration-300 group-hover:border-zinc-700">
                <img
                    src="${movie.Poster}"
                    alt="${movie.Title}"
                    loading="lazy"
                    class="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                >
            </div>

            <div class="mt-3 flex flex-col gap-1 px-0.5">
                <p class="line-clamp-2 text-sm font-medium leading-snug text-zinc-100 transition-colors group-hover:text-amber-400">${movie.Title}</p>
                <p class="text-xs font-medium tabular-nums text-zinc-400">${movie.Year}</p>
            </div>
        `

        movieHub.append(div)
    })
}

movieHub.addEventListener("click", (e) => {
    e.stopPropagation();

    const movieCard = e.target.closest(".movie-card")

    if (!movieCard) {
        return
    }

    const imdbID = movieCard.dataset.imdbID

    console.log(imdbID);

    location.href = `movie-detail.html?id=${imdbID}`
})