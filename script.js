// Dark/Light Mode Toggle
const toggleBtn = document.getElementById('toggleMode');
toggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    toggleBtn.textContent = document.body.classList.contains('dark-mode') ? '☀️' : '🌙';
});

// Dynamic Projects
const projects = [
    { 
        title: "FitGenie", 
        description: "AI-powered personalized diet and workout recommendation platform." 
    },
    { 
        title: "Driver Drowsiness Detection using IoT", 
        description: "Real-time monitoring system to prevent accidents using IoT sensors." 
    },
    { 
        title: "Apartment Visitor Management System", 
        description: "Web-based visitor tracking system for residential complexes." 
    },
    { 
        title: "BudgetBuddy (In Progress)", 
        description: "Daily expense tracker and budget planner." 
    },
    { 
        title: "DugoutDude (In Progress)", 
        description: "Manual cricket score updating application." 
    },
    { 
        title: "MindMate (In Progress)", 
        description: "Mental health tracker and journaling app." 
    },
    { 
        title: "Realtime Fish Mass & Live Movement Tracker (In Progress)", 
        description: "IoT project using IR sensors and cameras to track fish movement and mass in real time." 
    }
];

// Add projects to HTML dynamically
const projectList = document.getElementById('projectList');

projects.forEach(project => {
    const div = document.createElement('div');
    div.classList.add('project-item');
    div.innerHTML = `
        <h4>${project.title}</h4>
        <p>${project.description}</p>
    `;
    projectList.appendChild(div);
});

// Optional: Add LinkedIn icon dynamically anywhere (e.g., header or contact section)
const linkedinURL = "https://www.linkedin.com/in/aashikv14";
const headerContent = document.querySelector('header .header-content');

const linkedinLink = document.createElement('a');
linkedinLink.href = linkedinURL;
linkedinLink.target = "_blank";
linkedinLink.classList.add('linkedin-link');
linkedinLink.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="#0A66C2" viewBox="0 0 24 24">
<path d="M22.23 0H1.77C.792 0 0 .774 0 1.73v20.54C0 23.226.792 24 1.77 24h20.46c.978 0 1.77-.774 1.77-1.73V1.73C24 .774 23.208 0 22.23 0zM7.12 20.452H3.56V9h3.56v11.452zM5.34 7.57c-1.14 0-2.06-.93-2.06-2.07 0-1.143.92-2.073 2.06-2.073s2.06.93 2.06 2.073c0 1.14-.92 2.07-2.06 2.07zM20.452 20.452h-3.557v-5.605c0-1.336-.026-3.058-1.864-3.058-1.865 0-2.151 1.454-2.151 2.958v5.705h-3.557V9h3.414v1.561h.048c.476-.9 1.637-1.846 3.37-1.846 3.602 0 4.27 2.372 4.27 5.457v6.28z"/>
</svg> LinkedIn`;

headerContent.appendChild(linkedinLink);
