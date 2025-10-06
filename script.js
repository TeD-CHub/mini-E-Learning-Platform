document.addEventListener("DOMContentLoaded", () => {
  const courses = [
    {
      id: 1,
      title: "Introduction to Food Science",
      description: "Learn the fundamentals of food technology, safety, and processing.",
      lessons: ["What is Food Science?", "Nutrition Basics", "Food Safety", "Quality Control"]
    },
    {
      id: 2,
      title: "Web Development Basics",
      description: "Build your first website using HTML, CSS, and JavaScript.",
      lessons: ["HTML Essentials", "CSS Styling", "JavaScript Basics", "Deploying Your Site"]
    },
    {
      id: 3,
      title: "Sustainability & Innovation",
      description: "Explore sustainable technologies and green innovations.",
      lessons: ["Intro to Sustainability", "Renewable Energy", "Circular Economy", "Green Design"]
    }
  ];

  // Elements
  const authSection = document.getElementById("authSection");
  const usernameInput = document.getElementById("username");
  const loginBtn = document.getElementById("loginBtn");
  const logoutBtn = document.getElementById("logoutBtn");
  const courseListEl = document.getElementById("courseList");
  const courseDetailEl = document.getElementById("courseDetail");
  const userArea = document.getElementById("userArea");
  const currentUserDisplay = document.getElementById("currentUser");

  // --- LOGIN ---
  loginBtn.addEventListener("click", () => {
    const name = usernameInput.value.trim();
    if (!name) return alert("Please enter your name.");
    localStorage.setItem("currentUser", name);
    loadDashboard();
  });

  logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("currentUser");
    loadDashboard();
  });

  // --- Load Dashboard ---
  function loadDashboard() {
    const user = localStorage.getItem("currentUser");
    if (user) {
      authSection.classList.add("hidden");
      currentUserDisplay.textContent = `👋 ${user}`;
      logoutBtn.classList.remove("hidden");
      renderCourseList();
    } else {
      authSection.classList.remove("hidden");
      logoutBtn.classList.add("hidden");
      currentUserDisplay.textContent = "";
      courseListEl.classList.add("hidden");
      courseDetailEl.classList.add("hidden");
    }
  }

  // --- Render Courses ---
  function renderCourseList() {
    courseListEl.classList.remove("hidden");
    courseListEl.innerHTML = "";
    courses.forEach((course) => {
      const card = document.createElement("div");
      card.className = "course-card";

      const completed = localStorage.getItem(`course_${course.id}_completed`);
      const status = completed ? "Completed" : "In Progress";
      card.dataset.status = status;

      card.innerHTML = `
        <h3>${course.title}</h3>
        <p>${course.description}</p>
        <button class="btn">View Details</button>
      `;
      card.querySelector("button").addEventListener("click", () => viewCourse(course.id));
      courseListEl.appendChild(card);
    });
  }

  // --- View Course ---
  function viewCourse(id) {
    const course = courses.find((c) => c.id === id);
    if (!course) return;

    const stored = localStorage.getItem(`course_${id}_completedLessons`);
    const completedLessons = stored ? Number(stored) : 0;
    const progressPercent = Math.round((completedLessons / course.lessons.length) * 100);

    courseDetailEl.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:1rem;">
        <button class="btn small" id="backBtn">← Back</button>
        <button class="btn small" id="markBtn">Mark as Completed</button>
      </div>

      <h2>${course.title}</h2>
      <p>${course.description}</p>

      <div class="lessons">
        ${course.lessons.map((l, i) => `<div class="lesson">${i + 1}. ${l}</div>`).join("")}
      </div>

      <div class="progress-bar"><div class="progress" style="width:${progressPercent}%;"></div></div>
      <p>${completedLessons} of ${course.lessons.length} lessons completed</p>
    `;

    courseListEl.classList.add("hidden");
    courseDetailEl.classList.remove("hidden");

    document.getElementById("backBtn").addEventListener("click", goBack);
    document.getElementById("markBtn").addEventListener("click", () => markCompleted(id));
  }

  // --- Mark Course Completed ---
  function markCompleted(id) {
    const course = courses.find((c) => c.id === id);
    localStorage.setItem(`course_${id}_completed`, "true");
    localStorage.setItem(`course_${id}_completedLessons`, course.lessons.length);
    showToast(`🎉 You’ve completed "${course.title}"!`);
    viewCourse(id);
  }

  // --- Go Back ---
  function goBack() {
    courseDetailEl.classList.add("hidden");
    courseListEl.classList.remove("hidden");
    renderCourseList();
  }

  // --- Toast Helper ---
  function showToast(msg) {
    const toast = document.createElement("div");
    toast.textContent = msg;
    Object.assign(toast.style, {
      position: "fixed",
      bottom: "25px",
      left: "50%",
      transform: "translateX(-50%)",
      background: "rgba(0,0,0,0.85)",
      color: "#fff",
      padding: "10px 14px",
      borderRadius: "8px",
      zIndex: 9999,
      opacity: "0",
      transition: "opacity 0.3s ease"
    });
    document.body.appendChild(toast);
    requestAnimationFrame(() => (toast.style.opacity = "1"));
    setTimeout(() => {
      toast.style.opacity = "0";
      setTimeout(() => toast.remove(), 300);
    }, 2000);
  }

  loadDashboard();
});
