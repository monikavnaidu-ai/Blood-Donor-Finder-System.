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

function handleAddDonor(event) {
  event.preventDefault();

  const nameInput = document.getElementById("donor-name");
  const groupInput = document.getElementById("donor-blood-group");
  const cityInput = document.getElementById("donor-city");
  const phoneInput = document.getElementById("donor-phone");

  const nextId = donors.reduce(function (max, d) {
    return d.id > max ? d.id : max;
  }, 0) + 1;

  donors.push({
    id: nextId,
    name: nameInput.value.trim(),
    bloodGroup: groupInput.value,
    city: cityInput.value.trim(),
    phone: phoneInput.value.trim(),
    available: true
  });

  document.getElementById("add-donor-form").reset();
  filterDonors();
}
