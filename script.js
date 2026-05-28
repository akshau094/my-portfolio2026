function createRoundFavicon() {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = 'developer.jpg';
    
    img.onload = function() {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        const size = 128; // Favicon size
        canvas.width = size;
        canvas.height = size;
        
        // Create circular clip path
        ctx.beginPath();
        ctx.arc(size/2, size/2, size/2, 0, 2*Math.PI);
        ctx.closePath();
        ctx.clip();
        
        // Draw image
        ctx.drawImage(img, 0, 0, size, size);
        
        // Create favicon link
        const link = document.createElement('link');
        link.type = 'image/x-icon';
        link.rel = 'shortcut icon';
        link.href = canvas.toDataURL();
        
        // Remove old favicon if exists
        const oldLinks = document.querySelectorAll('link[rel="icon"], link[rel="shortcut icon"]');
        oldLinks.forEach(oldLink => oldLink.remove());
        
        document.head.appendChild(link);
    };
}

document.addEventListener('DOMContentLoaded', function() {
    createRoundFavicon();
    // --- Elements ---
    const badgeCard = document.getElementById('badgeCard');
    const badgeWrapper = document.getElementById('badgeWrapper');
    const badgeRibbon = document.getElementById('badgeRibbon');
    const starsCanvas = document.getElementById('starsCanvas');
    const liveClock = document.getElementById('liveClock');
    
    const terminalBody = document.getElementById('terminalBody');
    const terminalHistory = document.getElementById('terminalHistory');
    const typedCommand = document.getElementById('typedCommand');
    const hiddenInput = document.getElementById('hiddenInput');
    const menuButtons = document.querySelectorAll('.menu-btn');
    const achievementsContainer = document.getElementById('achievementsContainer');
    const achievementsList = document.getElementById('achievementsList');
    const imageModal = document.getElementById('imageModal');
    const imageModalImg = document.getElementById('imageModalImg');
    const imageModalClose = document.getElementById('imageModalClose');
    const imageModalPrev = document.getElementById('imageModalPrev');
    const imageModalNext = document.getElementById('imageModalNext');
    
    let currentModalImages = [];
    let currentModalIndex = 0;
    let achievementImageIndices = [];
    
    // UI Label Elements to localize
    const cardRole = document.getElementById('cardRole');
    const cardStatus = document.getElementById('cardStatus');
    const badgeLabel = document.getElementById('badgeLabel');
    const menuLabel = document.getElementById('menuLabel');
    const terminalPromptElement = document.getElementById('terminalPrompt');
    const statusLeft = document.getElementById('statusLeft');
    
    let currentLanguage = 'en';
    let commandHistory = [];
    let historyIndex = -1;
    let isTypingOutput = false;

    // --- Premium Glassmorphism Floating Blobs Background ---
    function initLightBackground() {
        const ctx = starsCanvas.getContext('2d');
        let gradientBalls = [];
        const numBalls = 6;
        
        function resizeCanvas() {
            starsCanvas.width = window.innerWidth;
            starsCanvas.height = window.innerHeight;
        }
        
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);
        
        for (let i = 0; i < numBalls; i++) {
            gradientBalls.push({
                x: Math.random() * starsCanvas.width,
                y: Math.random() * starsCanvas.height,
                radius: Math.random() * 120 + 80,
                speedX: (Math.random() - 0.5) * 0.25,
                speedY: (Math.random() - 0.5) * 0.25,
                colorPhase: Math.random() * Math.PI * 2,
                colorSpeed: Math.random() * 0.003 + 0.001
            });
        }
        
        function drawGrid() {
            ctx.strokeStyle = 'rgba(37, 99, 235, 0.03)';
            ctx.lineWidth = 1;
            
            const gridSize = 70;
            const time = Date.now() * 0.00004;
            
            for (let x = 0; x <= starsCanvas.width + gridSize; x += gridSize) {
                const offsetX = Math.sin(time + x * 0.005) * 3;
                ctx.beginPath();
                ctx.moveTo(x + offsetX, 0);
                ctx.lineTo(x + offsetX, starsCanvas.height);
                ctx.stroke();
            }
            
            for (let y = 0; y <= starsCanvas.height + gridSize; y += gridSize) {
                const offsetY = Math.cos(time + y * 0.005) * 3;
                ctx.beginPath();
                ctx.moveTo(0, y + offsetY);
                ctx.lineTo(starsCanvas.width, y + offsetY);
                ctx.stroke();
            }
        }
        
        function animate() {
            ctx.fillStyle = 'rgba(248, 250, 252, 0.15)';
            ctx.fillRect(0, 0, starsCanvas.width, starsCanvas.height);
            
            drawGrid();
            
            for (let ball of gradientBalls) {
                ball.colorPhase += ball.colorSpeed;
                
                const r1 = Math.round(37 + (139 - 37) * ((Math.sin(ball.colorPhase * 0.4) + 1) / 2));
                const g1 = Math.round(99 + (92 - 99) * ((Math.cos(ball.colorPhase * 0.4) + 1) / 2));
                const b1 = 235;
                const r2 = Math.round(139 + (37 - 139) * ((Math.sin(ball.colorPhase * 0.4 + Math.PI) + 1) / 2));
                const g2 = Math.round(92 + (99 - 92) * ((Math.cos(ball.colorPhase * 0.4 + Math.PI) + 1) / 2));
                const b2 = 235;
                
                ball.x += ball.speedX;
                ball.y += ball.speedY;
                
                if (ball.x < -ball.radius) ball.x = starsCanvas.width + ball.radius;
                if (ball.x > starsCanvas.width + ball.radius) ball.x = -ball.radius;
                if (ball.y < -ball.radius) ball.y = starsCanvas.height + ball.radius;
                if (ball.y > starsCanvas.height + ball.radius) ball.y = -ball.radius;
                
                const gradient = ctx.createRadialGradient(
                    ball.x - ball.radius * 0.25, 
                    ball.y - ball.radius * 0.25, 
                    0,
                    ball.x, 
                    ball.y, 
                    ball.radius
                );
                
                gradient.addColorStop(0, `rgba(${r1}, ${g1}, ${b1}, 0.08)`);
                gradient.addColorStop(0.5, `rgba(${(r1 + r2) / 2}, ${(g1 + g2) / 2}, ${(b1 + b2) / 2}, 0.04)`);
                gradient.addColorStop(1, `rgba(${r2}, ${g2}, ${b2}, 0)`);
                
                ctx.beginPath();
                ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
                ctx.fillStyle = gradient;
                ctx.fill();
            }
            
            requestAnimationFrame(animate);
        }
        
        animate();
    }
    
    initLightBackground();

    // --- Premium Interactive Card Drag (Ribbon Tension Physics) ---
    let isDragging = false;
    let currentX = 0, currentY = 0;
    let startX = 0, startY = 0;
    let velocityX = 0, velocityY = 0;
    let prevX = 0, prevY = 0;
    let targetX = 0, targetY = 0;
    let cardTiltX = 0, cardTiltY = 0;

    function startDrag(e) {
        e.preventDefault();
        isDragging = true;
        
        const clientX = e.touches ? e.touches[0].clientX : e.clientX;
        const clientY = e.touches ? e.touches[0].clientY : e.clientY;
        
        startX = clientX - currentX;
        startY = clientY - currentY;
        prevX = clientX;
        prevY = clientY;
        
        badgeWrapper.style.transition = 'none';
        badgeCard.style.transition = 'none';
        badgeRibbon.style.transition = 'none';
    }

    function drag(e) {
        if (!isDragging) return;
        e.preventDefault();
        
        const clientX = e.touches ? e.touches[0].clientX : e.clientX;
        const clientY = e.touches ? e.touches[0].clientY : e.clientY;
        
        velocityX = (clientX - prevX) * 0.15;
        velocityY = (clientY - prevY) * 0.15;
        
        targetX = clientX - startX;
        targetY = clientY - startY;
        
        currentX += (targetX - currentX) * 0.22;
        currentY += (targetY - currentY) * 0.22;
        
        cardTiltX = -velocityY * 0.8;
        cardTiltY = velocityX * 0.8;
        
        const stretch = 1 + Math.min(Math.abs(currentY) / 220, 0.4);
        const rotate = Math.max(Math.min(currentX / 110, 20), -20);
        const skew = Math.max(Math.min(currentX / 140, 10), -10);
        
        badgeWrapper.style.transform = `translate(${currentX}px, ${currentY}px) rotate(${rotate * 0.2}deg)`;
        badgeCard.style.transform = `rotateX(${cardTiltX}deg) rotateY(${cardTiltY}deg)`;
        badgeRibbon.style.transform = `translateX(-50%) scaleY(${stretch}) rotateZ(${rotate}deg) skewX(${skew}deg)`;
        
        prevX = clientX;
        prevY = clientY;
    }

    function endDrag() {
        if (!isDragging) return;
        isDragging = false;
        
        badgeWrapper.style.transition = 'transform 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
        badgeCard.style.transition = 'transform 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
        badgeRibbon.style.transition = 'all 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
        
        badgeWrapper.style.transform = 'translate(0, 0) rotate(0deg)';
        badgeCard.style.transform = 'rotateX(0) rotateY(0)';
        badgeRibbon.style.transform = 'translateX(-50%) scaleY(1) rotateZ(0deg) skewX(0deg)';
        
        currentX = 0; currentY = 0;
        targetX = 0; targetY = 0;
        cardTiltX = 0; cardTiltY = 0;
    }

    badgeWrapper.addEventListener('mousedown', startDrag);
    badgeWrapper.addEventListener('touchstart', startDrag, { passive: false });
    document.addEventListener('mousemove', drag);
    document.addEventListener('touchmove', drag, { passive: false });
    document.addEventListener('mouseup', endDrag);
    document.addEventListener('touchend', endDrag);

    // --- Interactive 3D Holographic Hover Tilt & Refraction Glare ---
    const cardGlare = document.getElementById('cardGlare');
    
    badgeWrapper.addEventListener('mousemove', (e) => {
        if (isDragging) return;
        
        const rect = badgeCard.getBoundingClientRect();
        const x = e.clientX - rect.left; //x position within the element.
        const y = e.clientY - rect.top;  //y position within the element.
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        // Tilt calculations (-15 to 15 degrees max)
        const rotateX = ((centerY - y) / centerY) * 15;
        const rotateY = ((x - centerX) / centerX) * 15;
        
        badgeCard.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        
        // Glare position calculation
        cardGlare.style.opacity = '1';
        const glareX = (x / rect.width) * 100;
        const glareY = (y / rect.height) * 100;
        cardGlare.style.background = `radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255, 255, 255, 0.4) 0%, rgba(255, 255, 255, 0) 70%)`;
    });

    badgeWrapper.addEventListener('mouseleave', () => {
        if (isDragging) return;
        badgeCard.style.transform = 'rotateX(0) rotateY(0)';
        cardGlare.style.opacity = '0';
    });

    // --- Clock ---
    function updateClock() {
        const now = new Date();
        liveClock.textContent = now.toLocaleTimeString('en-US', { 
            hour12: false, 
            hour: '2-digit', 
            minute: '2-digit', 
            second: '2-digit' 
        });
    }
    updateClock();
    setInterval(updateClock, 1000);

    // --- Comprehensive Localized Dictionary ---
    const localizations = {
        en: {
            prompt: "akshay@portfolio:~$",
            headerTitle: "Creative Full Stack Engineer",
            cardRole: "Full Stack Developer",
            cardStatus: "SYSTEM ONLINE",
            badgeLabel: "[Drag & Move Me!]",
            menuLabel: "CMD:",
            welcome: `
<span class="text-green">━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━</span>

<span class="text-cyan">  ✧ Retro Terminal Environment Successfully Loaded ✧</span>

  <span class="text-white">Hello, World! I am Akshay Saitwal. 👋</span>
  <span class="text-muted">A dedicated full stack developer and creator ready to build amazing things.</span>

  <span class="text-cyan">Type 'help' in the terminal or use the buttons above to get started!</span>

<span class="text-green">━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━</span>`,
            help: `
<span class="text-green">╔═══════════════════════════════════════════════════════════════════════════╗</span>
<span class="text-green">║</span>  <span class="text-cyan">AVAILABLE COMMANDS IN ENGLISH</span>                                           <span class="text-green">║</span>
<span class="text-green">╠═══════════════════════════════════════════════════════════════════════════╣</span>
<span class="text-green">║</span>  <span class="text-white">help</span>         - Display all available terminal commands                  <span class="text-green">║</span>
<span class="text-green">║</span>  <span class="text-white">about</span>        - Get details about my background, biography & education   <span class="text-green">║</span>
<span class="text-green">║</span>  <span class="text-white">projects</span>     - Browse my production-grade engineering showcases         <span class="text-green">║</span>
<span class="text-green">║</span>  <span class="text-white">skills</span>       - Inspect my tech stack, frameworks, & languages           <span class="text-green">║</span>
<span class="text-green">║</span>  <span class="text-white">achievements</span> - Read about national hackathons and open-source wins     <span class="text-green">║</span>
<span class="text-green">║</span>  <span class="text-white">contact</span>      - Retrieve secure hotlines, LinkedIn, and GitHub links      <span class="text-green">║</span>
<span class="text-green">║</span>  <span class="text-white">clear</span>        - Flush the terminal output history                         <span class="text-green">║</span>
<span class="text-green">╚═══════════════════════════════════════════════════════════════════════════╝</span>`,
            about: `
<span class="text-cyan">┌───────────────────────────────────────────────────────────────────────────┐</span>
<span class="text-cyan">│</span>  <span class="text-white">BIOGRAPHY & PROFILE</span>                                                      <span class="text-cyan">│</span>
<span class="text-cyan">└───────────────────────────────────────────────────────────────────────────┘</span>

  <span class="text-green">Full Name:</span>    Akshay Saitwal
  <span class="text-green">Focus Area:</span>   Creative Web Applications, AI/ML Integrations, Software Engineering
  <span class="text-green">Location:</span>     Nagpur / Jalgaon, Maharashtra, India
  <span class="text-green">Status:</span>       Active & open to full-time opportunities

  <span class="text-white">Core Philosophy:</span>
  "We are not limited by ideas — we are limited by technology implementation.
  I aim to bridge that gap."

  <span class="text-cyan">Education:</span>
  • <span class="text-white">Priyadarshini College of Engineering, Nagpur</span>
    Pursuing B.E. in Artificial Intelligence & Data Science
  • <span class="text-white">Government Polytechnic Jalgaon (2022-2025)</span>
    Diploma in Information Technology`,
            projects: `
<span class="text-cyan">┌───────────────────────────────────────────────────────────────────────────┐</span>
<span class="text-cyan">│</span>  <span class="text-white">ENGINEERING SHOWCASE PROJECTS</span>                                            <span class="text-cyan">│</span>
<span class="text-cyan">└───────────────────────────────────────────────────────────────────────────┘</span>

<span class="text-amber">[01] Emerald AI</span>
     • <span class="text-muted">Interactive Android assistant client with premium glassmorphic visual system.</span>
     • <span class="text-white">Stack:</span> Kotlin, Retrofit2, OpenAI API, Jetpack Compose.

<span class="text-amber">[02] Life Safety Assistant</span>
     • <span class="text-muted">A demo-ready active one-tap SOS responder with crime heatmaps and smart route guidance.</span>
     • <span class="text-white">Stack:</span> React, Leaflet Map, Node.js, Express, MongoDB.
     • <span class="text-white">Source:</span> <a href="https://lnkd.in/ddXf4cyG" target="_blank">https://lnkd.in/ddXf4cyG</a>

<span class="text-amber">[03] AptiVerse</span>
     • <span class="text-muted">AI-driven mock interview environment integrating real-time gaze detection physics.</span>
     • <span class="text-white">Stack:</span> Next.js, Google Gemini Pro API, MediaPipe, Three.js.
     • <span class="text-white">Source:</span> <a href="https://lnkd.in/dTRfJqgY" target="_blank">https://lnkd.in/dTRfJqgY</a>

<span class="text-amber">[04] AI GitHub Repo Summarizer</span>
     • <span class="text-muted">Automated intelligent system capable of parsing and generating architecture maps of codebases.</span>
     • <span class="text-white">Stack:</span> Next.js, Python, Beautiful Soup, Gemini API.

<span class="text-amber">[05] AWAYTOGPJ</span>
     • <span class="text-muted">A dedicated centralized portal serving Government Polytechnic Jalgaon's academic needs.</span>
     • <span class="text-white">Stack:</span> Full Stack Web Technologies (PHP, MySQL, HTML5, Bootstrap).
     • <span class="text-white">Source:</span> <a href="https://lnkd.in/dcb3Taw8" target="_blank">https://lnkd.in/dcb3Taw8</a>`,
            skills: `
<span class="text-cyan">┌───────────────────────────────────────────────────────────────────────────┐</span>
<span class="text-cyan">│</span>  <span class="text-white">TECHNICAL STACK & COMPETENCY MATRIX</span>                                      <span class="text-cyan">│</span>
<span class="text-cyan">└───────────────────────────────────────────────────────────────────────────┘</span>

  <span class="text-green">Languages:</span>          JavaScript (ES6+), Python, Kotlin, Java (Core & Advanced), C, C++
  <span class="text-green">Web Frameworks:</span>     React.js, Next.js, Node.js, Express, PHP, Bootstrap, Tailwind CSS
  <span class="text-green">Databases:</span>          MongoDB, MySQL, SQLite
  <span class="text-green">AI & Vision:</span>        YOLOv8, OpenCV, Google Gemini, MediaPipe, LLM fine-tuning
  <span class="text-green">DevOps & Tools:</span>     Docker, Git, Github Actions, Linux Shell, XAMPP
  <span class="text-green">Quality Assurance:</span>  Selenium Automated Web Testing, Integration & Acceptance Testing`,
            achievements: `
<span class="text-cyan">┌───────────────────────────────────────────────────────────────────────────┐</span>
<span class="text-cyan">│</span>  <span class="text-white">NATIONAL HACKATHONS & RECOGNITIONS</span>                                       <span class="text-cyan">│</span>
<span class="text-cyan">└───────────────────────────────────────────────────────────────────────────┘</span>

  🏆 <span class="text-white">FireVision @ Ashwamedh 2026 Hackathon</span>
     <img src="images/a1.0.jpg" alt="FireVision" style="width: 200px; border-radius: 8px; margin: 10px 0;">
     • Represented CSE/IT department, built real-time computer vision Fire Detection system.
     • Trained customized YOLOv8 model using <span class="text-green">1,000+ custom high-intensity fire datasets</span>.

  🏆 <span class="text-white">6th Rank - ABHYUDAYA 25.0 Hackathon (IIIT Nagpur)</span>
     <img src="images/a2.0.jpg" alt="ABHYUDAYA" style="width: 200px; border-radius: 8px; margin: 10px 0;">
     • Competed in rigorous 24-hour hackathon, engineering a production-scale placement platform.
     • Implemented automated eligibility checkers and robust serverless database interfaces.

  🏆 <span class="text-white">SIH 2025 Nominee (Smart India Hackathon)</span>
     <img src="images/a3.0.jpg" alt="SIH" style="width: 200px; border-radius: 8px; margin: 10px 0;">
     • Nominated to represent team <span class="text-pink">Tech Saarthi</span> for Language Agnostic Chatbot system.
     • Engineered inclusive, highly scalable multilingual chatbot supporting major Indian dialects.

  🏆 <span class="text-white">ECWoC 2026 Open Source Contributor</span>
     <img src="images/a4.0.jpg" alt="ECWoC" style="width: 200px; border-radius: 8px; margin: 10px 0;">
     • Selected contributor in Elite Coders Winter of Code, contributing patches to public projects.

  🏆 <span class="text-white">Other Achievements</span>
     <img src="images/a5.0.jpg" alt="Other Achievements" style="width: 200px; border-radius: 8px; margin: 10px 0;">`,
            contact: `
<span class="text-cyan">┌───────────────────────────────────────────────────────────────────────────┐</span>
<span class="text-cyan">│</span>  <span class="text-white">SECURE CONTACT CHANNELS & HOTLINES</span>                                       <span class="text-cyan">│</span>
<span class="text-cyan">└───────────────────────────────────────────────────────────────────────────┘</span>

  <span class="text-green">Direct Hotline:</span>  +91 9975408566
  <span class="text-green">Email Endpoint:</span>  <a href="mailto:aksha.dev.094@gmail.com">aksha.dev.094@gmail.com</a>
  <span class="text-green">LinkedIn:</span>        <a href="https://www.linkedin.com/in/akshay-saitwal-462bb4286/" target="_blank">LinkedIn Profile</a>
  <span class="text-green">GitHub Code:</span>     <a href="https://github.com/akshau094" target="_blank">GitHub Profile</a>

  <span class="text-muted">Feel free to ping me for high-impact software engineering projects!</span>`
        },
        hi: {
            prompt: "अक्षय@पोर्टफोलियो:~$",
            headerTitle: "सृजनात्मक फुल स्टैक इंजीनियर",
            cardRole: "फुल स्टैक डेवलपर",
            cardStatus: "प्रणाली सक्रिय",
            badgeLabel: "[मुझे खींचें और घुमाएं!]",
            menuLabel: "आदेश:",
            welcome: `
<span class="text-green">━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━</span>

<span class="text-cyan">  ✧ रेट्रो टर्मिनल वातावरण सफलतापूर्वक लोड हो गया है ✧</span>

  <span class="text-white">नमस्ते दुनिया! मैं अक्षय सायटवाल हूँ। 👋</span>
  <span class="text-muted">एक समर्पित फुल स्टैक डेवलपर जो तकनीकी नवाचार के माध्यम से समस्याओं को हल करने में विश्वास रखता है।</span>

  <span class="text-cyan">शुरू करने के लिए टर्मिनल में 'help' टाइप करें या ऊपर दिए गए बटनों का उपयोग करें!</span>

<span class="text-green">━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━</span>`,
            help: `
<span class="text-green">╔═══════════════════════════════════════════════════════════════════════════╗</span>
<span class="text-green">║</span>  <span class="text-cyan">हिंदी में उपलब्ध टर्मिनल आदेश</span>                                              <span class="text-green">║</span>
<span class="text-green">╠═══════════════════════════════════════════════════════════════════════════╣</span>
<span class="text-green">║</span>  <span class="text-white">help</span>         - सभी उपलब्ध टर्मिनल कमांड की सूची दिखाएं                  <span class="text-green">║</span>
<span class="text-green">║</span>  <span class="text-white">about</span>        - मेरी पृष्ठभूमि, शिक्षा और जीवनी के बारे में जानें         <span class="text-green">║</span>
<span class="text-green">║</span>  <span class="text-white">projects</span>     - मेरे द्वारा बनाए गए सर्वश्रेष्ठ प्रोजेक्ट्स की सूची      <span class="text-green">║</span>
<span class="text-green">║</span>  <span class="text-white">skills</span>       - मेरी तकनीकी दक्षता, प्रोग्रामिंग भाषाएँ और टूल्स देखें   <span class="text-green">║</span>
<span class="text-green">║</span>  <span class="text-white">achievements</span> - मेरे हैकथॉन जीत और राष्ट्रीय स्तर की उपलब्धियों को पढ़ें   <span class="text-green">║</span>
<span class="text-green">║</span>  <span class="text-white">contact</span>      - मुझसे संपर्क करने के माध्यम और लिंक्स प्राप्त करें         <span class="text-green">║</span>
<span class="text-green">║</span>  <span class="text-white">clear</span>        - टर्मिनल स्क्रीन को साफ करें                             <span class="text-green">║</span>
<span class="text-green">╚═══════════════════════════════════════════════════════════════════════════╝</span>`,
            about: `
<span class="text-cyan">┌───────────────────────────────────────────────────────────────────────────┐</span>
<span class="text-cyan">│</span>  <span class="text-white">जीवनी एवं प्रोफाइल</span>                                                       <span class="text-cyan">│</span>
<span class="text-cyan">└───────────────────────────────────────────────────────────────────────────┘</span>

  <span class="text-green">पूरा नाम:</span>      अक्षय सायटवाल
  <span class="text-green">मुख्य क्षेत्र:</span>   क्रिएटिव वेब डेवलपमेंट, कृत्रिम बुद्धिमत्ता (AI) एकीकरण, सॉफ्टवेयर इंजीनियरिंग
  <span class="text-green">स्थान:</span>        नागपुर / जलगांव, महाराष्ट्र, भारत
  <span class="text-green">स्थिति:</span>       सक्रिय और नए अवसरों के लिए तैयार

  <span class="text-white">मेरा दर्शन:</span>
  "हम विचारों से सीमित नहीं हैं — हम तकनीक के कार्यान्वयन से सीमित हैं।
  मैं उसी अंतर को पाटने के लिए तत्पर हूँ।"

  <span class="text-cyan">शिक्षा:</span>
  • <span class="text-white">प्रियदर्शिनी कॉलेज ऑफ इंजीनियरिंग, नागपुर</span>
    आर्टिफिशियल इंटेलिजेंस और डेटा साइंस में बी.ई. (अध्ययनरत)
  • <span class="text-white">शासकीय पॉलिटेक्निक जलगांव (2022-2025)</span>
    सूचना प्रौद्योगिकी (IT) में डिप्लोमा`,
            projects: `
<span class="text-cyan">┌───────────────────────────────────────────────────────────────────────────┐</span>
<span class="text-cyan">│</span>  <span class="text-white">प्रोजेक्ट्स का प्रदर्शन</span>                                                   <span class="text-cyan">│</span>
<span class="text-cyan">└───────────────────────────────────────────────────────────────────────────┘</span>

<span class="text-amber">[01] Emerald AI</span>
     • <span class="text-muted">ग्लासमॉर्फिक विजुअल सिस्टम के साथ इंटरैक्टिव एंड्रॉइड सहायक एप्लिकेशन।</span>
     • <span class="text-white">तकनीक:</span> Kotlin, Retrofit2, OpenAI API, Jetpack Compose.

<span class="text-amber">[02] Life Safety Assistant</span>
     • <span class="text-muted">एक टैप पर एसओएस अलर्ट भेजने वाला सिस्टम, जिसमें अपराध मानचित्र और सुरक्षित मार्ग मार्गदर्शन है।</span>
     • <span class="text-white">तकनीक:</span> React, Leaflet, Node.js, Express, MongoDB.
     • <span class="text-white">लिंक:</span> <a href="https://lnkd.in/ddXf4cyG" target="_blank">https://lnkd.in/ddXf4cyG</a>

<span class="text-amber">[03] AptiVerse</span>
     • <span class="text-muted">एआई द्वारा संचालित मॉक इंटरव्यू प्लेटफॉर्म, जिसमें आंखों के मूवमेंट को ट्रैक किया जाता है।</span>
     • <span class="text-white">तकनीक:</span> Next.js, Gemini API, MediaPipe, Three.js.
     • <span class="text-white">लिंक:</span> <a href="https://lnkd.in/dTRfJqgY" target="_blank">https://lnkd.in/dTRfJqgY</a>`,
            skills: `
<span class="text-cyan">┌───────────────────────────────────────────────────────────────────────────┐</span>
<span class="text-cyan">│</span>  <span class="text-white">तकनीकी दक्षता एवं प्रोग्रामिंग भाषाएँ</span>                                      <span class="text-cyan">│</span>
<span class="text-cyan">└───────────────────────────────────────────────────────────────────────────┘</span>

  <span class="text-green">प्रोग्रामिंग भाषाएँ:</span>  JavaScript, Python, Kotlin, Java, C, C++
  <span class="text-green">वेब फ्रेमवर्क्स:</span>     React.js, Next.js, Node.js, Express, PHP, Bootstrap, Tailwind CSS
  <span class="text-green">डेटाबेस:</span>          MongoDB, MySQL, SQLite
  <span class="text-green">कृत्रिम बुद्धिमत्ता:</span>  YOLOv8, OpenCV, Google Gemini, MediaPipe, कंप्यूटर विज़न
  <span class="text-green">सॉफ्टवेयर टेस्टिंग:</span>  Selenium, यूनिट टेस्टिंग, इंटीग्रेशन और सिस्टम टेस्टिंग`,
            achievements: `
<span class="text-cyan">┌───────────────────────────────────────────────────────────────────────────┐</span>
<span class="text-cyan">│</span>  <span class="text-white">राष्ट्रीय हैकथॉन और उपलब्धियां</span>                                            <span class="text-cyan">│</span>
<span class="text-cyan">└───────────────────────────────────────────────────────────────────────────┘</span>

  🏆 <span class="text-white">फायरविजन @ अश్వమేధ 2026 हैकథॉన</span>
     <img src="images/a1.0.jpg" alt="FireVision" style="width: 200px; border-radius: 8px; margin: 10px 0;">
     • కంప్యూటర్ విజన్ ఆధారిత అగ్ని తీవ్రతను గుర్తించే మరియు స్వయంచాలక నివేదికను తయారు చేసే వ్యవస్థ.
     • YOLOv8 మోడల్‌ను <span class="text-green">1,000+ అగ్ని చిత్రలపై</span> ప్రశిక్షణ ఇవ్వబడింది.

  🏆 <span class="text-white">6వ స్థానం - అభ్యుదయ 25.0 హ్యాకాథాన్ (IIIT నాగపూర్)</span>
     <img src="images/a2.0.jpg" alt="ABHYUDAYA" style="width: 200px; border-radius: 8px; margin: 10px 0;">
     • 24 గంటల జాతీయ హ్యాకాథాన్‌లో ఆధునిక క్యాంపస్ ప్లేస్‌మెంట్ ప్లాట్‌ఫారమ్‌ను నిర్మించారు.

  🏆 <span class="text-white">స్మార్ట్ ఇండియా హ్యాకాథాన్ (SIH 2025) నామినేట్</span>
     <img src="images/a3.0.jpg" alt="SIH" style="width: 200px; border-radius: 8px; margin: 10px 0;">
     • <span class="text-pink">Tech Saarthi</span> బృందాన్ని నాయకత్వం వహించారు, బహుభాషా చాట్‌బాట్ ప్రాజెక్ట్ కోసం నామినేట్.

  🏆 <span class="text-white">ఇతర సాధనలు</span>
     <img src="images/a5.0.jpg" alt="Other Achievements" style="width: 200px; border-radius: 8px; margin: 10px 0;">`,
            contact: `
<span class="text-cyan">┌───────────────────────────────────────────────────────────────────────────┐</span>
<span class="text-cyan">│</span>  <span class="text-white">संपर्क करने के सुरक्षित माध्यम</span>                                            <span class="text-cyan">│</span>
<span class="text-cyan">└───────────────────────────────────────────────────────────────────────────┘</span>

  <span class="text-green">फ़ोन नंबर:</span>     +91 9975408566
  <span class="text-green">ईमेल पता:</span>     <a href="mailto:aksha.dev.094@gmail.com">aksha.dev.094@gmail.com</a>
  <span class="text-green">लिंक्डइन:</span>      <a href="https://www.linkedin.com/in/akshay-saitwal-462bb4286/" target="_blank">लिंक्डइन प्रोफाइल</a>
  <span class="text-green">गिटहब:</span>        <a href="https://github.com/akshau094" target="_blank">गिटहब प्रोफाइल</a>`
        },
        mr: {
            prompt: "अक्षय@पोर्टफोलियो:~$",
            headerTitle: "सृजनशील फुल स्टॅक अभियंता",
            cardRole: "फुल स्टॅक अभियंता",
            cardStatus: "प्रणाली सक्रिय",
            badgeLabel: "[मला ओढा आणि फिरवा!]",
            menuLabel: "आदेश:",
            welcome: `
<span class="text-green">━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━</span>

<span class="text-cyan">  ✧ रेट्रो टर्मिनल पर्यावरण यशस्वीरित्या लोड झाले आहे ✧</span>

  <span class="text-white">नमस्कार मित्रांनो! मी अक्षय सायटवाल आहे. 👋</span>
  <span class="text-muted">नवनवीन तांत्रिक कल्पना प्रत्यक्षात आणणारा आणि समस्यांवर उपाय शोधणारा एक सॉफ्टवेअर इंजिनिअर.</span>

  <span class="text-cyan">सुरू करण्यासाठी टर्मिनलमध्ये 'help' टाईप करा किंवा वरील बटणावर क्लिक करा!</span>

<span class="text-green">━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━</span>`,
            help: `
<span class="text-green">╔═══════════════════════════════════════════════════════════════════════════╗</span>
<span class="text-green">║</span>  <span class="text-cyan">मराठीमध्ये उपलब्ध टर्मिनल आदेश</span>                                            <span class="text-green">║</span>
<span class="text-green">╠═══════════════════════════════════════════════════════════════════════════╣</span>
<span class="text-green">║</span>  <span class="text-white">help</span>         - सर्व उपलब्ध टर्मिनल कमांड्सची यादी पहा                      <span class="text-green">║</span>
<span class="text-green">║</span>  <span class="text-white">about</span>        - माझी माहिती, शिक्षण आणि जीवनप्रवास जाणून घ्या            <span class="text-green">║</span>
<span class="text-green">║</span>  <span class="text-white">projects</span>     - माझ्या महत्त्वाच्या तांत्रिक प्रकल्पांची यादी पहा         <span class="text-green">║</span>
<span class="text-green">║</span>  <span class="text-white">skills</span>       - माझी तांत्रिक कौशल्ये आणि प्रोग्रामिंग भाषांची यादी          <span class="text-green">║</span>
<span class="text-green">║</span>  <span class="text-white">achievements</span> - राष्ट्रीय हॅकाथॉनमधील यश आणि पुरस्कार वाचा              <span class="text-green">║</span>
<span class="text-green">║</span>  <span class="text-white">contact</span>      - माझ्याशी संपर्क साधण्याचे मार्ग आणि लिंक्स शोधा             <span class="text-green">║</span>
<span class="text-green">║</span>  <span class="text-white">clear</span>        - टर्मिनल स्क्रीन पूर्णपणे स्वच्छ करा                       <span class="text-green">║</span>
<span class="text-green">╚═══════════════════════════════════════════════════════════════════════════╝</span>`,
            about: `
<span class="text-cyan">┌───────────────────────────────────────────────────────────────────────────┐</span>
<span class="text-cyan">│</span>  <span class="text-white">माझी पार्श्वभूमी आणि जीवनी</span>                                              <span class="text-cyan">│</span>
<span class="text-cyan">└───────────────────────────────────────────────────────────────────────────┘</span>

  <span class="text-green">पूर्ण नाव:</span>     अक्षय सायटवाल
  <span class="text-green">स्थान:</span>        नागपूर / जळगाव, महाराष्ट्र, भारत
  <span class="text-green">परिस्थिती:</span>    नवीन आव्हानात्मक कामांसाठी उपलब्ध

  <span class="text-white">माझे विचार:</span>
  "आम्ही फक्त कल्पनांनी मर्यादित नसतो, तर तंत्रज्ञानाच्या अंमलबजावणीने असतो.
  मी तीच दरी भरून काढण्यासाठी कार्यरत आहे."

  <span class="text-cyan">शिक्षण:</span>
  • <span class="text-white">प्रियदर्शिनी कॉलेज ऑफ इंजिनिअरिंग, नागपूर</span>
    आर्टिफिशियल इंटेलिजन्स आणि डेटा सायन्स शाखेत बी.ई. (अध्ययनरत)
  • <span class="text-white">शासकीय तंत्रनिकेतन जळगाव (२०२२-२०२५)</span>
    माहिती तंत्रज्ञान (IT) शाखेत डिप्लोमा प्राप्त`,
            projects: `
<span class="text-cyan">┌───────────────────────────────────────────────────────────────────────────┐</span>
<span class="text-cyan">│</span>  <span class="text-white">प्रकल्प प्रदर्शन</span>                                                         <span class="text-cyan">│</span>
<span class="text-cyan">└───────────────────────────────────────────────────────────────────────────┘</span>

<span class="text-amber">[01] Emerald AI</span>
     • <span class="text-muted">ग्लासमॉर्फिक डिझाइनसह तयार केलेले एक प्रगत संवाद साधणारे अँड्रॉइड ॲप्लिकेशन.</span>
     • <span class="text-white">तंत्रज्ञान:</span> Kotlin, Retrofit2, OpenAI API.

<span class="text-amber">[02] Life Safety Assistant</span>
     • <span class="text-muted">४८ तासात हॅकाथॉनमध्ये बनवलेले एक सुरक्षेसाठीचे नकाशा मार्गदर्शन व SOS ॲप्लिकेशन.</span>
     • <span class="text-white">तंत्रज्ञान:</span> React, Leaflet, Node.js, Express, MongoDB.
     • <span class="text-white">लिंक:</span> <a href="https://lnkd.in/ddXf4cyG" target="_blank">https://lnkd.in/ddXf4cyG</a>`,
            skills: `
<span class="text-cyan">┌───────────────────────────────────────────────────────────────────────────┐</span>
<span class="text-cyan">│</span>  <span class="text-white">तांत्रिक कौशल्ये आणि प्रोग्रामिंग भाषा</span>                                    <span class="text-cyan">│</span>
<span class="text-cyan">└───────────────────────────────────────────────────────────────────────────┘</span>

  <span class="text-green">प्रोग्रामिंग भाषा:</span>  JavaScript, Python, Kotlin, Java, C, C++
  <span class="text-green">वेब फ्रेमवर्क:</span>     React.js, Next.js, Node.js, Express, PHP, Bootstrap, Tailwind CSS
  <span class="text-green">डेटाबेस:</span>          MongoDB, MySQL, SQLite
  <span class="text-green">प्रगत तंत्रज्ञान:</span>   YOLOv8, OpenCV, Google Gemini, MediaPipe, कॉम्प्युटर व्हिजन`,
            achievements: `
<span class="text-cyan">┌───────────────────────────────────────────────────────────────────────────┐</span>
<span class="text-cyan">│</span>  <span class="text-white">राष्ट्रीय स्तरावरील यश आणि हॅकाथॉन</span>                                         <span class="text-cyan">│</span>
<span class="text-cyan">└───────────────────────────────────────────────────────────────────────────┘</span>

  🏆 <span class="text-white">फायरव्हिजन @ अश्वमेध २०२६ हॅकाथॉन</span>
     • कॉम्प्युटर व्हिजनचा वापर करून आग आणि तिची तीव्रता शोधणारी यंत्रणा विकसित केली.
     • <span class="text-green">१००० पेक्षा जास्त आगीच्या छायाचित्रांवर</span> मॉडेलचे प्रशिक्षण पूर्ण केले.

  🏆 <span class="text-white">६ वे स्थान - अभ्युदय २५.० हॅकाथॉन (IIIT नागपूर)</span>
     • २४ तासांच्या हॅकाथॉनमध्ये प्रगत कॅम्पस प्लेसमेंट प्लॅटफॉर्मची निर्मिती केली.

  🏆 <span class="text-white">स्मार्ट इंडिया हॅकाथॉन (SIH २०२५) नामांकित</span>
     • <span class="text-pink">Tech Saarthi</span> टीमचे नेतृत्व, बहुभाषिक चॅटबॉट प्रकल्पासाठी नामांकन.`,
            contact: `
<span class="text-cyan">┌───────────────────────────────────────────────────────────────────────────┐</span>
<span class="text-cyan">│</span>  <span class="text-white">संपर्क साधण्याचे अधिकृत मार्ग</span>                                             <span class="text-cyan">│</span>
<span class="text-cyan">└───────────────────────────────────────────────────────────────────────────┘</span>

  <span class="text-green">मोबाईल क्रमांक:</span> +९१ ९९७५NDA५६६
  <span class="text-green">ईमेल आयडी:</span>      <a href="mailto:aksha.dev.094@gmail.com">aksha.dev.094@gmail.com</a>
  <span class="text-green">लिंक्डइन:</span>       <a href="https://www.linkedin.com/in/akshay-saitwal-462bb4286/" target="_blank">लिंक्डइन प्रोफाइल</a>
  <span class="text-green">गिटहब:</span>         <a href="https://github.com/akshau094" target="_blank">गिटहब प्रोफाइल</a>`
        },
        es: {
            prompt: "akshay@portafolio:~$",
            headerTitle: "Ingeniero Full Stack Creativo",
            cardRole: "Desarrollador Full Stack",
            cardStatus: "SISTEMA ACTIVO",
            badgeLabel: "[¡Arrástrame y muéveme!]",
            menuLabel: "CMD:",
            welcome: `
<span class="text-green">━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━</span>

<span class="text-cyan">  ✧ Entorno de Terminal Retro Cargado con Éxito ✧</span>

  <span class="text-white">¡Hola, Mundo! Soy Akshay Saitwal. 👋</span>
  <span class="text-muted">Un desarrollador e ingeniero apasionado listo para construir soluciones tecnológicas.</span>

  <span class="text-cyan">¡Escribe 'help' en la terminal o usa los botones para comenzar!</span>

<span class="text-green">━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━</span>`,
            help: `
<span class="text-green">╔═══════════════════════════════════════════════════════════════════════════╗</span>
<span class="text-green">║</span>  <span class="text-cyan">COMANDOS DISPONIBLES EN ESPAÑOL</span>                                         <span class="text-green">║</span>
<span class="text-green">╠═══════════════════════════════════════════════════════════════════════════╣</span>
<span class="text-green">║</span>  <span class="text-white">help</span>         - Mostrar todos los comandos del terminal                   <span class="text-green">║</span>
<span class="text-green">║</span>  <span class="text-white">about</span>        - Detalles sobre mi biografía, educación y perfil           <span class="text-green">║</span>
<span class="text-green">║</span>  <span class="text-white">projects</span>     - Explorar mis principales proyectos de ingeniería          <span class="text-green">║</span>
<span class="text-green">║</span>  <span class="text-white">skills</span>       - Examinar mis tecnologías, frameworks y lenguajes         <span class="text-green">║</span>
<span class="text-green">║</span>  <span class="text-white">achievements</span> - Ver mis victorias en hackathons nacionales y open source  <span class="text-green">║</span>
<span class="text-green">║</span>  <span class="text-white">contact</span>      - Obtener mis canales de contacto, LinkedIn y GitHub       <span class="text-green">║</span>
<span class="text-green">║</span>  <span class="text-white">clear</span>        - Limpiar la pantalla de la terminal                        <span class="text-green">║</span>
<span class="text-green">╚═══════════════════════════════════════════════════════════════════════════╝</span>`,
            about: `
<span class="text-cyan">┌───────────────────────────────────────────────────────────────────────────┐</span>
<span class="text-cyan">│</span>  <span class="text-white">BIOGRAFÍA Y PERFIL</span>                                                       <span class="text-cyan">│</span>
<span class="text-cyan">└───────────────────────────────────────────────────────────────────────────┘</span>

  <span class="text-green">Nombre Completo:</span> Akshay Saitwal
  <span class="text-green">Ubicación:</span>       Nagpur / Jalgaon, Maharashtra, India
  <span class="text-green">Filosofía:</span>
  "No estamos limitados por las ideas, sino por la implementación tecnológica.
  Mi objetivo es cerrar esa brecha."`,
            projects: `
<span class="text-cyan">┌───────────────────────────────────────────────────────────────────────────┐</span>
<span class="text-cyan">│</span>  <span class="text-white">PROYECTOS DESTACADOS</span>                                                     <span class="text-cyan">│</span>
<span class="text-cyan">└───────────────────────────────────────────────────────────────────────────┘</span>

<span class="text-amber">[01] Emerald AI</span>
     • Asistente interactivo Android con diseño premium.
<span class="text-amber">[02] Life Safety Assistant</span>
     • Plataforma de seguridad activa con mapas de calor y SOS.
     • Enlace: <a href="https://lnkd.in/ddXf4cyG" target="_blank">https://lnkd.in/ddXf4cyG</a>`,
            skills: `
  <span class="text-green">Lenguajes:</span>       JavaScript, Python, Kotlin, Java, C, C++
  <span class="text-green">Frameworks:</span>      React.js, Next.js, Node.js, Express, PHP, Tailwind CSS
  <span class="text-green">Bases de Datos:</span>  MongoDB, MySQL, SQLite`,
            achievements: `
  🏆 <span class="text-white">FireVision @ Ashwamedh 2026</span>
     • Sistema de detección de incendios mediante inteligencia artificial YOLOv8.
  🏆 <span class="text-white">6º Puesto - Hackathon ABHYUDAYA 25.0</span>
  🏆 <span class="text-white">Nominado SIH 2025 (Smart India Hackathon)</span>`,
            contact: `
  <span class="text-green">Hotline:</span>   +91 9975408566
  <span class="text-green">LinkedIn:</span>  <a href="https://www.linkedin.com/in/akshay-saitwal-462bb4286/" target="_blank">Perfil</a>
  <span class="text-green">GitHub:</span>    <a href="https://github.com/akshau094" target="_blank">Perfil</a>`
        },
        ja: {
            prompt: "akshay@portfolio:~$",
            headerTitle: "クリエイティブ・フルスタック・エンジニア",
            cardRole: "フルスタック・デベロッパー",
            cardStatus: "システムオンライン",
            badgeLabel: "[ドラッグ＆ムーブしてください！]",
            menuLabel: "コマンド:",
            welcome: `
<span class="text-green">━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━</span>

<span class="text-cyan">  ✧ レトロ・ターミナル・システム環境ロード完了 ✧</span>

  <span class="text-white">ハロー・ワールド！アクシャ・サイトワルです。 👋</span>
  <span class="text-muted">テクノロジーの力で現実世界の課題を解決する、情熱的なソフトウェア開発者です。</span>

  <span class="text-cyan">開始するには 'help' を入力するか、上のメニューボタンを押してください！</span>

<span class="text-green">━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━</span>`,
            help: `
<span class="text-green">╔═══════════════════════════════════════════════════════════════════════════╗</span>
<span class="text-green">║</span>  <span class="text-cyan">日本語で利用可能なターミナルコマンド</span>                                      <span class="text-green">║</span>
<span class="text-green">╠═══════════════════════════════════════════════════════════════════════════╣</span>
<span class="text-green">║</span>  <span class="text-white">help</span>         - 利用可能な全コマンドのリストを表示                        <span class="text-green">║</span>
<span class="text-green">║</span>  <span class="text-white">about</span>        - 私の経歴、専門分野、学歴の情報を紹介                      <span class="text-green">║</span>
<span class="text-green">║</span>  <span class="text-white">projects</span>     - これまでに手掛けた主要なエンジニアリング・プロジェクト紹介    <span class="text-green">║</span>
<span class="text-green">║</span>  <span class="text-white">skills</span>       - プログラミング言語、フレームワーク、ツールの詳細表示      <span class="text-green">║</span>
<span class="text-green">║</span>  <span class="text-white">achievements</span> - 全国ハッカソン受賞歴、オープンソースでの貢献を紹介         <span class="text-green">║</span>
<span class="text-green">║</span>  <span class="text-white">contact</span>      - お問い合わせ用メールアドレス、GitHub、LinkedInへのリンク    <span class="text-green">║</span>
<span class="text-green">║</span>  <span class="text-white">clear</span>        - ターミナル画面の出力をクリーンにする                       <span class="text-green">║</span>
<span class="text-green">╚═══════════════════════════════════════════════════════════════════════════╝</span>`,
            about: `
<span class="text-cyan">┌───────────────────────────────────────────────────────────────────────────┐</span>
<span class="text-cyan">│</span>  <span class="text-white">自己紹介 ＆ プロフィール</span>                                                 <span class="text-cyan">│</span>
<span class="text-cyan">└───────────────────────────────────────────────────────────────────────────┘</span>

  <span class="text-green">氏名:</span>         アクシャ・サイトワル (Akshay Saitwal)
  <span class="text-green">専門:</span>         クリエイティブWeb開発、AI/機械学習、ソフトウェア開発
  <span class="text-green">現在地:</span>       インド、マハーラーシュトラ州 (Nagpur / Jalgaon)
  
  <span class="text-white">開発理念:</span>
  「私たちはアイデアによって制限されるのではない。実装能力によって制限されるのだ。
  私はそのギャップを埋める存在でありたい。」

  <span class="text-cyan">学歴:</span>
  • <span class="text-white">プリーヤダルシニ工科大学、ナグプール校</span>
    人工知能およびデータサイエンス専攻（学士課程在学中）
  • <span class="text-white">ジャルガオン国立ポリテクニック校 (2022-2025)</span>
    情報技術学科（ディプロマ取得）`,
            projects: `
<span class="text-cyan">┌───────────────────────────────────────────────────────────────────────────┐</span>
<span class="text-cyan">│</span>  <span class="text-white">主要エンジニアリングプロジェクト</span>                                           <span class="text-cyan">│</span>
<span class="text-cyan">└───────────────────────────────────────────────────────────────────────────┘</span>

<span class="text-amber">[01] Emerald AI</span>
     • <span class="text-muted">グラスモフィズム（すりガラス調）デザインを施したAndroid向けAIアシスタント。</span>
     • <span class="text-white">構成:</span> Kotlin, Retrofit2, OpenAI API, Jetpack Compose.

<span class="text-amber">[02] Life Safety Assistant</span>
     • <span class="text-muted">ワンタップでSOS発信、ヒートマップや安全ルートを案内する防災用アプリ。</span>
     • <span class="text-white">構成:</span> React, Leaflet Maps, Node.js, Express, MongoDB.
     • <span class="text-white">ソース:</span> <a href="https://lnkd.in/ddXf4cyG" target="_blank">https://lnkd.in/ddXf4cyG</a>`,
            skills: `
  <span class="text-green">言語:</span>         JavaScript, Python, Kotlin, Java, C, C++
  <span class="text-green">フレームワーク:</span> React.js, Next.js, Node.js, Express, PHP, Tailwind CSS
  <span class="text-green">データベース:</span>   MongoDB, MySQL, SQLite
  <span class="text-green">AI ＆ 画像処理:</span> YOLOv8, OpenCV, Google Gemini, MediaPipe`,
            achievements: `
  🏆 <span class="text-white">FireVision @ Ashwamedh 2026 ハッカソン</span>
     • コンピュータビジョンとYOLOv8を用いた、リアルタイム火災検出・自動レポート作成。
     • <span class="text-green">1,000枚以上の火災画像データ</span>でモデルをトレーニング。

  🏆 <span class="text-white">第6位入賞 - ABHYUDAYA 25.0 ハッカソン (IIIT Nagpur)</span>
     • 24時間ハッカソンで、スケーラブルな大学就職支援プラットフォームを構築。

  🏆 <span class="text-white">SIH 2025 (スマート・インディア・ハッカソン) 代表ノミネート</span>
     • チーム <span class="text-pink">Tech Saarthi</span> 代表。多言語AIチャットボットシステムを構築。`,
            contact: `
  <span class="text-green">電話番号:</span>   +91 9975408566
  <span class="text-green">メール:</span>     <a href="mailto:aksha.dev.094@gmail.com">aksha.dev.094@gmail.com</a>
  <span class="text-green">LinkedIn:</span>  <a href="https://www.linkedin.com/in/akshay-saitwal-462bb4286/" target="_blank">プロフィール</a>
  <span class="text-green">GitHub:</span>    <a href="https://github.com/akshau094" target="_blank">プロフィール</a>`
        }
    };

    // --- Achievements Data (grouped images) ---
    const achievementsData = [
        {
            title: "FireVision @ Ashwamedh 2026 Hackathon",
            description: "Represented CSE/IT department, built real-time computer vision Fire Detection system. Trained customized YOLOv8 model using 1,000+ custom high-intensity fire datasets.",
            images: ["images/a1.0.jpg", "images/a1.1.jpg", "images/a1.2.jpg", "images/a1.3.jpg"]
        },
        {
            title: "6th Rank - ABHYUDAYA 25.0 Hackathon",
            description: "Competed in rigorous 24-hour hackathon, engineering a production-scale placement platform. Implemented automated eligibility checkers and robust serverless database interfaces.",
            images: ["images/a2.0.jpg", "images/a2.1.jpg", "images/a2.2.jpg"]
        },
        {
            title: "SIH 2025 Nominee",
            description: "Nominated to represent team Tech Saarthi for Language Agnostic Chatbot system. Engineered inclusive, highly scalable multilingual chatbot supporting major Indian dialects.",
            images: ["images/a3.0.jpg", "images/a3.1.jpg", "images/a3.2.jpg"]
        },
        {
            title: "ECWoC 2026 Open Source Contributor",
            description: "Selected contributor in Elite Coders Winter of Code, contributing patches to public projects.",
            images: ["images/a4.0.jpg", "images/a4.1.jpg", "images/a4.2.jpg"]
        },
        {
            title: "Other Achievements",
            description: "Multiple other achievements and recognitions in various competitions and events.",
            images: ["images/a5.0.jpg"]
        }
    ];

    // --- Render Achievements as Scrollable List ---
    function renderAchievements() {
        achievementsList.innerHTML = '';
        achievementImageIndices = achievementsData.map(() => 0); // Initialize to 0
        
        achievementsData.forEach((achievement, achievementIndex) => {
            // Create achievement item
            const item = document.createElement('div');
            item.className = 'achievement-item';
            
            // Text section
            const textSection = document.createElement('div');
            textSection.className = 'achievement-item-text';
            textSection.innerHTML = `
                <div class="achievement-item-title">${achievement.title}</div>
                <div class="achievement-item-description">${achievement.description}</div>
            `;
            
            // Images section
            const imagesSection = document.createElement('div');
            imagesSection.className = 'achievement-item-images';
            
            // Add navigation buttons
            const navButtons = document.createElement('div');
            navButtons.className = 'achievement-item-nav';
            navButtons.innerHTML = `
                <button class="achievement-item-nav-btn achievement-item-nav-prev">&lt;</button>
                <button class="achievement-item-nav-btn achievement-item-nav-next">&gt;</button>
            `;
            
            // Add stacked images
            achievement.images.forEach((imgSrc, imgIndex) => {
                const imgDiv = document.createElement('div');
                imgDiv.className = 'achievement-item-image';
                imgDiv.dataset.index = imgIndex;
                imgDiv.dataset.achievementIndex = achievementIndex;
                
                imgDiv.innerHTML = `<img src="${imgSrc}" alt="${achievement.title}">`;
                imagesSection.appendChild(imgDiv);
                
                // Click listener for modal
                imgDiv.addEventListener('click', () => {
                    openModal(achievement.images, imgIndex);
                });
            });
            
            imagesSection.appendChild(navButtons);
            
            // Add nav button listeners
            const prevBtn = navButtons.querySelector('.achievement-item-nav-prev');
            const nextBtn = navButtons.querySelector('.achievement-item-nav-next');
            
            prevBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                if (achievementImageIndices[achievementIndex] > 0) {
                    achievementImageIndices[achievementIndex]--;
                    updateImageStack(imagesSection, achievement, achievementIndex);
                }
            });
            
            nextBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                if (achievementImageIndices[achievementIndex] < achievement.images.length - 1) {
                    achievementImageIndices[achievementIndex]++;
                    updateImageStack(imagesSection, achievement, achievementIndex);
                }
            });
            
            // Initial stack update
            updateImageStack(imagesSection, achievement, achievementIndex);
            
            // Add staggered animation delay
            item.style.animationDelay = `${achievementIndex * 0.2}s`;
            
            item.appendChild(textSection);
            item.appendChild(imagesSection);
            achievementsList.appendChild(item);
        });
        
        // Add modal close listeners
        imageModalClose.addEventListener('click', closeModal);
        imageModal.addEventListener('click', (e) => {
            if (e.target === imageModal) closeModal();
        });
        
        imageModalPrev.addEventListener('click', () => {
            if (currentModalIndex > 0) {
                currentModalIndex--;
                imageModalImg.src = currentModalImages[currentModalIndex];
            }
        });
        
        imageModalNext.addEventListener('click', () => {
            if (currentModalIndex < currentModalImages.length - 1) {
                currentModalIndex++;
                imageModalImg.src = currentModalImages[currentModalIndex];
            }
        });
    }
    
    // --- Update Image Stack Positioning ---
    function updateImageStack(container, achievement, achievementIndex) {
        const imgDivs = container.querySelectorAll('.achievement-item-image');
        const currentIndex = achievementImageIndices[achievementIndex];
        
        imgDivs.forEach((imgDiv, index) => {
            // Calculate offset from current index
            const offset = index - currentIndex;
            const scale = Math.max(0.92 - Math.abs(offset) * 0.04, 0.8);
            const translateY = offset * 8;
            const translateX = offset * 12;
            const opacity = Math.max(1 - Math.abs(offset) * 0.3, 0.3);
            const zIndex = achievement.images.length - Math.abs(offset) + (offset >= 0 ? 10 : 0);
            
            imgDiv.style.transform = `translate(${translateX}px, ${translateY}px) scale(${scale})`;
            imgDiv.style.zIndex = zIndex;
            imgDiv.style.opacity = opacity;
        });
    }
    
    // --- Modal Functions ---
    function openModal(images, startIndex) {
        currentModalImages = images;
        currentModalIndex = startIndex;
        imageModalImg.src = images[startIndex];
        imageModal.style.display = 'flex';
    }
    
    function closeModal() {
        imageModal.style.display = 'none';
    }

    // --- Typewriter Dynamic Output Rendering Engine ---
    function typeOutput(element, text, speed = 4) {
        return new Promise((resolve) => {
            isTypingOutput = true;
            element.innerHTML = '';
            let index = 0;
            const fullText = text;
            
            function addNext() {
                if (index < fullText.length) {
                    let chunk = '';
                    let tagOpen = false;
                    
                    // Parse HTML tags atomically so typewriter styling doesn't break middle-render
                    while (index < fullText.length && (tagOpen || fullText[index] !== '<' || chunk.length < 1)) {
                        if (fullText[index] === '<') tagOpen = true;
                        if (fullText[index] === '>') tagOpen = false;
                        chunk += fullText[index];
                        index++;
                    }
                    element.innerHTML += chunk;
                    terminalBody.scrollTop = terminalBody.scrollHeight;
                    setTimeout(addNext, speed);
                } else {
                    isTypingOutput = false;
                    resolve();
                }
            }
            addNext();
        });
    }

    // --- Command Execution Loop ---
    async function executeCommand(cmd) {
        if (isTypingOutput) return;
        
        const trimmedCmd = cmd.trim().toLowerCase();

        // Hide achievements container by default
        achievementsContainer.style.display = 'none';
        terminalHistory.style.display = 'block';
        
        const historyItem = document.createElement('div');
        historyItem.className = 'history-item';
        historyItem.innerHTML = `
            <div class="prompt-line">
                <span class="prompt-user">${localizations[currentLanguage].prompt}</span>
                <span class="executed-command">${cmd}</span>
            </div>
        `;
        terminalHistory.appendChild(historyItem);

        if (trimmedCmd === 'clear') {
            terminalHistory.innerHTML = '';
            achievementsContainer.style.display = 'none';
            terminalHistory.style.display = 'block';
            return;
        }

        if (trimmedCmd === 'achievements') {
            terminalHistory.style.display = 'none';
            achievementsContainer.style.display = 'flex';
            currentCardIndex = 0;
            renderAchievements();
            return;
        }

        const outputContent = document.createElement('div');
        outputContent.className = 'output-content';
        historyItem.appendChild(outputContent);

        let response = localizations[currentLanguage][trimmedCmd];
        
        if (!response) {
            if (currentLanguage === 'en') {
                response = `<span class="text-pink">Command not found: '${cmd}'</span>\n<span class="text-muted">Type 'help' to see available commands.</span>`;
            } else if (currentLanguage === 'hi') {
                response = `<span class="text-pink">आदेश नहीं मिला: '${cmd}'</span>\n<span class="text-muted">उपलब्ध आदेशों को देखने के लिए 'help' टाइप करें।</span>`;
            } else if (currentLanguage === 'mr') {
                response = `<span class="text-pink">आदेश सापडలా నా: '${cmd}'</span>\n<span class="text-muted">उపलब्ध आदेश పాహణ్యాసాఠి 'help' టైప్ కరా.</span>`;
            } else if (currentLanguage === 'es') {
                response = `<span class="text-pink">Comando no encontrado: '${cmd}'</span>\n<span class="text-muted">Escribe 'help' para ver los comandos disponibles.</span>`;
            } else {
                response = `<span class="text-pink">コマンドが見つかりません: '${cmd}'</span>\n<span class="text-muted">'help' と入力して使用可能なコマンドを表示します。</span>`;
            }
        }

        await typeOutput(outputContent, response);
        terminalBody.scrollTop = terminalBody.scrollHeight;
    }

    // --- Apply Language Change and Translate UI ---
    function applyLanguage(lang) {
        if (isTypingOutput) return;
        currentLanguage = lang;
        
        // Update all buttons status
        document.querySelectorAll('.lang-btn').forEach(btn => {
            if (btn.dataset.lang === lang) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });
        
        // Translate UI
        const db = localizations[lang];
        cardRole.textContent = db.cardRole;
        cardStatus.textContent = db.cardStatus;
        badgeLabel.textContent = db.badgeLabel;
        menuLabel.textContent = db.menuLabel;
        terminalPromptElement.textContent = db.prompt;
        statusLeft.textContent = db.prompt;
        
        // Clear screen and trigger fresh welcome message in active language
        terminalHistory.innerHTML = '';
        const welcomeDiv = document.createElement('div');
        welcomeDiv.className = 'output-content';
        terminalHistory.appendChild(welcomeDiv);
        typeOutput(welcomeDiv, db.welcome);
    }

    // --- Setup Event Listeners on Language Widgets ---
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const lang = btn.dataset.lang;
            applyLanguage(lang);
        });
    });

    // --- Keyboard Command Handling ---
    hiddenInput.addEventListener('input', () => {
        typedCommand.textContent = hiddenInput.value;
    });

    hiddenInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !isTypingOutput) {
            const cmd = hiddenInput.value;
            if (cmd) {
                commandHistory.push(cmd);
                historyIndex = commandHistory.length;
                executeCommand(cmd);
                hiddenInput.value = '';
                typedCommand.textContent = '';
            }
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            if (historyIndex > 0) {
                historyIndex--;
                hiddenInput.value = commandHistory[historyIndex];
                typedCommand.textContent = hiddenInput.value;
            }
        } else if (e.key === 'ArrowDown') {
            e.preventDefault();
            if (historyIndex < commandHistory.length - 1) {
                historyIndex++;
                hiddenInput.value = commandHistory[historyIndex];
                typedCommand.textContent = hiddenInput.value;
            } else {
                historyIndex = commandHistory.length;
                hiddenInput.value = '';
                typedCommand.textContent = '';
            }
        }
    });

    terminalBody.addEventListener('click', () => {
        hiddenInput.focus();
    });

    menuButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const cmd = btn.dataset.cmd;
            if (cmd) {
                executeCommand(cmd);
            }
        });
    });

    // Initialize English Welcome message on startup
    applyLanguage('en');
});
