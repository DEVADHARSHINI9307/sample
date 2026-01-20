const themes = [
  {
    title: "Tech Zone 💻",
    desc: "Welcome to your personal tech website.",
    color: "#0ea5e9"
  },
  {
    title: "Creative Hub 🎨",
    desc: "A place to showcase creativity and art.",
    color: "#a855f7"
  },
  {
    title: "Travel Diary ✈️",
    desc: "Explore beautiful destinations around the world.",
    color: "#22c55e"
  },
  {
    title: "Fitness Life 💪",
    desc: "Stay healthy, strong, and motivated.",
    color: "#ef4444"
  }
];

// SIGN UP
function signup() {
  if (!user.value || !pass.value) {
    msg.innerText = "Enter username and password ❌";
    return;
  }

  if (localStorage.getItem(user.value)) {
    msg.innerText = "User already exists ❌";
    return;
  }

  const randomTheme = themes[Math.floor(Math.random() * themes.length)];

  localStorage.setItem(user.value, JSON.stringify({
    password: pass.value,
    theme: randomTheme
  }));

  msg.innerText = "Account created ✔️ Now login";
}

// LOGIN
function login() {
  const data = JSON.parse(localStorage.getItem(user.value));

  if (data && data.password === pass.value) {
    sessionStorage.setItem("user", user.value);
    window.location = "dashboard.html";
  } else {
    msg.innerText = "Invalid login ❌";
  }
}

// LOAD USER WEBSITE (DYNAMIC)
function loadSite() {
  const user = sessionStorage.getItem("user");
  if (!user) {
    window.location = "index.html";
    return;
  }

  const data = JSON.parse(localStorage.getItem(user));

  document.body.style.background = data.theme.color;
  title.innerText = data.theme.title;
  desc.innerText = data.theme.desc;
}

// LOGOUT
function logout() {
  sessionStorage.removeItem("user");
  window.location = "index.html";
}
