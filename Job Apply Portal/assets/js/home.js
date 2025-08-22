
  // Get logged in user
  let currentUser = JSON.parse(localStorage.getItem("maniportal_loggedinUser"));
  if (!currentUser) {
    alert("Please login to view jobs.");
    window.location.href = "../user/login.html";
  }

  // Load all jobs
  let jobs = JSON.parse(localStorage.getItem("maniportal_alljobs")) || [];

  // Get applied jobs for current user
  let appliedKey = `maniportal_jobs_${currentUser.name}`;
  let appliedJobs = JSON.parse(localStorage.getItem(appliedKey)) || [];

  const jobsList = document.getElementById("jobsList");
  const searchInput = document.getElementById("searchInput");
  const filterCategory = document.getElementById("filterCategory");

  function renderJobs(filteredJobs = jobs) {
    jobsList.innerHTML = "";
    if (filteredJobs.length === 0) {
     jobsList.innerHTML = '<p class="no-jobs">No jobs found.</p>';
      return;
    }


    // <p><b>Category:</b> ${job.category}</p>

    filteredJobs.forEach(job => {
      const alreadyApplied = appliedJobs.some(j => j.id === job.id);
      const div = document.createElement("div");
      div.classList.add("job-card");
      div.innerHTML = `
        <h3>${job.title}</h3>
        <p><b>Location:</b> ${job.location}</p>
       
        <p>${job.description}</p>
        <p><strong>${job.company}</strong> | 💰${job.salary}</p>
        <button class="apply-btn" id="apply-btn-${job.id}" ${alreadyApplied ? "disabled" : ""}>
          ${alreadyApplied ? "Applied" : "Apply"}
        </button>
      `;
      jobsList.appendChild(div);

      // Attach event listener for apply button
      if (!alreadyApplied) {
        div.querySelector(`#apply-btn-${job.id}`).addEventListener("click", () => applyJob(job.id));
      }
    });
  }

  // Apply Job Function
  function applyJob(jobId) {
    const job = jobs.find(j => j.id === jobId);
    if (!job) return;

    if (appliedJobs.some(j => j.id === jobId)) {
      alert("You already applied for this job.");
      return;
    }

    appliedJobs.push(job);
    localStorage.setItem(appliedKey, JSON.stringify(appliedJobs));
    alert("Job Applied Successfully!");

    renderJobs(); // re-render so button updates
  }

  // Filter on search or category change
  function applyFilters() {
    const searchText = searchInput.value.toLowerCase();
    const selectedCategory = filterCategory.value;

    const filteredJobs = jobs.filter(job =>
      (job.title.toLowerCase().includes(searchText) ||
       job.location.toLowerCase().includes(searchText)) &&
      (selectedCategory === "" || job.category === selectedCategory)
    );

    renderJobs(filteredJobs);
  }

  searchInput.addEventListener("input", applyFilters);
  filterCategory.addEventListener("change", applyFilters);

  // Initial render
  renderJobs();

