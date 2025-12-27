const table = document.getElementById("userstable");
const wsProtocol = location.protocol === "https:" ? "wss" : "ws";
const ws = new WebSocket(`${wsProtocol}://${location.host}`);

console.log(ws);

// HTTP FUNCTIONS

//Load users http
function loadUsers() {
  fetch("/api/get-users")
    .then((res) => res.json())
    .then((users) => {
      table.innerHTML = "";
      users.forEach((user) => {
        addRow(user);
      });
    });
}

// load users
document.addEventListener("DOMContentLoaded", () => {
  loadUsers();
});

//Add user http
function addUserHttp() {
  const user = {
    name: "User " + Math.floor(Math.random() * 100),
    email: "Email" + Date.now() + "@test.com",
    password: "123456",
  };

  fetch("/api/add-user", {
    method: "POST",
    headers: { "Content-type": "application/json" },
    body: JSON.stringify(user),
  })
    .then((res) => res.json())
    .then(() => {
      console.log("User added via HTTP");
    });
}

// Render a row
function addRow(user, highlight = false) {
  const tr = document.createElement("tr");
  if (highlight) tr.classList.add("new");

  tr.innerHTML = `
 <td> ${user.name}</td>
 <td> ${user.email}</td>
 `;
  table.appendChild(tr);
}

// web Socket

// onmessage  =>  broadcast دى مسئولة انها تسمع اللى هيطلع من ال
ws.onmessage = (event) => {
  const data = JSON.parse(event.data);
  console.log(event);

  if (data.type === "user_add") {
    console.log(data);

    addRow(data.payload, true);
  }
  // if (data.type === "user_add") {
  //   loadUsers(); //simple refresh
  // }
};
//
// function addUserwebsocket() {
//   const user = {
//     name: "User " + Math.floor(Math.random() * 100),
//     email: "Email" + Date.now() + "@test.com",
//     password: "123456",
//   };

//   fetch("/api/add-user-websocket", {
//     method: "POST",
//     headers: { "Content-type": "application/json" },
//     body: JSON.stringify(user),
//   })
//     .then((res) => res.json())
//     .then(() => {
//       console.log("User added via Websocket");
//     });
// }

//socket io impelmentation
const socket= io();

socket.on("userAdded",(user)=>{
  addRow(user,true);
});

function addUsersocketIO(){
  const user ={
    name: "User " + Math.floor(Math.random() * 100),
    email: "Email" + Date.now() + "@test.com",
    password: "123456",
  }
  socket.emit("addUser",user)
}