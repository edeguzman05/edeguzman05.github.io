// =========================================
// PROJECT DATA
// =========================================

const projects = [

    {
        name: 'Tire Inventory Manager',

        subtitle: 'Small Business Inventory Management',

        description: `
            A desktop inventory management application
            developed to simplify tire inventory operations,
            product organization, and sales tracking.
        `,

        features: [
            'New and used tire inventory management',
            'Barcode support',
            'Tire size normalization',
            'Sales tracking',
            'Independent store inventories',
            'SQLite database backups',
            'Windows installation',
            'Automated unit testing'
        ],

        skills: [
            'Python',
            'SQLite',
            'OOP',
            'Unit Testing',
            'Desktop Development'
        ],

        link: 'https://github.com/edeguzman05/tire-inventory-manager'
    },

    {
        name: 'GPAA',

        subtitle: 'Accessibility and Assistive Technology',

        description: `
            A collaborative accessibility application
            designed to provide students in special education
            with convenient access to accommodation tools.
        `,

        features: [
            'Text-to-speech',
            'Accessible soundboards',
            'Whiteboard tools',
            'Token boards',
            'Browser-based interface'
        ],

        skills: [
            'HTML',
            'CSS',
            'JavaScript',
            'Accessibility'
        ],

        link: 'https://github.com/edeguzman05/Accommdations-App'
    },

    {
        name: 'ASD and Machine Learning',

        subtitle: 'Machine Learning Research',

        description: `
            Academic research exploring applications of
            machine learning in Autism Spectrum Disorder
            screening, including the limitations of screening
            tools and their distinction from clinical diagnosis.
        `,

        features: [
            'Machine learning literature review',
            'Developmental screening research',
            'Accessibility considerations'
        ],

        skills: [
            'Machine Learning',
            'Research',
            'Accessibility'
        ]
    },

    {
        name: 'Open Roster',

        subtitle: 'Collaborative Software Design',

        description: `
            A collaborative academic project involving
            software architecture, requirements analysis,
            system modeling, and software design decisions.
        `,

        features: [
            'Requirements analysis',
            'System architecture',
            'UML modeling',
            'Collaborative design'
        ],

        skills: [
            'Software Engineering',
            'UML',
            'Architecture',
            'Teamwork'
        ]
    },

    {
        name: 'Discord Bot',

        subtitle: 'Automation and Bot Development',

        description: `
            A personal experiment exploring Discord bot
            development and automation.
        `,

        features: [
            'Bot development',
            'Automation experiments'
        ],

        skills: [
            'Automation',
            'Bot Development'
        ]
    },

    {
        name: 'Duelist Portfolio',

        subtitle: 'Interactive Personal Website',

        description: `
            A Yu-Gi-Oh!-inspired developer portfolio
            combining software development, gaming,
            and creative interface design.
        `,

        features: [
            'Interactive duel field',
            'Card summoning animations',
            'Extra Deck skill cards',
            'Responsive layout',
            'Holographic information panels'
        ],

        skills: [
            'HTML',
            'CSS',
            'JavaScript',
            'UI/UX'
        ],

        link: 'https://github.com/edeguzman05/edeguzman05.github.io'
    }

];


// =========================================
// EXTRA DECK DATA
// =========================================

const skills = [

    {
        id: 'python',

        name: 'Python',

        title: 'Python, the Adaptive Engine',

        symbol: 'Py',

        type: 'fusion',

        attribute: 'DARK',

        level: '★★★★★★★★',

        stats: 'ATK/2800 DEF/2400',

        color: '#b69aff',

        monsterType: 'Cyberse / Fusion / Effect',

        effect: `
            Combine programming concepts to develop
            practical and adaptive solutions.
        `,

        description: `
            Python is one of the languages I use for
            application development, problem solving,
            automation, and exploring machine learning.
        `,

        topics: [
            'Object-oriented programming',
            'Unit testing',
            'Data structures',
            'Machine learning',
            'Application development'
        ],

        related: [
            'Tire Inventory Manager',
            'ASD and Machine Learning'
        ]
    },

    {
        id: 'cpp',

        name: 'C++',

        title: 'C++, the Architect of Logic',

        symbol: 'C++',

        type: 'synchro',

        attribute: 'EARTH',

        level: '★★★★★★★★',

        stats: 'ATK/3000 DEF/2500',

        color: '#e4edf7',

        monsterType: 'Machine / Synchro / Effect',

        effect: `
            Synchronize algorithms and data structures
            to construct efficient solutions.
        `,

        description: `
            My experience with C++ includes programming
            fundamentals, data structures, algorithms,
            and computational problem solving.
        `,

        topics: [
            'Pointers',
            'Memory management',
            'Object-oriented programming',
            'Recursion',
            'Time complexity',
            'Data structures'
        ],

        related: [
            'Computer Science Coursework',
            'Supplemental Instruction'
        ]
    },

    {
        id: 'javascript',

        name: 'JavaScript',

        title: 'JavaScript, Network Weaver',

        symbol: 'JS',

        type: 'link',

        attribute: 'LIGHT',

        level: 'LINK-3',

        stats: 'ATK/2300 LINK-3',

        color: '#71b9ff',

        monsterType: 'Cyberse / Link / Effect',

        effect: `
            Establish connections between interface
            elements and interactive systems.
        `,

        description: `
            JavaScript allows me to develop interactive
            browser-based applications and dynamic
            user interfaces.
        `,

        topics: [
            'DOM manipulation',
            'Event handling',
            'Browser APIs',
            'Interactive interfaces',
            'Asynchronous programming'
        ],

        related: [
            'GPAA',
            'Duelist Portfolio'
        ]
    },

    {
        id: 'ruby',

        name: 'Ruby',

        title: 'Ruby, the Elegant Magician',

        symbol: 'Rb',

        type: 'fusion',

        attribute: 'FIRE',

        level: '★★★★★★',

        stats: 'ATK/2200 DEF/1800',

        color: '#e39aff',

        monsterType: 'Spellcaster / Fusion / Effect',

        effect: `
            Combine elegant syntax with flexible
            object-oriented design.
        `,

        description: `
            My Ruby experience focuses on object-oriented
            design, readable code, reusable behavior,
            and game programming.
        `,

        topics: [
            'Object-oriented design',
            'Duck typing',
            'Modules',
            'Enumerable',
            'Game development'
        ],

        related: [
            'Ruby Coursework',
            'Game Programming'
        ]
    },

    {
        id: 'sql',

        name: 'SQL',

        title: 'SQL, the Data Sovereign',

        symbol: 'SQL',

        type: 'xyz',

        attribute: 'WATER',

        level: 'RANK 4',

        stats: 'ATK/2500 DEF/2100',

        color: '#a8b7ff',

        monsterType: 'Machine / Xyz / Effect',

        effect: `
            Organize and retrieve structured data
            from interconnected systems.
        `,

        description: `
            SQL supports my interest in database
            management and applications that require
            reliable data storage.
        `,

        topics: [
            'Relational databases',
            'Queries',
            'Data organization',
            'SQLite',
            'Database operations'
        ],

        related: [
            'Tire Inventory Manager'
        ]
    },

    {
        id: 'java',

        name: 'Java',

        title: 'Java, the Virtual Guardian',

        symbol: 'Java',

        type: 'synchro',

        attribute: 'LIGHT',

        level: '★★★★★★★',

        stats: 'ATK/2600 DEF/2300',

        color: '#e8e8ff',

        monsterType: 'Warrior / Synchro / Effect',

        effect: `
            Construct structured and reusable
            object-oriented systems.
        `,

        description: `
            Java is part of my programming background
            and experience with object-oriented
            programming concepts.
        `,

        topics: [
            'Classes and objects',
            'Inheritance',
            'Encapsulation',
            'Programming fundamentals'
        ],

        related: [
            'Computer Science Coursework'
        ]
    },

    {
        id: 'web',

        name: 'HTML & CSS',

        title: 'Interface Architects',

        symbol: '</>',

        type: 'link',

        attribute: 'WIND',

        level: 'LINK-2',

        stats: 'ATK/1800 LINK-2',

        color: '#62e5d2',

        monsterType: 'Cyberse / Link / Effect',

        effect: `
            Establish the structure and visual
            appearance of interactive interfaces.
        `,

        description: `
            HTML and CSS were among the first
            technologies I learned. I use them to
            create responsive and accessible interfaces.
        `,

        topics: [
            'Responsive design',
            'Flexbox',
            'CSS Grid',
            'Animations',
            'Semantic HTML',
            'Accessibility'
        ],

        related: [
            'GPAA',
            'Duelist Portfolio'
        ]
    },

    {
        id: 'git',

        name: 'Git',

        title: 'Git, the Chronicle Keeper',

        symbol: 'Git',

        type: 'link',

        attribute: 'DARK',

        level: 'LINK-2',

        stats: 'ATK/1600 LINK-2',

        color: '#ff9c70',

        monsterType: 'Cyberse / Link / Effect',

        effect: `
            Preserve development history and
            establish collaborative workflows.
        `,

        description: `
            Git helps me manage changes to software,
            maintain repositories, and collaborate
            with other developers.
        `,

        topics: [
            'Version control',
            'Commits',
            'Branches',
            'Repositories',
            'Collaborative development'
        ],

        related: [
            'Personal Projects',
            'Collaborative Coursework'
        ]
    }

];


// =========================================
// HTML GENERATION HELPERS
// =========================================

function createTags(items) {

    return `
        <div class="skill-list">

            ${items.map(item => `
                <span class="skill-tag">
                    ${item}
                </span>
            `).join('')}

        </div>
    `;

}


function createList(items) {

    return `
        <ul>

            ${items.map(item => `
                <li>${item}</li>
            `).join('')}

        </ul>
    `;

}


function createLink(url, label) {

    return `
        <a
            class="project-link"
            href="${url}"
            target="_blank"
            rel="noopener noreferrer"
        >
            ${label}
        </a>
    `;

}


// =========================================
// PROJECT ARCHIVE GENERATION
// =========================================

function createProjects() {

    return `

        <div class="scroll-card">

            <h3>Main Deck / Project Archive</h3>

            <p>
                A collection of personal projects,
                academic work, research, and
                software development experiments.
            </p>

        </div>

        ${projects.map(project => `

            <div class="scroll-card">

                <h3>${project.name}</h3>

                <h4>${project.subtitle}</h4>

                <p>${project.description}</p>

                <h4>Key Features</h4>

                ${createList(project.features)}

                ${createTags(project.skills)}

                ${
                    project.link
                        ? createLink(
                            project.link,
                            'View Repository ↗'
                        )
                        : ''
                }

            </div>

        `).join('')}

    `;

}


// =========================================
// EXTRA DECK GENERATION
// =========================================

function createExtraDeck() {

    return `

        <div class="scroll-card">

            <h3>Extra Deck / 08 Monsters</h3>

            <p>
                Select a monster to explore my experience
                with a programming language or development tool.
            </p>

            <p>
                Card statistics and monster classifications
                are thematic, not proficiency ratings.
            </p>

        </div>

        <div class="extra-deck-grid">

            ${skills.map(skill => `

                <button
                    class="card skill-card ${skill.type}"
                    data-skill="${skill.id}"
                    style="--skill-color: ${skill.color}"
                >

                    <span class="card-heading">

                        ${skill.name}

                    </span>

                    <span class="stars">

                        ${skill.level}

                    </span>

                    <span class="skill-art">

                        ${skill.symbol}

                    </span>

                    <span class="description">

                        <strong>
                            [ ${skill.monsterType} ]
                        </strong>

                        <span>
                            ${skill.effect}
                        </span>

                    </span>

                    <span class="card-stats">

                        ${skill.stats}

                    </span>

                    <span class="card-footer">

                        SPECIAL SUMMON ↗

                    </span>

                </button>

            `).join('')}

        </div>

    `;

}


// =========================================
// SKILL DETAILS GENERATION
// =========================================

function createSkillDetails(skill) {

    return `

        <div class="scroll-card">

            <h3>${skill.title}</h3>

            <h4>
                ${skill.attribute} /
                ${skill.type.toUpperCase()}
            </h4>

            <p>${skill.monsterType}</p>

            <p>${skill.stats}</p>

            <p>${skill.description}</p>

        </div>

        <div class="scroll-card">

            <h3>Technical Knowledge</h3>

            ${createTags(skill.topics)}

        </div>

        <div class="scroll-card">

            <h3>Related Experience</h3>

            ${createList(skill.related)}

        </div>

        <div class="scroll-card">

            <h3>Monster Effect</h3>

            <p>${skill.effect}</p>

        </div>

    `;

}


// =========================================
// PORTFOLIO PAGE DATA
// =========================================

const pageData = {

    about: {

        title: 'About',

        type: 'monster',

        color: '#e8ca7a',

        content: () => `

            <div class="scroll-card">

                <h3>Duelist Profile</h3>

                <img
                    class="hologram-image"
                    src="personalSRC/selfie.jpg"
                    alt="Emmanuel De Guzman"
                >

                <h4>Emmanuel De Guzman</h4>

                <p>
                    Computer Science at California State
                    University, Fullerton.
                </p>

                <p>
                    My journey in computer science began
                    in high school, where I was introduced
                    to HTML, CSS, and JavaScript.
                </p>

                <p>
                    I enjoy developing practical solutions
                    to real-world problems, exploring new
                    technologies, and finding creative ways
                    to solve challenging problems.
                </p>

                <p>
                    One of my goals is to make technology
                    more accessible, particularly through
                    inclusive tools for individuals with
                    special needs.
                </p>

            </div>

            <div class="scroll-card">

                <h3>Technical Skills</h3>

                ${createTags([
                    'Python',
                    'C++',
                    'JavaScript',
                    'Java',
                    'Ruby',
                    'SQL',
                    'HTML',
                    'CSS',
                    'Git',
                    'Linux'
                ])}

                <button
                    class="project-link"
                    data-panel="skills"
                >
                    Open Extra Deck ↗
                </button>

            </div>

            <div class="scroll-card">

                <h3>Professional Experience</h3>

                <p>
                    My experience includes special education,
                    tutoring, and supplemental instruction
                    in computer science.
                </p>

                <button
                    class="project-link"
                    data-panel="experience"
                >
                    View Experience ↗
                </button>

            </div>

            <div class="scroll-card">

                <h3>Professional Skills</h3>

                ${createTags([
                    'Problem Solving',
                    'Communication',
                    'Teamwork',
                    'Adaptability',
                    'Time Management',
                    'Attention to Detail'
                ])}

                <a
                    class="project-link"
                    href="personalSRC/Resume.pdf"
                    download
                >
                    Download Resume ↓
                </a>

            </div>

            <div class="scroll-card">

                <h3>Hobbies and Interests</h3>

                <img
                    class="hologram-image"
                    src="personalSRC/tennis.jpg"
                    alt="Tennis"
                >

                <p>
                    Outside of programming, I enjoy
                    Yu-Gi-Oh!, gaming, tennis, volleyball,
                    working out, and visiting arcades.
                </p>

                <p>
                    I also enjoy music, video editing,
                    creative content production, and
                    exploring new technologies.
                </p>

            </div>

        `

    },


    projects: {

        title: 'Projects',

        type: 'spell',

        color: '#62e5d2',

        content: createProjects

    },


    skills: {

        title: 'Extra Deck',

        type: 'extra',

        color: '#b69aff',

        content: createExtraDeck

    },


    experience: {

        title: 'Field Spell / Experience',

        type: 'field',

        color: '#75d5a4',

        content: () => `

            <div class="scroll-card">

                <h3>Education</h3>

                <h4>
                    California State University, Fullerton
                </h4>

                <p>Computer Science</p>

                ${createTags([
                    'Software Engineering',
                    'Machine Learning',
                    'Data Structures',
                    'Algorithms',
                    'Computer Networks',
                    'Database Management'
                ])}

            </div>

            <div class="scroll-card">

                <h3>Special Education Instructional Aide</h3>

                <h4>Arcadia Unified School District</h4>

                <p>
                    Supporting students with individual
                    educational and developmental needs.
                </p>

                <p>
                    This experience has strengthened my
                    communication, patience, adaptability,
                    and interest in accessible technology.
                </p>

            </div>

            <div class="scroll-card">

                <h3>Supplemental Instruction</h3>

                <p>
                    Supporting computer science students
                    through collaborative learning activities,
                    programming exercises, and interactive
                    review sessions.
                </p>

                ${createTags([
                    'Data Structures',
                    'Algorithms',
                    'Recursion',
                    'Time Complexity',
                    'C++',
                    'Peer Instruction'
                ])}

            </div>

            <div class="scroll-card">

                <h3>Tutoring</h3>

                <p>
                    Providing academic support and helping
                    students develop their problem-solving
                    skills and confidence.
                </p>

            </div>

        `

    },


    socials: {

        title: 'Socials',

        type: 'monster',

        color: '#efa76e',

        content: () => `

            <div class="scroll-card">

                <h3>Communications Network</h3>

                <p>
                    Connect with me through my social
                    and professional platforms.
                </p>

            </div>

            <div class="scroll-card">

                <img
                    class="hologram-image"
                    src="src/github.png"
                    alt="GitHub logo"
                >

                <h3>GitHub</h3>

                <p>
                    Explore my software repositories
                    and development projects.
                </p>

                ${createLink(
                    'https://github.com/edeguzman05',
                    'View GitHub ↗'
                )}

            </div>

            <div class="scroll-card">

                <img
                    class="hologram-image"
                    src="personalSRC/LinkedIn.png"
                    alt="LinkedIn logo"
                >

                <h3>LinkedIn</h3>

                <p>
                    Connect with me professionally
                    and explore my experience.
                </p>

                ${createLink(
                    'https://www.linkedin.com/in/emmanuel-de-guzman-45888b3a0/',
                    'View LinkedIn ↗'
                )}

            </div>

            <div class="scroll-card">

                <img
                    class="hologram-image"
                    src="personalSRC/instagram.png"
                    alt="Instagram logo"
                >

                <h3>Instagram</h3>

                <p>
                    Explore my personal interests
                    and hobbies.
                </p>

                ${createLink(
                    'https://www.instagram.com/e.deguzman0324/',
                    'View Instagram ↗'
                )}

            </div>

        `

    },


    contact: {

        title: 'Contact',

        type: 'trap',

        color: '#f09bcc',

        content: () => `

            <div class="scroll-card">

                <h3>Establish Communication</h3>

                <p>
                    Interested in collaborating on a project,
                    discussing software development, or
                    connecting professionally?
                </p>

            </div>

            <div class="scroll-card">

                <h3>Email</h3>

                <p>
                    For professional inquiries,
                    collaborations, and general communication.
                </p>

                <a
                    class="project-link"
                    href="mailto:edeguzmanjr05@gmail.com"
                >
                    Send Email ↗
                </a>

            </div>

            <div class="scroll-card">

                <h3>LinkedIn</h3>

                <p>
                    Professional networking and
                    career opportunities.
                </p>

                ${createLink(
                    'https://www.linkedin.com/in/emmanuel-de-guzman-45888b3a0/',
                    'Connect on LinkedIn ↗'
                )}

            </div>

            <div class="scroll-card">

                <h3>GitHub</h3>

                <p>
                    Explore my projects and
                    software repositories.
                </p>

                ${createLink(
                    'https://github.com/edeguzman05',
                    'Visit GitHub ↗'
                )}

            </div>

        `

    },


    graveyard: {

        title: 'Graveyard',

        type: 'archive',

        color: '#b49acb',

        content: () => `

            <div class="scroll-card">

                <h3>Archived Projects</h3>

                <p>
                    This zone is reserved for retired projects,
                    discontinued experiments, and previous
                    versions of my software.
                </p>

                <p>
                    No archived projects are currently listed.
                </p>

            </div>

        `

    }

};


// =========================================
// DOM ELEMENTS
// =========================================

const dialog = document.querySelector(
    '#hologram-display'
);

const content = document.querySelector(
    '.hologram-content'
);

const panelTitle = document.querySelector(
    '#panel-title'
);

const panelStatus = document.querySelector(
    '#panel-status'
);

const returnButton = document.querySelector(
    '#return-button'
);

const backButton = document.querySelector(
    '#back-button'
);

const duelStatus = document.querySelector(
    '#duel-status'
);


// =========================================
// DUEL STATE
// =========================================

let activeCard = null;

let activeZone = null;

let summonedSkillZone = null;

let flyingCard = null;

let previousFocus = null;

let currentPanel = null;

let panelHistory = [];

let busy = false;

const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
);


// =========================================
// DUEL PHASES
// =========================================

function setPhase(phase) {

    document.querySelectorAll('.phase').forEach(item => {

        item.classList.toggle(
            'active',
            item.dataset.phase === phase
        );

    });

}


// =========================================
// FIELD ZONE SELECTION
// =========================================

function getFieldZone(type) {

    switch (type) {

        case 'monster':

            return document.querySelector(
                '#monster-zone-3'
            );

        case 'spell':
        case 'trap':

            return document.querySelector(
                '#spell-trap-zone-3'
            );

        case 'extra':

            return document.querySelector(
                '#extra-monster-zone-1'
            );

        case 'field':

            return document.querySelector(
                '.field-spell'
            );

        case 'archive':

            return document.querySelector(
                '.graveyard'
            );

        default:

            return null;

    }

}


// =========================================
// ACTIVATION MESSAGES
// =========================================

function getActivationMessage(type) {

    const messages = {

        monster: 'MONSTER SUMMONED',

        spell: 'SPELL CARD ACTIVATED',

        trap: 'TRAP CARD ACTIVATED',

        extra: 'EXTRA DECK ACCESSED',

        field: 'FIELD SPELL ACTIVATED',

        archive: 'GRAVEYARD ACCESSED'

    };

    return messages[type] || 'SYSTEM ONLINE';

}


// =========================================
// FIELD ZONE ACTIVATION
// =========================================

function activateZone(zone, title, color) {

    if (!zone) {
        return;
    }

    zone.dataset.card = title;

    zone.style.setProperty(
        '--summon-color',
        color
    );

    zone.classList.add(
        'occupied',
        'summon-pulse'
    );

}


function clearZone(zone) {

    if (!zone) {
        return;
    }

    zone.classList.remove(
        'occupied',
        'summon-pulse'
    );

    zone.style.removeProperty(
        '--summon-color'
    );

    delete zone.dataset.card;

}


// =========================================
// CARD TRAVEL ANIMATION
// =========================================

async function summonCard(card, zone, color) {

    if (!card || !zone || reducedMotion.matches) {
        return;
    }

    const start = card.getBoundingClientRect();

    const end = zone.getBoundingClientRect();

    // Clone the card so the original hand layout
    // does not shift during the animation.

    flyingCard = card.cloneNode(true);

    flyingCard.removeAttribute('id');

    flyingCard.removeAttribute('data-section');

    flyingCard.classList.remove('selected');

    flyingCard.classList.add('flying-card');

    flyingCard.setAttribute('aria-hidden', 'true');

    flyingCard.tabIndex = -1;

    flyingCard.disabled = true;

    Object.assign(flyingCard.style, {

        left: `${start.left}px`,

        top: `${start.top}px`,

        width: `${start.width}px`,

        height: `${start.height}px`

    });

    flyingCard.style.setProperty(
        '--summon-color',
        color
    );

    document.body.appendChild(flyingCard);

    const scale = Math.min(
        end.width / start.width,
        end.height / start.height
    ) * 0.9;

    const moveX =
        end.left + end.width / 2 -
        (start.left + start.width / 2);

    const moveY =
        end.top + end.height / 2 -
        (start.top + start.height / 2);

    const animation = flyingCard.animate(

        [

            {
                transform: 'translate(0, 0) scale(1)',
                opacity: 1
            },

            {
                transform: 'translateY(-25px) scale(1.08)',
                opacity: 1,
                offset: 0.25
            },

            {
                transform: `
                    translate(${moveX}px, ${moveY}px)
                    scale(${scale})
                `,
                opacity: 1
            }

        ],

        {
            duration: 650,

            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',

            fill: 'forwards'
        }

    );

    await animation.finished;

}


// =========================================
// RETURN CARD ANIMATION
// =========================================

async function returnCard() {

    if (!flyingCard || !activeCard) {
        return;
    }

    const card = flyingCard;

    const current = card.getBoundingClientRect();

    const target = activeCard.getBoundingClientRect();

    // Cancel the previous transform and establish
    // the current visual position as the new start.

    card.getAnimations().forEach(animation => {
        animation.cancel();
    });

    Object.assign(card.style, {

        left: `${current.left}px`,

        top: `${current.top}px`,

        width: `${current.width}px`,

        height: `${current.height}px`,

        transform: 'none'

    });

    if (!reducedMotion.matches) {

        const animation = card.animate(

            [

                {
                    left: `${current.left}px`,
                    top: `${current.top}px`,
                    width: `${current.width}px`,
                    height: `${current.height}px`
                },

                {
                    left: `${target.left}px`,
                    top: `${target.top}px`,
                    width: `${target.width}px`,
                    height: `${target.height}px`
                }

            ],

            {
                duration: 450,

                easing: 'ease-out',

                fill: 'forwards'
            }

        );

        await animation.finished;

    }

    card.remove();

    flyingCard = null;

}


// =========================================
// IMAGE ERROR HANDLING
// =========================================

function initializeImages() {

    content.querySelectorAll('img').forEach(image => {

        image.loading = 'lazy';

        image.addEventListener(

            'error',

            () => image.remove(),

            { once: true }

        );

        if (image.complete && image.naturalWidth === 0) {

            image.remove();

        }

    });

}


// =========================================
// RENDER HOLOGRAM
// =========================================

function renderPanel(section, saveHistory = true) {

    const data = pageData[section];

    if (!data) {
        return;
    }

    if (saveHistory && currentPanel) {

        panelHistory.push(currentPanel);

    }

    currentPanel = section;

    panelTitle.textContent = data.title;

    panelStatus.textContent =
        getActivationMessage(data.type);

    dialog.style.setProperty(
        '--panel-accent',
        data.color
    );

    content.innerHTML = data.content();

    backButton.hidden = panelHistory.length === 0;

    initializeImages();

    content.scrollTop = 0;

}


// =========================================
// OPEN PORTFOLIO SECTION
// =========================================

async function openSection(section) {

    const data = pageData[section];

    if (!data || busy || dialog.open) {
        return;
    }

    busy = true;

    previousFocus = document.activeElement;

    activeCard = document.getElementById(
        `${section}-card`
    );

    activeZone = getFieldZone(data.type);

    currentPanel = null;

    panelHistory = [];

    setPhase('MP1');

    duelStatus.textContent =
        `Activating ${data.title}...`;

    try {

        if (activeCard) {

            activeCard.classList.add('selected');

            await summonCard(
                activeCard,
                activeZone,
                data.color
            );

        }

        activateZone(
            activeZone,
            data.title,
            data.color
        );

        renderPanel(section, false);

        dialog.showModal();

        content.scrollTop = 0;

        returnButton.focus();

        duelStatus.textContent =
            getActivationMessage(data.type);

    } catch (error) {

        console.error(
            'Card activation failed:',
            error
        );

        flyingCard?.remove();

        flyingCard = null;

        activeCard?.classList.remove('selected');

        clearZone(activeZone);

        activeCard = null;

        activeZone = null;

        duelStatus.textContent =
            'Card activation interrupted';

    } finally {

        busy = false;

    }

}


// =========================================
// EXTRA DECK SPECIAL SUMMON
// =========================================

function summonSkill(skillId) {

    const skill = skills.find(item => {

        return item.id === skillId;

    });

    if (!skill) {
        return;
    }

    if (currentPanel) {

        panelHistory.push(currentPanel);

    }

    currentPanel = null;

    clearZone(summonedSkillZone);

    summonedSkillZone = document.querySelector(
        '#extra-monster-zone-2'
    );

    activateZone(
        summonedSkillZone,
        skill.name,
        skill.color
    );

    panelTitle.textContent = skill.title;

    panelStatus.textContent =
        `${skill.type.toUpperCase()} SUMMON`;

    dialog.style.setProperty(
        '--panel-accent',
        skill.color
    );

    content.innerHTML = createSkillDetails(skill);

    content.scrollTop = 0;

    backButton.hidden = false;

    duelStatus.textContent =
        `${skill.name} Special Summoned`;

    backButton.focus();

}


// =========================================
// MAIN NAVIGATION
// =========================================

document.querySelectorAll(

    '[data-section], [data-open]'

).forEach(button => {

    button.addEventListener('click', () => {

        const section =
            button.dataset.section ||
            button.dataset.open;

        openSection(section);

    });

});


// =========================================
// HOLOGRAM NAVIGATION
// =========================================

content.addEventListener('click', event => {

    const skillButton = event.target.closest(
        '[data-skill]'
    );

    if (skillButton) {

        summonSkill(
            skillButton.dataset.skill
        );

        return;

    }

    const panelButton = event.target.closest(
        '[data-panel]'
    );

    if (panelButton) {

        renderPanel(
            panelButton.dataset.panel
        );

        backButton.focus();

    }

});


// =========================================
// BACK BUTTON
// =========================================

backButton.addEventListener('click', () => {

    const previousPanel = panelHistory.pop();

    if (!previousPanel) {
        return;
    }

    clearZone(summonedSkillZone);

    summonedSkillZone = null;

    renderPanel(
        previousPanel,
        false
    );

    if (backButton.hidden) {

        returnButton.focus();

    }

});


// =========================================
// END TURN
// =========================================

function endTurn() {

    if (dialog.open && !busy) {

        dialog.close();

    }

}

returnButton.addEventListener(
    'click',
    endTurn
);


// =========================================
// CLICK OUTSIDE HOLOGRAM
// =========================================

dialog.addEventListener('click', event => {

    if (event.target !== dialog) {
        return;
    }

    const bounds = dialog.getBoundingClientRect();

    const clickedOutside =

        event.clientX < bounds.left ||

        event.clientX > bounds.right ||

        event.clientY < bounds.top ||

        event.clientY > bounds.bottom;

    if (clickedOutside) {

        endTurn();

    }

});


// =========================================
// RESET FIELD
// =========================================

dialog.addEventListener('close', async () => {

    busy = true;

    setPhase('EP');

    duelStatus.textContent = 'Ending turn...';

    try {

        clearZone(summonedSkillZone);

        clearZone(activeZone);

        await returnCard();

    } catch (error) {

        console.error(
            'Return animation interrupted:',
            error
        );

    } finally {

        flyingCard?.remove();

        flyingCard = null;

        activeCard?.classList.remove('selected');

        activeCard = null;

        activeZone = null;

        summonedSkillZone = null;

        currentPanel = null;

        panelHistory = [];

        content.innerHTML = '';

        backButton.hidden = true;

        setPhase('MP1');

        duelStatus.textContent =
            'Awaiting card selection';

        previousFocus?.focus();

        previousFocus = null;

        busy = false;

    }

});