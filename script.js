document.addEventListener('DOMContentLoaded', () => {
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Handle Project Modal
    const projectCards = document.querySelectorAll('.project-card');
    const modal = document.getElementById('project-modal');
    const modalContent = document.querySelector('.modal-body');
    const closeModalBtn = document.querySelector('.close-btn');

    const projectsData = {
        1: {
            title: "E-commerce Platform",
            description: "Developed a full-stack e-commerce site using Django, PostgreSQL, and Stripe for payments. Features include user authentication, a shopping cart, and an admin dashboard for managing products and orders.",
            liveLink: "#",
            githubLink: "#",
            technologies: ["Django", "Python", "PostgreSQL", "HTML", "CSS", "Stripe API"]
        },
        2: {
            title: "Blog Application",
            description: "A responsive blog platform built with Django. It supports user posts, comments, and a search function. The site is designed to be mobile-friendly and fast.",
            liveLink: "#",
            githubLink: "#",
            technologies: ["Django", "Python", "SQLite", "Bootstrap", "JavaScript"]
        }
        // Add more project data here
    };

    projectCards.forEach(card => {
        card.addEventListener('click', () => {
            const projectId = card.dataset.projectId;
            const project = projectsData[projectId];

            if (project) {
                modalContent.innerHTML = `
                    <h3>${project.title}</h3>
                    <p>${project.description}</p>
                    <div class="modal-links">
                        <a href="${project.liveLink}" target="_blank" class="btn btn-primary">Live Demo</a>
                        <a href="${project.githubLink}" target="_blank" class="btn btn-secondary">GitHub Repo</a>
                    </div>
                    <h4>Technologies Used:</h4>
                    <ul>
                        ${project.technologies.map(tech => <li>${tech}</li>).join('')}
                    </ul>
                `;
                modal.style.display = 'block';
            }
        });
    });

    closeModalBtn.addEventListener('click', () => {
        modal.style.display = 'none';
    });

    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });

    // Resume button functionality (change link below)
    document.getElementById('resume-btn').addEventListener('click', () => {
        const resumeURL = 'Javharacv.pdf'; // Replace with the actual URL to your resume
        window.open(resumeURL, '_blank');
    });
});