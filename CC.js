// Toggle projects
function toggleProjects() {
    const list = document.getElementById("projectList");
    list.style.display = list.style.display === "block" ? "none" : "block";
}

// Smooth scroll
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', e => {
        e.preventDefault();
        const target = document.querySelector(link.getAttribute('href'));
        window.scrollTo({
            top: target.offsetTop - 70,
            behavior: 'smooth'
        });
    });
});

// Dark mode
const darkBtn = document.createElement('button');
darkBtn.innerHTML = "🌙";
darkBtn.className = "dark-btn";
document.body.appendChild(darkBtn);

darkBtn.onclick = () => {
    document.body.classList.toggle('dark');
    darkBtn.innerHTML = document.body.classList.contains('dark') ? "☀️" : "🌙";
};

// Scroll animation
const reveals = document.querySelectorAll('.reveal');

function revealOnScroll() {
    reveals.forEach(el => {
        if (el.getBoundingClientRect().top < window.innerHeight - 100) {
            el.classList.add('active');
        }
    });
}
window.addEventListener('scroll', revealOnScroll);
revealOnScroll();
