
function inicializarMenu() {
    const menuToggle = document.getElementById("menu-toggle");
    const navMenu = document.getElementById("nav-menu");
    const navLinks = document.querySelectorAll(".nav-list a");
    const navBack = document.getElementById("nav-back");

    if (!menuToggle || !navMenu) {
        console.error("Botão ou menu não encontrado.");
        return;
    }

    function fecharMenu() {
        navMenu.classList.remove("active");
        menuToggle.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Abrir menu de navegação");
    }

    menuToggle.addEventListener("click", () => {
        const aberto = navMenu.classList.toggle("active");

        menuToggle.classList.toggle("active", aberto);
        menuToggle.setAttribute("aria-expanded", aberto);
        menuToggle.setAttribute(
            "aria-label",
            aberto ? "Fechar menu" : "Abrir menu de navegação"
        );
    });

    if (navBack) {
        navBack.addEventListener("click", fecharMenu);
    }

    navLinks.forEach(link => {
        link.addEventListener("click", fecharMenu);
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            fecharMenu();
        }
    });
}
