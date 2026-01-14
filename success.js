const userTable = async () => {
  const res = await fetch("http://localhost:8000/users");
  const users = await res.json();

  const tbody = document.querySelector("#table tbody");
  tbody.innerHTML = "";

  users.forEach((u) => {
    tbody.innerHTML += `
      <tr>
        <td>${u.id}</td>
        <td>${u.username}</td>
        <td>${u.password}</td>
        <td>
          <button class="btn-delete" data-id="${u.id}">Xoá</button>
        </td>
      </tr>
    `;
  });

  // gắn sự kiện xoá
  document.querySelectorAll(".btn-delete").forEach((btn) => {
    btn.addEventListener("click", () => {
      handleDelete(btn.dataset.id);
    });
  });
};

userTable();

const handleDelete = async (id) => {
  await fetch(`http://localhost:8000/users/${id}`, {
    method: "DELETE",
  });
  userTable();
};
