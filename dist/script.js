"use strict";
//Object.defineProperty(exports, "__esModule", { value: true });
class DevCardManager {
    developers;
    container;
    //classname 
    constructor() {
        this.developers = [];
        this.container = document.getElementById('Container');
    }
    async loadDevelopers() {
        try {
            const response = await fetch('devData.json');
            if (!response.ok) {
                throw new Error('Failed to load developer data');
            }
            this.developers = await response.json();
            console.log('Developers data loaded successfully!'); //debugging
        }
        catch (error) {
            console.error('Error loading developers data:', error); //debugging
            if (this.container) {
                this.container.innerHTML = '<p class="error">Error loading developer data. Please try again later.</p>';
            }
        }
    }
    createDevCard(developer) {
        const card = document.createElement('div');
        card.className = `dev-card ${developer.isActive ? 'active' : 'inactive'}`;
        const statusBadge = document.createElement('span');
        statusBadge.className = `status-badge ${developer.isActive ? 'active' : 'inactive'}`;
        statusBadge.innerHTML = developer.isActive ?
            '<i class="fas fa-check-circle"></i> Active' :
            '<i class="fas fa-pause-circle"></i> Inactive';
        const skillsHTML = developer.skills
            .map(skill => `<span class="skill-tag">${skill}</span>`)
            .join('');
        card.innerHTML = `
      <div class="card-header">
        <img src="${developer.pictureUrl}" alt="${developer.username}'s profile">
        ${statusBadge.outerHTML}
      </div>
      <div class="card-body">
        <h2 class="dev-name">${developer.username}</h2>
        <p class="dev-experience">
          <i class="fas fa-briefcase"></i> ${developer.yearsExperience} years experience
        </p>
        <div class="skills-section">
          <h3 class="skills-title"><i class="fas fa-code"></i> Skills</h3>
          <div class="skills-list">${skillsHTML}</div>
        </div>
        <p class="dev-bio">${developer.bio}</p>
        <div class="contact-info">
          <a href="mailto:${developer.email}" class="contact-link">
            <i class="fas fa-envelope"></i> Contact
          </a>
          <span><i class="fas fa-phone"></i> ${developer.phone}</span>
        </div>
      </div>
    `;
        return card;
    }
    displayAllCards() {
        if (!this.container)
            return;
        if (this.developers.length === 0) {
            this.container.innerHTML = '<p>No developers to display.</p>';
            return;
        }
        this.container.innerHTML = '';
        this.developers.forEach((dev) => {
            this.container.appendChild(this.createDevCard(dev));
        });
    }
    async initialize() {
        await this.loadDevelopers();
        this.displayAllCards();
    }
}
const manager = new DevCardManager();
manager.initialize();
//# sourceMappingURL=script.js.map