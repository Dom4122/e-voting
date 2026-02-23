async function register() {
  const res = await fetch("http://localhost:5000/api/auth/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      fullname: fullname.value,
      regno: reg.value,
      password: pass.value,
      department: dept.value
    })
  });

  alert("Registered Successfully");
  window.location = "index.html";
}

async function login() {
  const response = await fetch("http://localhost:5000/api/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      regno: regno.value,
      password: password.value
    })
  });

  const data = await response.json();
  localStorage.setItem("user", JSON.stringify(data));
  window.location = "vote.html";
}
