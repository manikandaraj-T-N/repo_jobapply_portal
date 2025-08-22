// Get saved jobs or initialize empty
let jobs = JSON.parse(localStorage.getItem("maniportal_alljobs")) || [];

// Add Job Form
const jobForm = document.getElementById("jobForm");
const jobsTable = document.querySelector("#jobsTable tbody");

// Function to render jobs in table
function renderJobs() {
  jobsTable.innerHTML = "";
  jobs.forEach(job => {
    let row = `
      <tr>
        <td>${job.title}</td>
        <td>${job.category}</td>
        <td>${job.company}</td>
        <td>${job.location}</td>
        <td>${job.salary}</td>
        <td>${job.description}</td>
        <td>
                <button class="edit-btn" onclick="editJob(${job.id})">Edit</button>
                <button class="del-btn" onclick="deleteJob(${job.id})">Delete</button>
            </td>
      </tr>
    `;
    jobsTable.innerHTML += row;
  });
}

// On form submit
jobForm.addEventListener("submit", function(e) {
  e.preventDefault();

  let job = {
    id: Date.now(), // ✅ unique job id
    title: document.getElementById("title").value,
     category: document.getElementById("jobCategory").value,
    company: document.getElementById("company").value,
    location: document.getElementById("location").value,
    salary: document.getElementById("salary").value,
    description: document.getElementById("description").value
  };

  jobs.push(job);
  localStorage.setItem("maniportal_alljobs", JSON.stringify(jobs));
  renderJobs();
  jobForm.reset();
});

function deleteJob(id) {
    jobs = jobs.filter(job => job.id !== id);
    localStorage.setItem("maniportal_alljobs", JSON.stringify(jobs));
    renderJobs();
}

// (Optional) Edit job functionality
function editJob(id) {
  const job = jobs.find(j => j.id === id);
  if (!job) return;

  document.getElementById("title").value = job.title;
  document.getElementById("jobCategory").value = job.category;
  document.getElementById("company").value = job.company;
  document.getElementById("location").value = job.location;
  document.getElementById("salary").value = job.salary;
  document.getElementById("description").value = job.description;

  // Remove the old job first (so when resubmitted, it replaces)
  jobs = jobs.filter(j => j.id !== id);
  localStorage.setItem("maniportal_alljobs", JSON.stringify(jobs));
  renderJobs();
}


// Initial Render
renderJobs();
