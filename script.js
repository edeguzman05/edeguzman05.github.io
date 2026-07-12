const cards = document.querySelectorAll('.card');
const targetZone = document.getElementById('monster-zone-3');
const hologram = document.getElementById('hologram-display');
const hologramContent = document.querySelector('.hologram-content');
const returnBtn = document.getElementById('return-button'); 
const handContainer = document.querySelector('.hand');

let activeCard = null; 

cards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        // Adds the class you already made in your CSS!
        card.classList.add('flipped'); 
    });
});

// 1. Hologram text data states (Pre-loaded with your About & Socials structure)
const pageData = {
    'about-card': {
        
        loading: '<h2>System</h2><br><p>Loading Cyberse Developer parameters...</p>',
        actual: `
            <div class="hologram-scroll-area">
                <div class="scroll-card">
                    <h3> Duelist: Gara </h3>
                    <h4> CSUF Computer Science Student </h4>
                    <h4> Baldwin Park, CA </h4>

                    <p> My name is Emmanuel De Guzman, I've been in computer science since high school starting within my tech class with HTML/CSS and JS being my first language </p>
                    <p> I am currently pursuing a degree in Computer Science at California State University, Fullerton, and have plan on getting a master's degree in the future. Though I plan to work in the field as well, possibly pursuing a career in software development </p>
                    <p> A lot of my ideas stem from my experiences and the problems I encounter in my daily life. I also really want to change the world and have a much more profound and positive impact using the technology that I have been graced with. This also means helping those with special needs and developing new and innovative tools to help them feel included. </p>
                    <img class="hologram-image" src="personalSRC/selfie.jpg">
                    <p> I enjoy problem solving and logical thinking, with a passion for creating an elegant yet effective solution to problems in today's world. </p>
                    <p> I have interest in machine learning, databases management, algorithms, data structure implementation, and software development.</p>

                </div>
                <div class="scroll-card">
                    <h3> Skills and Experience </h3>
                        <h4> Technical Skills: </h4>
                        <p> Technical Troubleshooting,  </p>
                        <p> Languages Known: JavaScript, Python, Java, C++, HTML, CSS, SQL </p>
                        <p> Tools: Git, Visual Studio Code, Adobe Photoshop, Adobe Illustrator, Adobe Premiere </p>
                        <p><a href="personalSRC/Resume.pdf" target="_blank" download>Download my resume</a></p>

                        <h4> Professional Skills: </h4>
                        <p> Skills: Problem Solving, Attention to detail, Teamwork, Written & Verbal Communication, Patience, Adaptability, Time Management </p>

                        <p> I have experience using various tools not related to programming, such as Adobe Photoshop, Illustrator, Premiere Pro and some minimal experience with After Effects.</p>
                        <p> Outside of CS, I work as a Special Education Instructional Aide at Arcadia Unified School District, where I assist students with special needs in their academic and social development. This role has enhanced my communication skills, patience, and ability to adapt to different learning styles. This includes students with autism, ADHD, and other developmental disabilities. </p>

                        <p> I have also worked as a tutor at my high school as well, where I provided academic support to students in various subjects, including math for summer school. </p>
                        <p> I have also worked on different projects, often trying to do solo projects, such as  discord bot, building a personal website, and creating simple games.</p>

                        <img class="hologram-image" src="src/cpp.png">
                        <img class="hologram-image" src="src/python.png">
                        <p> I plan on working more on these projects and building more in the future, as well as collaborating with others to create more complex and innovative projects. </p>

                </div>
                
                <div class="scroll-card">
                    <h3> Hobbies and Interests </h3>
                        <p> Outside of programming, I enjoy gaming, playing Yu-Gi-Oh and hanging out with friends. I have a passion for learning new things and exploring new technologies. </p>
                        <p> I also have an interest in studying malware for analysis and learning the intricacies of malicious software. </p>
                        <p> I was part of a tennis and volleyball team in High School for two years each and occasionally enjoy playing the two </p>
                        <p> These sports have helped me develop teamwork skills, as strong sense of competition to become better and develop my work ethic. </p>
                        <img class="hologram-image" src="personalSRC/tennis.jpg">
                        <p> I have a passion for music as well, listening to a variety of genres such as rap, hip-hop, kpop, metal, rock and much more. I love listening to music while working on playing video games or even building a deck in Yu-Gi-Oh </p>
                        <p> I really enjoy Round 1, the arcade, and I love trying out new sports as well and working out.</p>
                        <p> I really love editing and producing videos as a past time as well, especially making gaming skits for a friend and his channel.</p>
            </div>
        `
    },
    'socials-card': {
        loading: '<h2>System</h2><br><p>Establishing Machine Link connections...</p>',
        actual: `
            <div class="hologram-scroll-area">
                <h2 style="margin-bottom: 20px;">Comms Network</h2>
            
                <div class="scroll-card">
                    <a href="https://www.instagram.com/e.deguzman0324/" target="_blank" class="social-link">
                    <img class="hologram-image" src="personalSRC/instagram.png">
                        <h3>[ Instagram ]</h3>
                        <p>Follow me on Instagram!</p>
                    </a>
                </div>

                <div class="scroll-card">
                    <a href="https://github.com/edeguzman05" target="_blank" class="social-link">
                        <h3>[ GitHub ]</h3>
                        <p>Access my code repositories and active UI builds.</p>
                        <img class="hologram-image" src="src/github.png"
                        <p> [UNDER CONSTRUCTION]</p>
                    </a>
                </div>

                <div class="scroll-card">
                    <a href="https://www.linkedin.com/in/emmanuel-de-guzman-45888b3a0/" target="_blank" class="social-link">
                    <img class="hologram-image" src="personalSRC/LinkedIn.png">
                        <h3>[ LinkedIn ]</h3>
                        <p>Connect with me!</p>
                    </a>

                </div>
            </div>

            <div class="scroll-card">
                    <a href="https://www.twitch.tv/ahegarara" target="_blank" class="social-link">
                        <h3>[ Twitch ]</h3>
                        <p>Follow me on Twitch!</p>
                        <img class="hologram-image" src="src/Virus.png"
                    </a>

            </div>
        `
    },
    'projects-card': { loading: '<h2>System</h2><p>Initializing...</p>', 
                       actual: `<div class="hologram-scroll-area">
                                    <h3> Projects </h3>
                                    <p> Here are some of my projects that I have worked on, including personal projects and school projects. </p>

                                    <div class="scroll-card">
                                        <h3> [ GPAA ] </h3>
                                        <p> What if students in SPED had trouble with accessibility, such as they lack TTS, or they want a much more accommodating soundboard? </p>
                                        <p> Because chromebooks are so prominent in today's schools and environment, my partner and I created a new solution. Introducing GPAA, an accommodation app for those in SPED. </p>
                                        <p> Features: A TTS engine that pulls from browser/OS voices, a specialized soundboard for those with speech difficulties, and a simple UI for easy navigation. Also includes a white board and token board for any IEP using tokenboards or whiteboards. </p>
                                        <p> Built for a CPSC course in CSUF </p>
                                        <p> Technologies Used: HTML, CSS, JavaScript </p>
                                        <a href="https://github.com/edeguzman05/Accommdations-App" target="_blank"> Code→ </a>
                                    </div>

                                    <div class="scroll-card">
                                        <h3> [ Discord Bot ] </h3>
                                    </div>

                                   <div class="scroll-card">
                                        <h3> [ Personal Website ] </h3>
                                        <p> This website was built using HTML, CSS, and JavaScript. It is a personal website that showcases my projects, skills, and contact information. </p>
                                        <p> Technologies Used: HTML, CSS, JavaScript </p>
                                   </div>
                                ` 
                     },
    
    'contact-card': { loading: `<h2>System</h2><p>Initializing...</p>`, 
                      actual: `<div class="hologram-scroll-area">
                                    <h3> Contact Information </h3>

                                    <div class="scroll-card">
                                        <p> Email: edeguzmanjr05@gmail.com </p>
                                    </div>

                                    <div class="scroll-card">
                                        <p> Phone: 626-806-9265 </p>
                                    </div>

                                    <div class="scroll-card">
                                        <h3> [ Resume ] </h3>
                                        <object data="personalSRC/Resume.pdf" type="application/pdf" width="100%" height="600px">
                                        <p>This browser does not support PDFs. Please <a href="Resume.pdf">download the file</a> to view it.</p>
                                        </object>
                                    </div>


        `
    }
};

document.addEventListener('click', (e) => {
    const card = e.target.closest('.card');
    if (!card || activeCard === card) return;

    if (activeCard) {
        returnCardToHand(activeCard);
    }
    summonCard(card);
});

// 2. Summon Logic
function summonCard(card) {
    const targetZone = document.getElementById('monster-zone-3');
    targetZone.appendChild(card);
    
    // Always add 'flipped' class so the card stays upright
    card.classList.add('summoned', 'flipped');
    activeCard = card;

    // Load Hologram Content
    if (pageData[card.id]) {
        hologram.classList.remove('hologram-hidden');
        hologramContent.innerHTML = pageData[card.id].actual;
        hologramContent.scrollTop = 0;
        
        // Initialize observer for the new content
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) entry.target.classList.add('active');
            });
        }, { threshold: 0.1 }); 

        document.querySelectorAll('.scroll-card').forEach(c => observer.observe(c));
    }
}

// 3. Return Logic
function returnCardToHand(card) {
    const handContainer = document.querySelector('.hand');
    card.classList.remove('summoned');
    handContainer.appendChild(card);
    activeCard = null;
}
// 4. End Turn Button
returnBtn.addEventListener('click', () => {
    if(!activeCard) return;
    
    // 1. Hide the hologram
    hologram.classList.add('hologram-hidden');
    
    // 2. Remove the summoned animation class
    activeCard.classList.remove('summoned');
    
    // 3. MOVING THE CARD BACK
    // This moves the card from the monster-zone back into the .hand
    handContainer.appendChild(activeCard); 
    
    // 4. Reset the variable
    activeCard = null;
});