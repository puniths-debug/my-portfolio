document.addEventListener('DOMContentLoaded', () => {
    loadProjects();
    setupThemeToggle();
    setupContactForm();
});

// 1. Load Projects from JSON
async function loadProjects() {
    const container = document.getElementById('projects-container');
    
    try {
        // Note: Fetching local JSON requires a local server (Live Server extension)
        const response = await fetch('projects.json');
        const projects = await response.json();

        container.innerHTML = ''; // Clear loading text

        projects.forEach(project => {
            const card = document.createElement('div');
            card.className = 'project-card';
            
            card.innerHTML = `
                <img src="${project.image}" alt="${project.title}" class="project-img">
                <div class="project-info">
                    <h3>${project.title}</h3>
                    <p>${project.description}</p>
                    <div class="tags" style="margin: 10px 0;">
                        ${project.tech.map(t => `<span>${t}</span>`).join('')}
                    </div>
                    <div class="project-links">
                        <a href="${project.github}" target="_blank">GitHub</a>
                        <a href="${project.demo}" target="_blank">Live Demo</a>
                    </div>
                </div>
            `;
            container.appendChild(card);
        });
    } catch (error) {
        container.innerHTML = '<p>Failed to load projects. Please check console.</p>';
        console.error('Error loading projects:', error);
    }
}

// 2. Dark Mode Toggle
function setupThemeToggle() {
    const toggleBtn = document.getElementById('theme-toggle');
    const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');
    
    // Check local storage or system preference
    const currentTheme = localStorage.getItem('theme');
    
    if (currentTheme === 'dark' || (!currentTheme && prefersDarkScheme.matches)) {
        document.documentElement.setAttribute('data-theme', 'dark');
        toggleBtn.textContent = '☀️';
    }

    toggleBtn.addEventListener('click', () => {
        let theme = document.documentElement.getAttribute('data-theme');
        
        if (theme === 'dark') {
            document.documentElement.setAttribute('data-theme', 'light');
            localStorage.setItem('theme', 'light');
            toggleBtn.textContent = '🌙';
        } else {
            document.documentElement.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
            toggleBtn.textContent = '☀️';
        }
    });
}

// 3. Contact Form Handler
function setupContactForm() {
    const form = document.getElementById('contact-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Thanks for your message! This is a demo form.');
            form.reset();
        });
    }
}
