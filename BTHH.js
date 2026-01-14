const btnl = document.getElementById("loginbtn");
const btns = document.getElementById("savebtn");
const TkInput = document.getElementById("TK");
const MkInput = document.getElementById("MK");
// random id
function getRandomInt(min, max) {
  min = Math.ceil(min);
  max = Math.floor(max);
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
// Save Tk và Mk
btns.addEventListener("click", async () => {
  const user = TkInput.value.trim();
  const pass = MkInput.value.trim();

  // check trùng tên từ server
  const res = await fetch("c");
  const users = await res.json();
  const tkExist = users.some((u) => u.username === user);

  if (tkExist) {
    alert("Tài khoản đã tồn tại!");
    return;
  }

  await fetch("http://localhost:8000/users", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username: user, password: pass }),
  });

  alert("Đã lưu tài khoản!");
});

// Đăng Nhập
btnl.addEventListener("click", async () => {
  const user = TkInput.value.trim();
  const pass = MkInput.value.trim();

  const res = await fetch("http://localhost:8000/users");
  const users = await res.json();

  const found = users.find((u) => u.username === user && u.password === pass);

  if (found) {
    localStorage.setItem("loginUser", JSON.stringify(found)); // giữ phiên đăng nhập
    window.location.href = "success.html";
  } else {
    alert("Sai tài khoản hoặc mật khẩu!");
  }
});
