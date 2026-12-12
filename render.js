cat << 'EOF' > render.js
// Determine the donor's availability status label
function getDonorStatus(donor) {
  return donor.available ? "Available" : "Unavailable";
}

// Render the donor rows inside the table body
function renderDonors(list) {
  const tbody = document.getElementById("donor-table-body");
  tbody.innerHTML = "";

  if (list.length === 0) {
    tbody.innerHTML = '<tr><td colspan="6">No donors found</td></tr>';
    return;
  }

  list.forEach(function (d) {
    const status = getDonorStatus(d);
    const row = document.createElement("tr");

    row.innerHTML =
      "<td>" + d.name + "</td>" +
      "<td><strong>" + d.bloodGroup + "</strong></td>" +
      "<td>" + d.city + "</td>" +
      "<td>" + d.phone + "</td>" +
      '<td><span class="badge ' + status.toLowerCase() + '">' + status + "</span></td>" +
      "<td>" +
        '<button onclick="handleAvailabilityChange(' + d.id + ')">Toggle Status</button>' +
      "</td>";

    tbody.appendChild(row);
  });
}
EOF