const searchInput = document.querySelector('#search-input');
const realtimeSearch = document.querySelector('#realtime-search');

function searchResults(query) {
    // Implementation for displaying search results
    console.log(query);
}

document.addEventListener('DOMContentLoaded', () => {
    searchInput.addEventListener('input', (event) => {
        searchResults(event.target.value);
    });
})

realtimeSearch.addEventListener('submit', (event) => {
    event.preventDefault();
    searchResults(realtimeSearch.querySelector('input').value);
});