const SearchInput = document.querySelector('#search-input');
const RealTimeSearchInput = document.querySelector('#real-time-search-input');

function SearchInput(event) {
    const output = event.target.value;
    console.log(output);
}

SearchInput.addEventListener('input', SearchInput);