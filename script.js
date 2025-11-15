
        // DOM Content Loaded
        document.addEventListener('DOMContentLoaded', function() {
            // Initialize all functionality
            initNavbar();
            initCodeBackground();
            initSkillBars();
            initScrollEffects();
            initContactForm();
            initTypewriter();
        });

        // Navigation functionality
        function initNavbar() {
            const header = document.getElementById('header');
            const hamburger = document.querySelector('.hamburger');
            const navLinks = document.querySelector('.nav-links');
            
            // Toggle mobile menu
            hamburger.addEventListener('click', function() {
                hamburger.classList.toggle('active');
                navLinks.classList.toggle('active');
            });
            
            // Close mobile menu when clicking on a link
            document.querySelectorAll('.nav-links a').forEach(link => {
                link.addEventListener('click', function() {
                    hamburger.classList.remove('active');
                    navLinks.classList.remove('active');
                });
            });
            
            // Navbar scroll effect
            window.addEventListener('scroll', function() {
                if (window.scrollY > 50) {
                    header.classList.add('scrolled');
                } else {
                    header.classList.remove('scrolled');
                }
            });
        }

        // Create code background
        function initCodeBackground() {
            const codeBackground = document.querySelector('.code-background');
            const codeLines = [
                "function createPortfolio() {",
                "  const developer = new Developer('Alex Chen');",
                "  developer.skills = ['JavaScript', 'React', 'Node.js'];",
                "  developer.buildProjects();",
                "  return developer.showPortfolio();",
                "}",
                "class Developer {",
                "  constructor(name) {",
                "    this.name = name;",
                "    this.projects = [];",
                "  }",
                "  buildProjects() {",
                "    this.projects.push('E-Commerce Platform');",
                "    this.projects.push('Task Management App');",
                "    this.projects.push('Data Visualization Dashboard');",
                "  }",
                "  showPortfolio() {",
                "    return this.projects.map(project => {",
                "      return `Project: ${project}`;",
                "    });",
                "  }",
                "}",
                "const myPortfolio = createPortfolio();",
                "console.log(myPortfolio);"
            ];

            codeLines.forEach(line => {
                const codeLine = document.createElement('div');
                codeLine.className = 'code-line';
                codeLine.textContent = line;
                codeBackground.appendChild(codeLine);
            });
        }

        // Animate skill bars when they come into view
        function initSkillBars() {
            const skillBars = document.querySelectorAll('.skill-progress');
            
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const width = entry.target.getAttribute('data-width');
                        entry.target.style.width = width + '%';
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.5 });
            
            skillBars.forEach(bar => {
                observer.observe(bar);
            });
        }

        // Scroll effects for sections
        function initScrollEffects() {
            const sections = document.querySelectorAll('section');
            
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.style.opacity = 1;
                        entry.target.style.transform = 'translateY(0)';
                    }
                });
            }, { threshold: 0.1 });
            
            sections.forEach(section => {
                section.style.opacity = 0;
                section.style.transform = 'translateY(20px)';
                section.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                observer.observe(section);
            });
        }

        // Contact form functionality
        function initContactForm() {
            const contactForm = document.querySelector('.contact-form');
            
            if (contactForm) {
                contactForm.addEventListener('submit', function(e) {
                    e.preventDefault();
                    
                    // Get form data
                    const name = document.getElementById('name').value;
                    const email = document.getElementById('email').value;
                    const subject = document.getElementById('subject').value;
                    const message = document.getElementById('message').value;
                    
                    // Simple validation
                    if (!name || !email || !subject || !message) {
                        alert('Please fill in all fields');
                        return;
                    }
                    
                    // In a real application, you would send this data to a server
                    // For this example, we'll just show a success message
                    alert('Thank you for your message! I will get back to you soon.');
                    contactForm.reset();
                });
            }
        }

        // Typewriter effect for terminal
        function initTypewriter() {
            const terminalContent = document.querySelector('.terminal-content');
            const cursor = document.querySelector('.terminal-cursor');
            
            // Simulate typing effect
            setTimeout(() => {
                cursor.style.animation = 'none';
                cursor.style.backgroundColor = 'transparent';
                
                const newLine = document.createElement('div');
                newLine.className = 'terminal-line';
                newLine.innerHTML = '<span class="terminal-prompt">HardikGupta@portfolio ~ $</span> npm start';
                terminalContent.appendChild(newLine);
                
                setTimeout(() => {
                    const outputLine = document.createElement('div');
                    outputLine.className = 'terminal-line';
                    outputLine.textContent = '> portfolio@1.0.0 start';
                    terminalContent.appendChild(outputLine);
                    
                    const successLine = document.createElement('div');
                    successLine.className = 'terminal-line';
                    successLine.textContent = '> Server running on port 3000';
                    terminalContent.appendChild(successLine);
                    
                    setTimeout(() => {
                        const finalLine = document.createElement('div');
                        finalLine.className = 'terminal-line';
                        finalLine.innerHTML = '<span class="terminal-prompt">HardikGupta@portfolio ~ $</span> <span class="terminal-cursor"></span>';
                        terminalContent.appendChild(finalLine);
                    }, 500);
                }, 800);
            }, 3000);
        }

        // Smooth scrolling for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                
                const targetId = this.getAttribute('href');
                if (targetId === '#') return;
                
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 70,
                        behavior: 'smooth'
                    });
                }
            });
        });
    