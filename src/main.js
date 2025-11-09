document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });

        // Active navigation on scroll
        window.addEventListener('scroll', () => {
            let current = '';
            const sections = document.querySelectorAll('section');
            
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.clientHeight;
                if (pageYOffset >= (sectionTop - 200)) {
                    current = section.getAttribute('id');
                }
            });

            document.querySelectorAll('.nav-links a').forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${current}`) {
                    link.classList.add('active');
                }
            });
        });

        // Animate skills circles on scroll
        const observerOptions = {
            threshold: 0.5
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, observerOptions);

        document.querySelectorAll('.skill-card').forEach(card => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(30px)';
            card.style.transition = 'all 0.6s ease';
            observer.observe(card);
        });





        // typing rejim kodlari

    function createTyper({elementSelector, words, typeSpeed = 120, deleteSpeed = 60, pauseOnComplete = 850, loop = true}) {
    const el = document.querySelector(elementSelector);
    if (!el) throw new Error("Element not found: " + elementSelector);

    let i = 0; 
    let j = 0; 
    let deleting = false;

    function randOffset(base) {
        return base + Math.floor(Math.random() * (base * 0.2)) - Math.floor(base * 0.1);
    }

   function tick() {
    const word = words[i];
    if (!deleting) {
      el.textContent = word.substring(0, j++);
      if (j > word.length) {
        deleting = true;
        setTimeout(tick, pauseOnComplete);
        return;
      }
    } else {
      el.textContent = word.substring(0, j--);
      if (j < 0) {
        deleting = false;
        j = 0;
        i = (i + 1) % words.length;
        if (!loop && i === 0) return;
      }
    }

    const delay = deleting ? randOffset(deleteSpeed) : randOffset(typeSpeed);
    setTimeout(tick, Math.max(20, delay));
  }

  tick();
}

createTyper({
  elementSelector: '.typing',
  words: ["Fullstack Developer", "Node.js Engineer", "React Specialist", "Backend Developer", "Problam Solver"],
  typeSpeed: 110,
  deleteSpeed: 50,
  pauseOnComplete: 900,
  loop: true,
});





// Mobile menu toggle
const mobileMenu = document.getElementById('mobile-menu');
const navLinks = document.getElementById('nav-links');

mobileMenu.addEventListener('click', () => {
    mobileMenu.classList.toggle('active');
    navLinks.classList.toggle('active');
});

// Close menu when clicking on a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
        navLinks.classList.remove('active');
    });
});