const movieDetail = document.querySelector("#movie-detail")
const params = new URLSearchParams(location.search)
const imdbID = params.get("id");

if (imdbID) {
    searchMovies(imdbID.trim())
}

async function searchMovies(imdbID) {

    let response = await fetch(`https://www.omdbapi.com/?apikey=f93c0fc1&i=${imdbID}&plot=full`);
    let data = await response.json()
    console.log(data);

    if (data.Response === "True") {
        displayMovie(data)
    } else {
        console.log(data.Error);
        movieDetail.innerHTML = `
            <div class="col-span-full rounded-xl border border-zinc-800 bg-zinc-900/50 px-6 py-16 text-center">
                <p class="text-sm font-medium text-zinc-200">${data.Error}</p>
                <a href="index.html" class="mt-4 inline-block text-xs font-medium text-amber-400 hover:text-amber-300">Return to MovieHub</a>
            </div>
        `
    }

}

function displayMovie(data) {

    movieDetail.innerHTML = `
        <div class="mx-auto w-full max-w-[320px] md:sticky md:top-24 md:mx-0">
            <div class="aspect-[2/3] w-full overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900 shadow-2xl shadow-black/50">
                <img
                    src="${data.Poster}"
                    alt="${data.Title}"
                    class="h-full w-full object-cover"
                >
            </div>
        </div>

        <div class="flex flex-col gap-8">
            <div>
                <h2 class="text-3xl font-semibold tracking-tight text-zinc-100 sm:text-4xl lg:text-5xl leading-tight">
                    ${data.Title}
                </h2>

                <section class="mt-4 flex flex-wrap items-center gap-2 text-xs font-medium text-zinc-300">
                    <p class="rounded-md border border-zinc-800 bg-zinc-900 px-2.5 py-1 tabular-nums">${data.Released}</p>
                    <p class="rounded-md border border-zinc-800 bg-zinc-900 px-2.5 py-1">${data.Rated}</p>
                    <p class="rounded-md border border-zinc-800 bg-zinc-900 px-2.5 py-1 tabular-nums">${data.Runtime}</p>
                    <p class="rounded-md border border-zinc-800 bg-zinc-900 px-2.5 py-1">${data.Genre}</p>
                    <p class="rounded-md border border-amber-500/25 bg-amber-500/10 px-2.5 py-1 tabular-nums text-amber-400">IMDb ${data.imdbRating} / 10</p>
                </section>
            </div>

            <div class="border-t border-zinc-800/80 pt-6">
                <p class="mb-2 text-xs font-medium uppercase tracking-widest text-zinc-500">Plot Overview</p>
                <p class="max-w-2xl text-sm leading-7 text-zinc-300 sm:text-base">${data.Plot}</p>
            </div>

            <div class="grid grid-cols-1 gap-6 border-t border-zinc-800/80 pt-6 sm:grid-cols-2">
                <section>
                    <p class="mb-1 text-xs font-medium uppercase tracking-widest text-zinc-500">Director</p>
                    <p class="text-sm leading-relaxed text-zinc-200">${data.Director}</p>
                </section>
                <section>
                    <p class="mb-1 text-xs font-medium uppercase tracking-widest text-zinc-500">Writer</p>
                    <p class="text-sm leading-relaxed text-zinc-200">${data.Writer}</p>
                </section>
            </div>

            <div class="border-t border-zinc-800/80 pt-6">
                <p class="mb-1 text-xs font-medium uppercase tracking-widest text-zinc-500">Actors</p>
                <p class="text-sm leading-relaxed text-zinc-200">${data.Actors}</p>
            </div>

            <div class="grid grid-cols-1 gap-6 border-t border-zinc-800/80 pt-6 sm:grid-cols-2">
                <section>
                    <p class="mb-1 text-xs font-medium uppercase tracking-widest text-zinc-500">Language</p>
                    <p class="text-sm leading-relaxed text-zinc-200">${data.Language}</p>
                </section>
                <section>
                    <p class="mb-1 text-xs font-medium uppercase tracking-widest text-zinc-500">Country</p>
                    <p class="text-sm leading-relaxed text-zinc-200">${data.Country}</p>
                </section>
            </div>

            <div class="pt-2">
                <a
                    href="https://www.imdb.com/title/${data.imdbID}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex items-center gap-2 rounded-lg bg-amber-500 px-5 py-2.5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-amber-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500"
                >
                    View on IMDb
                    <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                        <polyline points="15 3 21 3 21 9"></polyline>
                        <line x1="10" x2="21" y1="14" y2="3"></line>
                    </svg>
                </a>
            </div>
        </div>
    `
}