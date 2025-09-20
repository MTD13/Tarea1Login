const wrapper = document.querySelector('.wrapper');

/*function registerActive() {
    wrapper.classList.toggle("active");
}

function loginActive() {
    wrapper.classList.toggle("active");
}

function forgotActive() {
    wrapper.classList.toggle("active");
}*/


function registerActive() {
    wrapper.classList.remove("active-forgot");  // aseguramos que "forgot" esté apagado
    wrapper.classList.add("active-register");   // encendemos el de registro
}

function loginActive() {
    wrapper.classList.add("active-login");
    wrapper.classList.remove("active-register"); // apagamos
    wrapper.classList.remove("active-forgot");
    wrapper.classList.remove("active-newpassword"); 
    
}

function forgotActive() {
    wrapper.classList.remove("active-register"); // apagamos registro
    wrapper.classList.add("active-forgot");      // encendemos forgot
}

function newpasswordActive() {
    wrapper.classList.remove("active-login", "active-register", "active-forgot");
    wrapper.classList.add("active-newpassword");
}