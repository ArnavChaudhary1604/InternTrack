const internships = [
  { id: 1, company: "TechNova", role: "Software Development Intern", domain: "Tech", duration: "3 Months", stipend: "₹15,000/mo", skills: ["JavaScript", "React", "Node.js"] },
  { id: 2, company: "PixelCraft", role: "UI/UX Design Intern", domain: "Design", duration: "2 Months", stipend: "₹10,000/mo", skills: ["Figma", "Adobe XD", "CSS"] },
  { id: 3, company: "DataMinds", role: "Data Science Intern", domain: "Tech", duration: "6 Months", stipend: "₹20,000/mo", skills: ["Python", "ML", "Pandas"] },
  { id: 4, company: "GrowthLab", role: "Marketing Intern", domain: "Marketing", duration: "2 Months", stipend: "₹8,000/mo", skills: ["SEO", "Content", "Analytics"] },
  { id: 5, company: "FinEdge", role: "Finance Intern", domain: "Finance", duration: "3 Months", stipend: "₹12,000/mo", skills: ["Excel", "Tally", "Accounting"] },
  { id: 6, company: "BuildStack", role: "Product Management Intern", domain: "Tech", duration: "4 Months", stipend: "₹18,000/mo", skills: ["Agile", "JIRA", "Research"] },
  { id: 7, company: "Creato", role: "Graphic Design Intern", domain: "Design", duration: "2 Months", stipend: "₹9,000/mo", skills: ["Photoshop", "Illustrator", "Canva"] },
  { id: 8, company: "Quantify", role: "Financial Analysis Intern", domain: "Finance", duration: "3 Months", stipend: "₹14,000/mo", skills: ["Excel", "Power BI", "SQL"] },
];

const statusMessages = {
  1: "Your application has been received and is in our queue. You will hear from us within 3 business days.",
  2: "Your profile is currently being reviewed by our hiring team. This typically takes 3–5 days.",
  3: "Congratulations! You have been shortlisted. Our team will reach out to schedule the next steps.",
  4: "Your interview has been scheduled. Check your email for meeting details and instructions.",
  5: "We are pleased to extend an offer! Please check your email for the official offer letter.",
};

let applications = JSON.parse(localStorage.getItem("internApplications") || "[]");
let applyForRole = null;

function saveApplications() {
  localStorage.setItem("internApplications", JSON.stringify(applications));
}

function goTo(page) {
  document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
  document.querySelectorAll(".nav-link").forEach(l => l.classList.remove("active"));
  document.getElementById("page-" + page).classList.add("active");
  document.querySelector(`[data-page="${page}"]`).classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });

  if (page === "status") renderAllApplications();
}

document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", function(e) {
    e.preventDefault();
    goTo(this.dataset.page);
  });
});

function renderListings(data) {
  const grid = document.getElementById("listingsGrid");
  grid.innerHTML = "";

  if (data.length === 0) {
    grid.innerHTML = '<div class="empty-state">No internships match your search.</div>';
    return;
  }

  data.forEach(item => {
    const card = document.createElement("div");
    card.className = "listing-card";
    card.innerHTML = `
      <div class="listing-company">${item.company}</div>
      <div class="listing-role">${item.role}</div>
      <div class="listing-tags">${item.skills.map(s => `<span class="tag">${s}</span>`).join("")}</div>
      <div class="listing-meta">
        <span>⏱ ${item.duration}</span>
        <span>💰 ${item.stipend}</span>
      </div>
      <button class="btn btn-primary" onclick="startApply('${item.role}', '${item.company}')">Apply Now</button>
    `;
    grid.appendChild(card);
  });
}

function filterListings() {
  const query = document.getElementById("searchBox").value.toLowerCase();
  const domain = document.getElementById("domainFilter").value;
  const filtered = internships.filter(i => {
    const matchSearch = i.role.toLowerCase().includes(query) || i.company.toLowerCase().includes(query);
    const matchDomain = domain === "" || i.domain === domain;
    return matchSearch && matchDomain;
  });
  renderListings(filtered);
}

function startApply(role, company) {
  applyForRole = role;
  const banner = document.getElementById("selectedRoleBanner");
  banner.style.display = "block";
  banner.textContent = `Applying for: ${role} at ${company}`;
  document.getElementById("fRole").value = role;
  goTo("apply");
}

function submitApplication() {
  const name = document.getElementById("fName").value.trim();
  const email = document.getElementById("fEmail").value.trim();
  const phone = document.getElementById("fPhone").value.trim();
  const college = document.getElementById("fCollege").value.trim();
  const enroll = document.getElementById("fEnroll").value.trim();
  const branch = document.getElementById("fBranch").value.trim();
  const year = document.getElementById("fYear").value;
  const cgpa = document.getElementById("fCgpa").value;
  const role = document.getElementById("fRole").value;
  const resume = document.getElementById("fResume").value.trim();
  const cover = document.getElementById("fCover").value.trim();
  const skills = document.getElementById("fSkills").value.trim();

  if (!name || !email || !phone || !college || !enroll || !branch || !year || !cgpa || !role || !resume) {
    alert("Please fill in all required fields before submitting.");
    return;
  }

  const appId = "APP-" + (1000 + applications.length + 1);
  const now = new Date();
  const dateStr = now.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });

  const app = {
    id: appId,
    name,
    email,
    phone,
    college,
    enroll,
    branch,
    year,
    cgpa,
    role,
    resume,
    cover,
    skills,
    date: dateStr,
    statusStep: 1,
  };

  applications.push(app);
  saveApplications();

  document.getElementById("modalAppId").textContent = appId;
  document.getElementById("successModal").style.display = "flex";
  resetForm();
}

function resetForm() {
  ["fName","fEmail","fPhone","fCollege","fEnroll","fBranch","fCgpa","fResume","fCover","fSkills"].forEach(id => {
    document.getElementById(id).value = "";
  });
  document.getElementById("fYear").value = "";
  document.getElementById("fRole").value = "";
  document.getElementById("selectedRoleBanner").style.display = "none";
  applyForRole = null;
}

function closeModal() {
  document.getElementById("successModal").style.display = "none";
  goTo("status");
}

function trackApplication() {
  const query = document.getElementById("trackId").value.trim().toUpperCase();
  const found = applications.find(a => a.id.toUpperCase() === query);
  const resultDiv = document.getElementById("statusResult");

  if (!found) {
    alert("No application found with that ID. Please check and try again.");
    resultDiv.style.display = "none";
    return;
  }

  document.getElementById("srName").textContent = found.name;
  document.getElementById("srRole").textContent = found.role;
  document.getElementById("srId").textContent = found.id;
  document.getElementById("srDate").textContent = found.date;
  document.getElementById("srNote").textContent = statusMessages[found.statusStep];

  for (let i = 1; i <= 5; i++) {
    const step = document.getElementById("ts" + i);
    step.classList.remove("done", "active");
    if (i <= found.statusStep - 1) step.classList.add("done");
    if (i === found.statusStep) step.classList.add("active");
  }

  for (let i = 1; i <= 4; i++) {
    const line = document.getElementById("tl" + i);
    line.classList.toggle("done", i < found.statusStep);
  }

  resultDiv.style.display = "block";
  resultDiv.scrollIntoView({ behavior: "smooth", block: "start" });
}

function renderAllApplications() {
  const listDiv = document.getElementById("allApplicationsList");
  listDiv.innerHTML = "";

  if (applications.length === 0) {
    listDiv.innerHTML = '<div class="empty-state" style="text-align:left; padding: 1rem 0;">No applications yet. Apply for an internship to see them here.</div>';
    return;
  }

  const stepLabels = ["", "Received", "Under Review", "Shortlisted", "Interview", "Offer Extended"];
  const badgeClasses = ["", "badge-received", "badge-review", "badge-shortlisted", "badge-interview", "badge-offer"];

  applications.forEach(app => {
    const item = document.createElement("div");
    item.className = "app-list-item";
    item.innerHTML = `
      <div class="ali-id">${app.id}</div>
      <div class="ali-name">${app.name}</div>
      <div class="ali-role">${app.role}</div>
      <span class="status-badge ${badgeClasses[app.statusStep]}">${stepLabels[app.statusStep]}</span>
    `;
    listDiv.appendChild(item);
  });
}

renderListings(internships);

if (applications.length === 0) {
  const demoApps = [
    { id: "APP-1001", name: "Arnav Chaudhary", email: "arnav@example.com", phone: "9876543210", college: "GGSIPU", enroll: "05514803123", branch: "CSE", year: "3rd Year", cgpa: "8.7", role: "Software Development Intern", resume: "https://github.com", cover: "I am passionate about software development.", skills: "HTML, CSS, JS", date: "10 Apr 2025", statusStep: 3 },
    { id: "APP-1002", name: "Riya Sharma", email: "riya@example.com", phone: "9123456789", college: "DTU", enroll: "22BCS120", branch: "IT", year: "2nd Year", cgpa: "9.1", role: "UI/UX Design Intern", resume: "https://drive.google.com", cover: "Design is my passion.", skills: "Figma, CSS", date: "12 Apr 2025", statusStep: 2 },
  ];
  applications = demoApps;
  saveApplications();
}
