const menuIcon = document.querySelector(".menu-icon");
const menu = document.querySelector(".menu");

menuIcon.onclick = () => {
    menuIcon.classList.toggle("fa-x" );
    menu.classList.toggle("active");
}
