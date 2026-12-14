function filterDonors() {
  const bloodGroup = document.getElementById("blood-group-filter").value;
  const cityQuery = document.getElementById("city-search").value.trim().toLowerCase();

  const filtered = donors.filter(function (d) {
    const matchesGroup = !bloodGroup || d.bloodGroup === bloodGroup;
    const matchesCity = !cityQuery || d.city.toLowerCase().includes(cityQuery);
    return matchesGroup && matchesCity;
  });

  renderDonors(filtered);
}

function resetFilters() {
  document.getElementById("blood-group-filter").value = "";
  document.getElementById("city-search").value = "";
  renderDonors(donors);
}
