

const header = document.querySelector("header");


window.addEventListener("scroll", function () {

    header.classList.toggle(
        "on",
        window.scrollY > 100
    );

});


function moveToSection(target) {

    if (!target) return;

    target.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

}



const menuItems =
    document.querySelectorAll("nav ul > li > a");


menuItems.forEach(function (item) {

    item.addEventListener("click", function (e) {

        e.preventDefault();

        const target =
            document.querySelector(
                this.getAttribute("href")
            );

        moveToSection(target);

        /* 모바일 메뉴 닫기 */
        header.classList.remove("open");

    });

});



const downButtons =
    document.querySelectorAll(".btnDown");


downButtons.forEach(function (btn) {

    btn.addEventListener("click", function () {

        const currentSection =
            this.closest("section");

        const nextSection =
            currentSection.nextElementSibling;

        moveToSection(nextSection);

    });

});



const trigger =
    document.querySelector(".trigger");


trigger.addEventListener("click", function (e) {

    e.preventDefault();

    header.classList.toggle("open");

});



const navWrap =
    document.querySelector(".nav_wrap");


navWrap.addEventListener("click", function (e) {

    if (e.target === navWrap) {

        header.classList.remove("open");

    }

});