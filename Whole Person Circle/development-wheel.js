// Wheel Data
const wheelSegments = [
    {
        id: "reflect",
        title: "i-Reflect",
        shortTitle: "Reflect",
        color: "hsl(270, 60%, 65%)",
        gradientStart: "hsl(270, 70%, 75%)",
        gradientEnd: "hsl(280, 50%, 55%)",
        description: "Deep self-awareness and mindful introspection. Understanding your values, beliefs, and inner landscape.",
        growthLooks: "Regular journaling, meditation practice, seeking feedback, and honest self-evaluation become natural habits.",
        activities: [
            "Daily journaling practice",
            "Mindfulness meditation",
            "Values clarification exercises",
            "Feedback reflection sessions"
        ],
        icon: "🪞"
    },
    {
        id: "experience",
        title: "i-Experience",
        shortTitle: "Experience",
        color: "hsl(15, 85%, 60%)",
        gradientStart: "hsl(20, 90%, 70%)",
        gradientEnd: "hsl(10, 80%, 50%)",
        description: "Embracing new adventures and learning through doing. Stepping outside comfort zones to discover possibilities.",
        growthLooks: "Actively seeking new challenges, travel, diverse perspectives, and hands-on learning opportunities.",
        activities: [
            "Travel to new places",
            "Try a new skill monthly",
            "Attend diverse events",
            "Volunteer in unfamiliar settings"
        ],
        icon: "🌍"
    },
    {
        id: "grow",
        title: "i-Grow",
        shortTitle: "Grow",
        color: "hsl(150, 55%, 50%)",
        gradientStart: "hsl(155, 60%, 60%)",
        gradientEnd: "hsl(145, 50%, 40%)",
        description: "Continuous learning and personal evolution. Developing skills, knowledge, and capabilities intentionally.",
        growthLooks: "Committed to lifelong learning, embracing failures as lessons, and consistently pushing personal boundaries.",
        activities: [
            "Read 20+ books yearly",
            "Take online courses",
            "Find a mentor",
            "Set quarterly growth goals"
        ],
        icon: "🌱"
    },
    {
        id: "lead",
        title: "i-Lead",
        shortTitle: "Lead",
        color: "hsl(210, 70%, 55%)",
        gradientStart: "hsl(215, 75%, 65%)",
        gradientEnd: "hsl(205, 65%, 45%)",
        description: "Inspiring and guiding others with integrity. Taking responsibility and creating positive change.",
        growthLooks: "Leading by example, developing emotional intelligence, making decisions confidently, and empowering others.",
        activities: [
            "Lead a team project",
            "Public speaking practice",
            "Mentoring others",
            "Strategic planning exercises"
        ],
        icon: "🧭"
    },
    {
        id: "connect",
        title: "i-Connect",
        shortTitle: "Connect",
        color: "hsl(340, 65%, 60%)",
        gradientStart: "hsl(345, 70%, 70%)",
        gradientEnd: "hsl(335, 60%, 50%)",
        description: "Building meaningful relationships and community. Fostering empathy, trust, and belonging.",
        growthLooks: "Deep listening, vulnerability in relationships, strong support networks, and genuine care for others.",
        activities: [
            "Schedule regular check-ins",
            "Practice active listening",
            "Join community groups",
            "Express gratitude daily"
        ],
        icon: "💫"
    },
    {
        id: "create",
        title: "i-Create",
        shortTitle: "Create",
        color: "hsl(45, 85%, 55%)",
        gradientStart: "hsl(50, 90%, 65%)",
        gradientEnd: "hsl(40, 80%, 45%)",
        description: "Bringing ideas to life through innovation and expression. Contributing unique value to the world.",
        growthLooks: "Regular creative practice, sharing work publicly, embracing iteration, and solving problems innovatively.",
        activities: [
            "Start a creative project",
            "Brainstorm daily",
            "Share your creations",
            "Collaborate on innovations"
        ],
        icon: "✨"
    }
];

// Default ratings
const defaultRatings = {
    reflect: 3,
    experience: 3,
    grow: 3,
    lead: 3,
    connect: 3,
    create: 3
};

// Development Wheel Class
class DevelopmentWheel {
    constructor(container) {
        this.container = container;
        this.ratings = { ...defaultRatings };
        this.activeSegment = null;
        this.isPanelOpen = false;
        this.activeLayer = "all";
        this.isMobile = window.innerWidth < 768;
        
        this.init();
        this.setupEventListeners();
    }

    init() {
        this.renderWheel();
        this.updateProfileSummary();
        this.setupMobileListener();
    }

    setupMobileListener() {
        window.addEventListener('resize', () => {
            this.isMobile = window.innerWidth < 768;
            if (this.isPanelOpen) {
                this.updatePanelPosition();
            }
        });
    }

    setupEventListeners() {
        // Layer toggle buttons
        const layerButtons = this.container.querySelectorAll('.layer-btn');
        layerButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const layer = btn.dataset.layer;
                this.setActiveLayer(layer);
            });
        });

        // Panel close button
        const closeBtn = this.container.querySelector('#panel-close');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => this.closePanel());
        }

        // Panel overlay click
        const overlay = this.container.querySelector('#panel-overlay');
        if (overlay) {
            overlay.addEventListener('click', (e) => {
                if (e.target === overlay) {
                    this.closePanel();
                }
            });
        }

        // Keyboard support
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.isPanelOpen) {
                this.closePanel();
            }
        });
    }

    setActiveLayer(layer) {
        this.activeLayer = layer;
        
        // Update button states
        const layerButtons = this.container.querySelectorAll('.layer-btn');
        layerButtons.forEach(btn => {
            if (btn.dataset.layer === layer) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });

        // Re-render wheel to show/hide layers
        this.renderWheel();
    }

    polarToCartesian(cx, cy, radius, angle) {
        const rad = (angle * Math.PI) / 180;
        return {
            x: cx + radius * Math.cos(rad),
            y: cy + radius * Math.sin(rad)
        };
    }

    createArcPath(innerRadius, outerRadius, startAngle, endAngle) {
        const centerX = 200;
        const centerY = 200;
        const anglePerSegment = endAngle - startAngle;
        
        const start1 = this.polarToCartesian(centerX, centerY, innerRadius, startAngle);
        const end1 = this.polarToCartesian(centerX, centerY, innerRadius, endAngle);
        const start2 = this.polarToCartesian(centerX, centerY, outerRadius, startAngle);
        const end2 = this.polarToCartesian(centerX, centerY, outerRadius, endAngle);
        
        const largeArc = anglePerSegment > 180 ? 1 : 0;
        
        return `
            M ${start2.x} ${start2.y}
            A ${outerRadius} ${outerRadius} 0 ${largeArc} 1 ${end2.x} ${end2.y}
            L ${end1.x} ${end1.y}
            A ${innerRadius} ${innerRadius} 0 ${largeArc} 0 ${start1.x} ${start1.y}
            Z
        `;
    }

    shouldShowLayer(layer) {
        if (this.activeLayer === "all") return true;
        return this.activeLayer === layer;
    }

    renderWheel() {
        const segmentsContainer = this.container.querySelector('#wheel-segments');
        if (!segmentsContainer) return;

        // Clear existing segments
        segmentsContainer.innerHTML = '';

        const total = wheelSegments.length;
        const anglePerSegment = 360 / total;
        const centerX = 200;
        const centerY = 200;

        // Layer radii
        const coreInner = 60;
        const coreOuter = 100;
        const personalInner = 100;
        const personalOuter = 150;
        const communityInner = 150;
        const communityOuter = 190;

        wheelSegments.forEach((segment, index) => {
            const startAngle = index * anglePerSegment - 90;
            const endAngle = startAngle + anglePerSegment;
            const rating = this.ratings[segment.id];
            const ratingOpacity = 0.3 + (rating / 5) * 0.7;
            const isActive = this.activeSegment?.id === segment.id;

            // Label position
            const labelAngle = startAngle + anglePerSegment / 2;
            const labelRadius = 125;
            const labelPos = this.polarToCartesian(centerX, centerY, labelRadius, labelAngle);

            // Create group for segment
            const group = document.createElementNS('http://www.w3.org/2000/svg', 'g');
            group.setAttribute('class', `wheel-segment ${isActive ? 'active' : ''}`);
            group.setAttribute('data-segment-id', segment.id);
            group.setAttribute('role', 'button');
            group.setAttribute('tabindex', '0');
            group.setAttribute('aria-label', `${segment.title} - Rating: ${rating} out of 5`);

            // Add click handler
            group.addEventListener('click', () => this.handleSegmentClick(segment));
            group.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    this.handleSegmentClick(segment);
                }
            });

            // Create gradients and filters
            const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
            
            const gradient = document.createElementNS('http://www.w3.org/2000/svg', 'linearGradient');
            gradient.setAttribute('id', `gradient-${segment.id}`);
            gradient.setAttribute('x1', '0%');
            gradient.setAttribute('y1', '0%');
            gradient.setAttribute('x2', '100%');
            gradient.setAttribute('y2', '100%');
            
            const stop1 = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
            stop1.setAttribute('offset', '0%');
            stop1.setAttribute('stop-color', segment.gradientStart);
            const stop2 = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
            stop2.setAttribute('offset', '100%');
            stop2.setAttribute('stop-color', segment.gradientEnd);
            
            gradient.appendChild(stop1);
            gradient.appendChild(stop2);
            defs.appendChild(gradient);
            group.appendChild(defs);

            // Core layer
            if (this.shouldShowLayer("core")) {
                const corePath = document.createElementNS('http://www.w3.org/2000/svg', 'path');
                corePath.setAttribute('d', this.createArcPath(coreInner, coreOuter, startAngle, endAngle));
                corePath.setAttribute('fill', `url(#gradient-${segment.id})`);
                corePath.setAttribute('opacity', ratingOpacity * 0.9);
                group.appendChild(corePath);
            }

            // Personal development layer
            if (this.shouldShowLayer("personal")) {
                const personalPath = document.createElementNS('http://www.w3.org/2000/svg', 'path');
                personalPath.setAttribute('d', this.createArcPath(personalInner, personalOuter, startAngle, endAngle));
                personalPath.setAttribute('fill', `url(#gradient-${segment.id})`);
                personalPath.setAttribute('opacity', ratingOpacity * 0.7);
                group.appendChild(personalPath);
            }

            // Community impact layer
            if (this.shouldShowLayer("community")) {
                const communityPath = document.createElementNS('http://www.w3.org/2000/svg', 'path');
                communityPath.setAttribute('d', this.createArcPath(communityInner, communityOuter, startAngle, endAngle));
                communityPath.setAttribute('fill', `url(#gradient-${segment.id})`);
                communityPath.setAttribute('opacity', ratingOpacity * 0.5);
                group.appendChild(communityPath);
            }

            // Segment divider
            const dividerStart = this.polarToCartesian(centerX, centerY, coreInner, startAngle);
            const dividerEnd = this.polarToCartesian(centerX, centerY, communityOuter, startAngle);
            const divider = document.createElementNS('http://www.w3.org/2000/svg', 'line');
            divider.setAttribute('x1', dividerStart.x);
            divider.setAttribute('y1', dividerStart.y);
            divider.setAttribute('x2', dividerEnd.x);
            divider.setAttribute('y2', dividerEnd.y);
            divider.setAttribute('stroke', 'white');
            divider.setAttribute('stroke-width', '2');
            divider.setAttribute('opacity', '0.6');
            group.appendChild(divider);

            // Icon
            const iconText = document.createElementNS('http://www.w3.org/2000/svg', 'text');
            iconText.setAttribute('x', labelPos.x);
            iconText.setAttribute('y', labelPos.y - 8);
            iconText.setAttribute('text-anchor', 'middle');
            iconText.setAttribute('font-size', '20');
            iconText.setAttribute('class', 'pointer-events-none select-none');
            iconText.textContent = segment.icon;
            group.appendChild(iconText);

            // Label
            const labelText = document.createElementNS('http://www.w3.org/2000/svg', 'text');
            labelText.setAttribute('x', labelPos.x);
            labelText.setAttribute('y', labelPos.y + 12);
            labelText.setAttribute('text-anchor', 'middle');
            labelText.setAttribute('font-size', '10');
            labelText.setAttribute('font-weight', '600');
            labelText.setAttribute('fill', 'hsl(var(--foreground))');
            labelText.setAttribute('opacity', '0.9');
            labelText.setAttribute('class', 'pointer-events-none select-none');
            labelText.textContent = segment.shortTitle;
            group.appendChild(labelText);

            segmentsContainer.appendChild(group);
        });
    }

    handleSegmentClick(segment) {
        this.activeSegment = segment;
        this.openPanel();
    }

    openPanel() {
        this.isPanelOpen = true;
        this.updatePanelContent();
        this.updatePanelPosition();
        
        const overlay = this.container.querySelector('#panel-overlay');
        if (overlay) {
            overlay.classList.add('open');
        }
    }

    closePanel() {
        this.isPanelOpen = false;
        const overlay = this.container.querySelector('#panel-overlay');
        if (overlay) {
            overlay.classList.remove('open');
        }
        setTimeout(() => {
            this.activeSegment = null;
            this.renderWheel(); // Re-render to remove active state
        }, 300);
    }

    updatePanelPosition() {
        const panelContainer = this.container.querySelector('#panel-container');
        if (!panelContainer) return;

        if (this.isMobile) {
            panelContainer.classList.remove('right');
            panelContainer.classList.add('bottom');
        } else {
            panelContainer.classList.remove('bottom');
            panelContainer.classList.add('right');
        }
    }

    updatePanelContent() {
        if (!this.activeSegment) return;

        const panelContent = this.container.querySelector('#panel-content');
        if (!panelContent) return;

        const segment = this.activeSegment;
        const rating = this.ratings[segment.id];

        panelContent.innerHTML = `
            <div class="panel-gradient-bar" style="background: linear-gradient(to right, ${segment.gradientStart}, ${segment.gradientEnd})"></div>
            <div class="panel-header">
                <span class="panel-icon">${segment.icon}</span>
                <h2 class="panel-title" style="color: ${segment.color}">${segment.title}</h2>
            </div>
            <p class="panel-description">${segment.description}</p>
            <div class="panel-section">
                <h3 class="panel-section-title">What Growth Looks Like</h3>
                <p class="panel-section-content">${segment.growthLooks}</p>
            </div>
            <div class="panel-activities">
                <h3 class="panel-section-title">Example Activities</h3>
                <ul class="panel-activities-list">
                    ${segment.activities.map(activity => `
                        <li class="panel-activity-item">
                            <span class="panel-activity-dot" style="background-color: ${segment.color}"></span>
                            ${activity}
                        </li>
                    `).join('')}
                </ul>
            </div>
            <div class="panel-rating">
                <div class="rating-header">
                    <span class="rating-label">Your Rating</span>
                    <span class="rating-value" style="color: ${segment.color}">${rating}/5</span>
                </div>
                <div class="rating-slider-container">
                    <input 
                        type="range" 
                        class="rating-slider" 
                        min="1" 
                        max="5" 
                        step="1" 
                        value="${rating}"
                        style="--slider-color: ${segment.color}"
                        id="rating-slider"
                    />
                </div>
                <div class="rating-slider-labels">
                    <span>Beginning</span>
                    <span>Developing</span>
                    <span>Thriving</span>
                </div>
            </div>
            <button class="panel-button" style="background: linear-gradient(135deg, ${segment.gradientStart}, ${segment.gradientEnd})">
                <svg class="panel-button-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M12 2v20M17 5l-5 5-5-5"/>
                </svg>
                Explore This Area
            </button>
        `;

        // Add slider event listener
        const slider = panelContent.querySelector('#rating-slider');
        if (slider) {
            slider.addEventListener('input', (e) => {
                const newRating = parseInt(e.target.value);
                this.handleRatingChange(newRating);
            });
        }

        // Style the slider
        if (slider) {
            const color = segment.color;
            slider.style.setProperty('--slider-color', color);
            
            // Update slider appearance
            const style = document.createElement('style');
            style.textContent = `
                #rating-slider::-webkit-slider-thumb {
                    background: ${color};
                }
                #rating-slider::-moz-range-thumb {
                    background: ${color};
                }
                #rating-slider::-webkit-slider-runnable-track {
                    background: linear-gradient(to right, ${color} 0%, ${color} ${(rating - 1) / 4 * 100}%, hsl(var(--secondary)) ${(rating - 1) / 4 * 100}%, hsl(var(--secondary)) 100%);
                }
                #rating-slider::-moz-range-track {
                    background: linear-gradient(to right, ${color} 0%, ${color} ${(rating - 1) / 4 * 100}%, hsl(var(--secondary)) ${(rating - 1) / 4 * 100}%, hsl(var(--secondary)) 100%);
                }
            `;
            document.head.appendChild(style);
        }
    }

    handleRatingChange(rating) {
        if (this.activeSegment) {
            this.ratings[this.activeSegment.id] = rating;
            this.updateProfileSummary();
            this.renderWheel();
            this.updatePanelContent();
        }
    }

    updateProfileSummary() {
        const profileSummary = this.container.querySelector('#profile-summary');
        if (!profileSummary) return;

        // Find strongest and growth areas
        let maxRating = 0;
        let strongest = wheelSegments[0];
        let minRating = 6;
        let growth = wheelSegments[0];

        wheelSegments.forEach(segment => {
            const rating = this.ratings[segment.id];
            if (rating > maxRating) {
                maxRating = rating;
                strongest = segment;
            }
            if (rating < minRating) {
                minRating = rating;
                growth = segment;
            }
        });

        const avgRating = Object.values(this.ratings).reduce((a, b) => a + b, 0) / Object.keys(this.ratings).length;
        const allSame = Object.values(this.ratings).every(r => r === Object.values(this.ratings)[0]);

        const profileContent = profileSummary.querySelector('.profile-content');
        if (profileContent) {
            if (allSame) {
                profileContent.innerHTML = `
                    <div class="profile-main">Balanced</div>
                    <div class="profile-sub">Rate areas to see profile</div>
                `;
            } else {
                profileContent.innerHTML = `
                    <div class="profile-main" style="color: ${strongest.color}">${strongest.shortTitle}</div>
                    <div class="profile-sub">Grow: ${growth.shortTitle}</div>
                `;
            }
        }

        const profileAvg = profileSummary.querySelector('.profile-avg');
        if (profileAvg) {
            profileAvg.textContent = `${avgRating.toFixed(1)} avg`;
        }
    }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    const container = document.querySelector('.development-wheel-container');
    if (container) {
        new DevelopmentWheel(container);
    }
});

// Export for use in other projects
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { DevelopmentWheel, wheelSegments, defaultRatings };
}
