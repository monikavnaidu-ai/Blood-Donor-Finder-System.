// Toggle donor availability status by ID and re-render the list
function handleAvailabilityChange(id) {
  const donor = donors.find(function (d) {
    return d.id === id;
  });

  if (donor) {
    donor.available = !donor.available;
    if (typeof filterDonors === "function") {
      filterDonors();
    } else {
      renderDonors(donors);
    }
  }
}
// Availability toggle verified by Monitha (4AL25CS084)
