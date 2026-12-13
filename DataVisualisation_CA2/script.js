
/* animated typing */

const typingText = document.getElementById("typing-text");

const jobTitles = [
    "Aspiring Developer",
    "Computing Student",
    "Technology Enthusiast",
    "Machine Learning Learner"
];

let titleIndex = 0;
let characterIndex = 0;
let deleting = false;

function typeEffect() {

    const currentTitle = jobTitles[titleIndex];

    if (!deleting) {

        typingText.textContent = currentTitle.substring(0, characterIndex + 1);

        characterIndex++;

        if (characterIndex === currentTitle.length) {
            deleting = true;
            setTimeout(typeEffect, 1600);
            return;
        }

    } else {

        typingText.textContent = currentTitle.substring(0, characterIndex - 1);

        characterIndex--;

        if (characterIndex === 0) {
            deleting = false;
            titleIndex = (titleIndex + 1) % jobTitles.length;
        }

    }

    setTimeout(typeEffect, deleting ? 45 : 90);
}

if (typingText) {
    typeEffect();
}


/*project filter*/

const filterButtons = document.querySelectorAll(".filter-btn");
const projectItems = document.querySelectorAll(".project-item");
const noProjects = document.getElementById("no-projects");

filterButtons.forEach(button => {

    button.addEventListener("click", function () {

        const selectedFilter = this.dataset.filter;

        let visibleCount = 0;

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        this.classList.add("active");

        projectItems.forEach(project => {

            const category = project.dataset.category;

            if (selectedFilter === "all" || category === selectedFilter) {

                project.classList.remove("hidden");
                visibleCount++;

            } else {

                project.classList.add("hidden");

            }

        });

        noProjects.hidden = visibleCount !== 0;

    });

});


/* active nave highlight*/

const pageSections = document.querySelectorAll("section[id]");
const navigationLinks = document.querySelectorAll(".nav-link");

const sectionObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            const currentId = entry.target.getAttribute("id");

            navigationLinks.forEach(link => {

                link.classList.remove("active");

                if (link.getAttribute("href") === "#" + currentId) {
                    link.classList.add("active");
                }

            });

        }

    });

}, {
    rootMargin: "-30% 0px -60% 0px"
});

pageSections.forEach(section => {
    sectionObserver.observe(section);
});


/* back to top*/

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", function () {

    if (window.scrollY > 400) {
        backToTop.classList.add("visible");
    } else {
        backToTop.classList.remove("visible");
    }

});

backToTop.addEventListener("click", function () {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


/* current year */

const currentYear = document.getElementById("current-year");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}
