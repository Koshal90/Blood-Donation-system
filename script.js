// ===== Register Page =====
const form = document.getElementById("donor-form");

if(form){ // Only run if register page
  form.addEventListener("submit", function(e){
    e.preventDefault(); // Prevent page reload

    // Get form values
    const name = document.getElementById("name").value;
    const bloodGroup = document.getElementById("bloodGroup").value;
    const city = document.getElementById("city").value;
    const contact = document.getElementById("contact").value;

    // Load existing donors from LocalStorage
    let donors = JSON.parse(localStorage.getItem("donors")) || [];

    // Add new donor
    donors.push({ name, bloodGroup, city, contact });

    // Save back to LocalStorage
    localStorage.setItem("donors", JSON.stringify(donors));

    alert("Donor added successfully!");
    form.reset();
  });
}

// ===== Donors Page =====
const donorList = document.getElementById("donor-list");
const searchInput = document.getElementById("search");

if(donorList){ // Only run if donor page
  // Load donors from LocalStorage
  let donors = JSON.parse(localStorage.getItem("donors")) || [];

  function renderDonors(list) {
    donorList.innerHTML = ""; // Clear previous cards

    list.forEach((donor, index) => {
      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML = `
        <h3>${donor.name}</h3>
        <p>Blood Group: ${donor.bloodGroup}</p>
        <p>City: ${donor.city}</p>
        <p>Contact: ${donor.contact}</p>
        <button class="edit-btn" onclick="editDonor(${index})">Edit</button>
        <button class="delete-btn" onclick="deleteDonor(${index})">Delete</button>
      `;
      donorList.appendChild(card);
    });
  }

  // Initial render
  renderDonors(donors);

  // Search functionality
  searchInput.addEventListener("input", function() {
    const term = this.value.toLowerCase();
    const filtered = donors.filter(d => 
      d.name.toLowerCase().includes(term) || 
      d.city.toLowerCase().includes(term) || 
      d.bloodGroup.toLowerCase().includes(term)
    );
    renderDonors(filtered);
  });

  // Delete donor
  window.deleteDonor = function(index) {
    if(confirm("Are you sure you want to delete this donor?")) {
      donors.splice(index, 1);
      localStorage.setItem("donors", JSON.stringify(donors));
      renderDonors(donors);
    }
  }

  // Edit donor
  window.editDonor = function(index) {
    const donor = donors[index];
    const name = prompt("Enter name:", donor.name);
    const bloodGroup = prompt("Enter blood group:", donor.bloodGroup);
    const city = prompt("Enter city:", donor.city);
    const contact = prompt("Enter contact:", donor.contact);

    if(name && bloodGroup && city && contact) {
      donors[index] = { name, bloodGroup, city, contact };
      localStorage.setItem("donors", JSON.stringify(donors));
      renderDonors(donors);
    }
  }
}
