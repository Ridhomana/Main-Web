const searchInput = document.getElementById('search-input');
const resultsContainer = document.getElementById('search-results');

let debounceTimer;

searchInput.addEventListener('input', (event) => {
  const keyword = event.target.value.trim();
  clearTimeout(debounceTimer);
  
  if (keyword.length === 0) {
    resultsContainer.innerHTML = '';
    return;
  }
  
  debounceTimer = setTimeout(() => {
    fetchSearchResults(keyword);
  }, 300);
});

async function fetchSearchResults(keyword) {
  try {
    const response = await fetch(`/api/search?q=${encodeURIComponent(keyword)}`,{
      method: 'GET',
      headers: {
        'Accept': 'application/json'
      }
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }
    
    const data = await response.json();
    renderResults(data);
  } catch (error) {
    console.error('Error fetching search results:', error);
    resultsContainer.innerHTML = '<p class="error">An error occurred while fetching search results.</p>';
  }
}

function renderResults(items) {
  if (!items || items.length === 0) {
    resultsContainer.innerHTML = '<p class="no-results">No results found.</p>';
  return;
  }

  const html = items.map(item => `
    <div class="result-item">
      <strong>${item.name}</strong>
    </div>
  `).join('');

  resultsContainer.innerHTML = html;
}