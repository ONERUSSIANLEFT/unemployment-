// Sample gig data (in real app, this would come from a backend)
let gigs = [
    {
        id: 1,
        title: "Emergency Plumber",
        category: "repair",
        description: "Fix leaking pipes, burst taps, toilet repairs. Available in Lilongwe Area 49.",
        price: 15000,
        location: "lilongwe",
        phone: "0999123456",
        name: "John Banda"
    },
    {
        id: 2,
        title: "Logo Design",
        category: "design",
        description: "Professional logo for your business. 3 concepts included.",
        price: 25000,
        location: "blantyre",
        phone: "0888123456",
        name: "Sarah Phiri"
    },
    {
        id: 3,
        title: "Computer Repair & IT Support",
        category: "tech",
        description: "Virus removal, Windows installation, hardware repair.",
        price: 20000,
        location: "lilongwe",
        phone: "0999765432",
        name: "Mike Chisale"
    },
    {
        id: 4,
        title: "English & Math Tutor",
        category: "tutoring",
        description: "Primary and secondary school tutoring. Home visits available.",
        price: 12000,
        location: "mzuzu",
        phone: "0888234567",
        name: "Grace Mwale"
    },
    {
        id: 5,
        title: "Content Writer",
        category: "writing",
        description: "Blog posts, articles, website content in English.",
        price: 18000,
        location: "zomba",
        phone: "0999345678",
        name: "David Kachingwe"
    }
];

// Jobs posted by customers (stored in localStorage)
let jobs = [];

// Load jobs from localStorage
function loadJobs() {
    const stored = localStorage.getItem('gigmalawi_jobs');
    if (stored) {
        jobs = JSON.parse(stored);
        displayRecentJobs();
    }
}

// Save jobs to localStorage
function saveJobs() {
    localStorage.setItem('gigmalawi_jobs', JSON.stringify(jobs));
    displayRecentJobs();
}

// Display gigs
function displayGigs() {
    const container = document.getElementById('gigs-container');
    const searchTerm = document.getElementById('search').value.toLowerCase();
    const category = document.getElementById('category-filter').value;
    const location = document.getElementById('location-filter').value;
    
    let filtered = gigs;
    
    if (searchTerm) {
        filtered = filtered.filter(gig => 
            gig.title.toLowerCase().includes(searchTerm) || 
            gig.description.toLowerCase().includes(searchTerm)
        );
    }
    
    if (category !== 'all') {
        filtered = filtered.filter(gig => gig.category === category);
    }
    
    if (location !== 'all') {
        filtered = filtered.filter(gig => gig.location === location);
    }
    
    if (filtered.length === 0) {
        container.innerHTML = '<div class="loading">No gigs found. Be the first to list one!</div>';
        return;
    }
    
    container.innerHTML = filtered.map(gig => `
        <div class="gig-card">
            <div class="gig-category">${getCategoryIcon(gig.category)} ${getCategoryName(gig.category)}</div>
            <div class="gig-title">${escapeHtml(gig.title)}</div>
            <div class="gig-description">${escapeHtml(gig.description)}</div>
            <div class="gig-details">
                <div>
                    <div class="gig-price">MWK ${gig.price.toLocaleString()}</div>
                    <div class="gig-location">📍 ${getLocationName(gig.location)}</div>
                </div>
                <button class="contact-btn" onclick="contactWorker('${gig.phone}', '${gig.title}')">📞 Contact</button>
            </div>
        </div>
    `).join('');
}

// Helper functions
function getCategoryIcon(category) {
    const icons = {
        repair: '🔧',
        design: '🎨',
        writing: '✍️',
        tutoring: '📚',
        tech: '💻',
        other: '📦'
    };
    return icons[category] || '📦';
}

function getCategoryName(category) {
    const names = {
        repair: 'Repair',
        design: 'Design',
        writing: 'Writing',
        tutoring: 'Tutoring',
        tech: 'Tech',
        other: 'Other'
    };
    return names[category] || category;
}

function getLocationName(location) {
    const names = {
        lilongwe: 'Lilongwe',
        blantyre: 'Blantyre',
        mzuzu: 'Mzuzu',
        zomba: 'Zomba',
        other: 'Other'
    };
    return names[location] || location;
}

function escapeHtml(str) {
    return str.replace(/[&<>]/g, function(m) {
        if (m === '&') return '&amp;';
        if (m === '<') return '&lt;';
        if (m === '>') return '&gt;';
        return m;
    });
}

function contactWorker(phone, title) {
    window.location.href = `tel:${phone}`;
    // Also show WhatsApp option
    if (confirm(`Contact ${title} provider via WhatsApp?`)) {
        window.location.href = `https://wa.me/265${phone.slice(-9)}`;
    }
}

// Display recent jobs
function displayRecentJobs() {
    const container = document.getElementById('recent-jobs-list');
    if (!container) return;
    
    if (jobs.length === 0) {
        container.innerHTML = '<p>No jobs posted yet. Be the first!</p>';
        return;
    }
    
    const recent = jobs.slice(-5).reverse();
    container.innerHTML = recent.map(job => `
        <div class="job-item">
            <strong>${escapeHtml(job.title)}</strong><br>
            Budget: MWK ${job.budget.toLocaleString()} | 📍 ${getLocationName(job.location)}<br>
            <small>Posted: ${new Date(job.date).toLocaleDateString()}</small>
        </div>
    `).join('');
}

// Post a job
function postJob(event) {
    event.preventDefault();
    
    const job = {
        id: Date.now(),
        title: document.getElementById('job-title').value,
        category: document.getElementById('job-category').value,
        description: document.getElementById('job-description').value,
        budget: parseInt(document.getElementById('job-budget').value),
        location: document.getElementById('job-location').value,
        phone: document.getElementById('customer-phone').value,
        date: new Date().toISOString()
    };
    
    jobs.push(job);
    saveJobs();
    
    alert(`Job posted successfully!\n\nWe'll notify gig workers in ${getLocationName(job.location)}.`);
    event.target.reset();
    
    // Switch to browse tab
    document.querySelector('[data-tab="browse"]').click();
}

// List a gig
function listGig(event) {
    event.preventDefault();
    
    const newGig = {
        id: Date.now(),
        title: document.getElementById('gig-title').value,
        category: document.getElementById('gig-category').value,
        description: document.getElementById('gig-description').value,
        price: parseInt(document.getElementById('gig-price').value),
        location: document.getElementById('gig-location').value,
        phone: document.getElementById('worker-phone').value,
        name: document.getElementById('worker-name').value
    };
    
    gigs.push(newGig);
    displayGigs();
    
    alert(`Gig listed successfully!\n\nCustomers can now find your ${newGig.title} service.`);
    
    // Close modal
    document.getElementById('gig-modal').style.display = 'none';
    event.target.reset();
    
    // Switch to browse tab
    document.querySelector('[data-tab="browse"]').click();
}

// Tab switching
function setupTabs() {
    const tabs = document.querySelectorAll('.nav-btn');
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const tabId = tab.getAttribute('data-tab');
            
            // Update active tab button
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            // Show corresponding content
            document.querySelectorAll('.tab-content').forEach(content => {
                content.classList.remove('active');
            });
            document.getElementById(`${tabId}-tab`).classList.add('active');
        });
    });
}

// Modal handling
function setupModal() {
    const modal = document.getElementById('gig-modal');
    const btn = document.getElementById('become-worker-btn');
    const close = document.querySelector('.close');
    
    if (btn) {
        btn.onclick = () => modal.style.display = 'block';
    }
    
    if (close) {
        close.onclick = () => modal.style.display = 'none';
    }
    
    window.onclick = (event) => {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    };
}

// Initialize
function init() {
    setupTabs();
    setupModal();
    loadJobs();
    displayGigs();
    
    // Form submissions
    const jobForm = document.getElementById('job-form');
    if (jobForm) {
        jobForm.addEventListener('submit', postJob);
    }
    
    const gigForm = document.getElementById('gig-form');
    if (gigForm) {
        gigForm.addEventListener('submit', listGig);
    }
    
    // Search/filter listeners
    document.getElementById('search')?.addEventListener('input', displayGigs);
    document.getElementById('category-filter')?.addEventListener('change', displayGigs);
    document.getElementById('location-filter')?.addEventListener('change', displayGigs);
}

// Run when page loads
document.addEventListener('DOMContentLoaded', init);