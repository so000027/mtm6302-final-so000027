const $continents = [
  {
    "name": "North America",
    "countries": ["Anguilla", "Antigua and Barbuda", "Aruba", "Bahamas (Commonwealth of the)", "Barbados", "Belize", "Bermuda", "Canada", "Cayman Islands", "Costa Rica", "Cuba", "Dominica (Commonwealth of Dominica)", "Dominican Republic (Dominican Republic)", "El Salvador (Republic of El Salvador)", "Greenland (Kalaallit Nunaat)", "Grenada", "Guadeloupe", "Guatemala (Republic of Guatemala)", "Haiti (Republic of Haiti)", "Honduras (Republic of Honduras)", "Jamaica", "Martinique", "Mexico (United Mexican States)", "Montserrat", "Nicaragua (Republic of Nicaragua)", "Panama (Republic of Panama)", "Puerto Rico", "Saint Barthélemy (Saint Barthelemy)", "Saint Kitts and Nevis (Federation of Saint Christopher and Nevis)", "Saint Lucia", "Saint Martin (Saint-Martin)", "Saint Pierre and Miquelon", "Saint Vincent and the Grenadines", "Trinidad and Tobago", "Turks and Caicos Islands", "United States of America"]
  },
  {
    "name": "South America",
    "countries": ["Argentina", "Bolivia", "Brazil", "Chile", "Colombia", "Ecuador", "Guyana", "Paraguay", "Peru", "Suriname", "Uruguay", "Venezuela"]
  },
  {
    "name": "Europe",
    "countries": ["Albania", "Andorra", "Austria", "Belarus", "Belgium", "Bosnia and Herzegovina", "Bulgaria", "Croatia", "Czech Republic (Czechia)", "Denmark", "Estonia", "Finland", "France", "Germany", "Greece", "Hungary", "Iceland", "Ireland", "Italy", "Kosovo", "Latvia", "Liechtenstein", "Lithuania", "Luxembourg", "Malta", "Moldova (Republic of Moldova)", "Monaco", "Montenegro (Montenegrin Republic)", "Netherlands (Holland)", "North Macedonia (Macedonia)", "Norway (Kingdom of Norway)", "Poland (Republic of Poland)", "Portugal (Portuguese Republic)", "Romania (Romanian Republic)", "Russia (Russian Federation)", "San Marino (Republic of San Marino)", "Serbia (Republic of Serbia)", "Slovakia (Slovak Republic)", "Slovenia (Republic of Slovenia)", "Spain (Kingdom of Spain)", "Sweden (Kingdom of Sweden)", "Switzerland (Swiss Confederation)", "Ukraine (Ukrainian Republic)"]
  },
  {
    "name": "Africa",
    "countries": ["Algeria", "Angola", "Benin", "Botswana", "Burkina Faso", "Burundi", "Cabo Verde (Cape Verde)", "Cameroon", "Central African Republic (CAR)", "Chad", "Comoros", "Congo (Republic of the)", "Côte d'Ivoire (Ivory Coast)", "Democratic Republic of the Congo (DRC)", "Djibouti", "Egypt", "Equatorial Guinea", "Eritrea", "Eswatini (Swaziland)", "Ethiopia", "Gabon", "Gambia (The)", "Ghana", "Guinea", "Guinea-Bissau", "Kenya", "Lesotho", "Liberia", "Libya", "Madagascar", "Malawi", "Mali", "Mauritania", "Mauritius", "Morocco", "Mozambique", "Namibia", "Niger", "Nigeria", "Rwanda", "São Tomé and Príncipe (Sao Tome and Principe)", "Senegal", "Seychelles", "Sierra Leone", "Somalia (Somali Republic)", "South Africa (Republic of South Africa)", "South Sudan (Republic of South Sudan)", "Sudan (Republic of the Sudan)", "Tanzania (United Republic of Tanzania)", "Togo (Togolese Republic)", "Tunisia (Tunisian Republic)", "Uganda (Republic of Uganda)", "Zambia (Republic of Zambia)",]
  },
  {
    "name": "Asia",
    "countries": ["Afghanistan", "Armenia", "Azerbaijan", "Bahrain", "Bangladesh", "Bhutan", "Brunei", "Cambodia", "China", "Cyprus", "Georgia", "India", "Indonesia", "Iran", "Iraq", "Israel", "Japan", "Jordan", "Kazakhstan", "Kuwait", "Kyrgyzstan", "Laos", "Lebanon", "Malaysia", "Maldives", "Mongolia", "Myanmar (Burma)", "Nepal", "North Korea", "Oman", "Pakistan", "Palestine State of Palestine)", "Philippines", "Qatar", "Saudi Arabia", "Singapore", "South Korea (Republic of Korea)", "Sri Lanka (Ceylon)", "Syria (Syrian Arab Republic)", "Tajikistan", "Thailand (Siam)", "Timor-Leste (East Timor)", "Turkey (Türkiye)", "Turkmenistan", "United Arab Emirates (UAE)", "Uzbekistan"]
  },
  {
    "name": "Oceania",
    "countries": ["Australia", "Fiji", "Kiribati", "Marshall Islands", "Micronesia (Federated States of)", "Nauru", "New Zealand", "Palau", "Papua New Guinea", "Samoa", "Solomon Islands", "Tonga", "Tuvalu", "Vanuatu"]
  }
]

const $destinations = JSON.parse(localStorage.getItem('destinations')) || [];

// Get references to the DOM elements
const $continentSelect = document.getElementById('continent-select');
const $countrySelect = document.getElementById('country-select');
const $destinationInput = document.getElementById('destination-input');
const $noteInput = document.getElementById('note-input');
const $createButton = document.getElementById('create-button');
const $wishlist = document.getElementById('destination-wishlist');
const $continentFilter = document.getElementById('continent-filter');
const $statusFilter = document.getElementById('status-filter');
const $clearButton = document.getElementById('clear-button');

function displayDestinations(destinations = $destinations) {
  $wishlist.innerHTML = '';
  let i=1;

  for (const destination of destinations) {
    const $li = document.createElement('li');
    $li.className = 'destination';
    $li.innerHTML = `
      <div class="destination-info">
        <h3>${destination.name}</h3>
        <p class="status">${destination.country}, ${destination.continent}</p>
        <p class="small">${destination.note ? destination.note : ''}</p>
      </div>
      <div class="destination-actions">
        <div class="destination-status">
          <label for="visited-${i}">${destination.visited ? 'Visited' : 'Not Visited'}</label>
          <input type="checkbox" id="visited-${i}" ${destination.visited ? 'checked' : ''}>
        </div>
        <div class="destination-delete">
          <button class="delete-button" id="delete-${i-1}">Delete</button>
        </div>
      </div>
    `;
    $wishlist.appendChild($li);
    i++;
  }

}

// Populate the continent dropdowns
for (const continent of $continents) {
  const $option = document.createElement('option');
  $option.value = continent.name;
  $option.textContent = continent.name;
  $continentSelect.appendChild($option);
  $continentFilter.appendChild($option.cloneNode(true));
}

// Listen for changes to the continent selector dropdown
$continentSelect.addEventListener('change', () => {
  const selectedContinent = $continentSelect.value;
  const $selectedContinent = $continents.find(c => c.name === selectedContinent);

  // Clear the country selector dropdown
  $countrySelect.innerHTML = '<option value="">Select a country</option>';

  // Populate the country selector dropdown
  if ($selectedContinent) {
    $countrySelect.disabled = false;
    for (const country of $selectedContinent.countries) {
      const $option = document.createElement('option');
      $option.value = country;
      $option.textContent = country;
      $countrySelect.appendChild($option);
    }
    console.log($countrySelect.value);
  } else {
    $countrySelect.disabled = true;
  }
});

// Listen for changes to the country selector dropdown
$countrySelect.addEventListener('change', () => {
  const selectedCountry = $countrySelect.value;
  if (selectedCountry) {
    $destinationInput.disabled = false;
  } else {
    $destinationInput.disabled = true;
  }
});

// Listen for changes to the destination input
$destinationInput.addEventListener('input', () => {
  const selectedDestination = $destinationInput.value;
  if (selectedDestination) {
    $createButton.disabled = false;
  } else {
    $createButton.disabled = true;
  }
});

// Listen for clicks on the create button
$createButton.addEventListener('click', () => {
  const newDestination = {
    continent: $continentSelect.value,
    country: $countrySelect.value,
    name: $destinationInput.value,
    note: $noteInput.value,
    visited: false
  };
  $destinations.unshift(newDestination);
  localStorage.setItem('destinations', JSON.stringify($destinations));
  displayDestinations();
  $continentSelect.value = '';
  $countrySelect.value = '';
  $countrySelect.disabled = true;
  $destinationInput.value = '';
  $destinationInput.disabled = true;
  $noteInput.value = '';
  $createButton.disabled = true;
});

displayDestinations();

// Listen for changes to the visited checkboxes
$wishlist.addEventListener('change', (event) => {
  const checkbox = event.target.closest('input[type="checkbox"]');
  if (checkbox) {
    const index = Array.from($wishlist.children).indexOf(checkbox.closest('li'));
    $destinations[index].visited = checkbox.checked;
    localStorage.setItem('destinations', JSON.stringify($destinations));
    displayDestinations();
  }
});

// Listen for clicks on the delete buttons
$wishlist.addEventListener('click', (event) => {
  const button = event.target.closest('button.delete-button');
  if (button) {
    const index = parseInt(button.id.split('-')[1]);
    $destinations.splice(index, 1);
    localStorage.setItem('destinations', JSON.stringify($destinations));
    displayDestinations();
  }
});

// Listen for changes to the continent filter dropdown
$continentFilter.addEventListener('change', () => {
  const selectedContinent = $continentFilter.value;
  const filteredDestinations = selectedContinent ? $destinations.filter(d => d.continent === selectedContinent) : $destinations;
  displayDestinations(filteredDestinations);
  $continentFilter.value = "";
});

// Listen for changes to the status filter dropdown
$statusFilter.addEventListener('change', () => {
  const selectedStatus = $statusFilter.value;
  const filteredDestinations = selectedStatus === 'visited' ? $destinations.filter(d => d.visited) : selectedStatus === 'not-visited' ? $destinations.filter(d => !d.visited) : $destinations;
  displayDestinations(filteredDestinations);
  $statusFilter.value = "";
});

// Listen for clicks on the clear button
$clearButton.addEventListener('click', () => {
  localStorage.removeItem('destinations');
  $destinations.length = 0;
  displayDestinations();
});