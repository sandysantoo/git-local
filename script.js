// 1. PROJECT DATA
const myProjects = [
    {
        title: "Zepto E-commerce Data Analysis",
        image: "zepto-project.jpg", 
        domain: "Domain/Function: Ecommerce",
        github: "https://github.com/sandysantoo/Zepto-E-commerce-SQL-Data-Analysis-Project"
    },
    {
        title: "Student Performance Analytics Dashboard",
        image: "student-performance.jpg", 
        domain: "Domain/Function: Education / ETL",
        github: "https://github.com/sandysantoo/Student-Performance-Analytics-Dashboard"
    },
    {
        title: "Banking Risk & Customer Analysis",
        image: "banking-analysis.jpg", 
        domain: "Domain/Function: Banking / Risk",
        github: "https://github.com/sandysantoo/Banking-Risk-Customer-Analysis"
    }
];

// 2. INITIALIZE PROJECTS GRID
function init() {
    const grid = document.getElementById('project-grid');
    if (!grid) return;

    let html = "";
    myProjects.forEach(p => {
        html += `
            <div class="card">
                <img src="${p.image}" class="project-img" alt="${p.title}" 
                     onerror="this.onerror=null;this.src='https://via.placeholder.com/400x225?text=Project+Preview'">
                <div class="card-body">
                    <h3>${p.title}</h3>
                    <p class="domain">${p.domain}</p>
                    <div class="card-footer">
                        <a href="${p.github}" target="_blank" class="btn-work-attractive">
                            See My Work <i class="fas fa-arrow-right"></i>
                        </a>
                    </div>
                </div>
            </div>`;
    });
    grid.innerHTML = html;
}

// 3. MODAL FUNCTIONS FOR CERTIFICATES (IMAGE POPUP)
function openModal(imagePath) {
    const modal = document.getElementById('certModal');
    const modalImg = document.getElementById('modalImage');
    
    if (!modal || !modalImg) return;

    // Set the source of the image in the modal
    modalImg.src = imagePath;
    
    // Show the modal using flex (to match your CSS alignment)
    modal.style.display = 'flex';
    
    // Disable scrolling on the main page
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    const modal = document.getElementById('certModal');
    if (!modal) return;
    
    // Hide the modal
    modal.style.display = 'none';
    
    // Enable scrolling again
    document.body.style.overflow = 'auto';
}

// 4. EVENT LISTENERS
window.addEventListener('DOMContentLoaded', init);

// Close modal if user clicks outside the image
window.addEventListener('click', (event) => {
    const modal = document.getElementById('certModal');
    if (event.target == modal) {
        closeModal();
    }
});