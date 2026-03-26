const model = {
currentView: "login",
currentUserId: null,
isAdminLoggedIn: false,

users: [],
lists: []
};

function renderApp() {
    const app = document.getElementById("app");

    if (model.currentView === "login") {
    app.innerHTML = loginView();
    }
    else if (model.currentView === "register") {
        app.innerHTML = registerView();
    }
     else if (model.currentView === "forgot") {
        app.innerHTML = forgotPasswordView();
    }
    else if (model.currentView === "user") {
        app.innerHTML = userView();
    }
    else if (model.currentView === "admin") {
        app.innerHTML = adminView();

    }
}

function loginView() {
    return `
<h1>Logg inn</h1>

<input id="loginUser" placeholder="Brukernavn">
<input id="loginPass" type="password" placeholder="Passord">

<button onclick="handleLogin()">Logg inn</button>

<p onclick="goToRegister()">Registrer deg</p>
<p onclick="goToForgot()">Glemt passord</p>
<p onclick="goToAdmin()">Admin</p>
`;
}

function registerView() {
    return `
<h1>Registrer deg</h1>
<input id="regUser" placeholder="Brukernavn">
<input id="regPass" type="password" placeholder="Passord">

<button onclick=handleRegister()">Opprett bruker</button>

<p onclick="goToLogin()">Tilbake</p>

;`
}

function forgotPasswordView() {
    return `
<h1>Glemt passord</h1>
<input placeholder="Skriv brukernavn">


<button onclick="alert('Ikke implementert enda😄')">
    Send nytt passord
    </button>

<button onclick="goToLogin()">Tilbake</button>
;`
}

function adminView() {
    return `
<h1>Admin panel</h1>


<button onclick="goToLogin()">Logg ut</button>

${model.users.map(user => `
    <div style="border:1px solid #ccc; margin:10px; padding:10px;">
    ${user.username}
    - ${user.isPremium ? "⭐️ Premium" : "Gratis"}

    <button onclick="togglePremium(${user.id})">
    Endre premium 
    </button>
    </div>
    `).join("")}
;`
}

renderApp();
