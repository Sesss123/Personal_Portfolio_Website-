      // MOBILE MENU
      const menuBtn = document.getElementById("menuBtn");
      const navLinks = document.getElementById("navLinks");
      const linkItems = document.querySelectorAll(".nav-link");

      menuBtn.addEventListener("click", () => {
        navLinks.classList.toggle("open");
        menuBtn.textContent = navLinks.classList.contains("open") ? "✕" : "☰";
      });

      linkItems.forEach((link) => {
        link.addEventListener("click", () => {
          navLinks.classList.remove("open");
          menuBtn.textContent = "☰";
        });
      });

      // HERO TYPING EFFECT
      const typingEl = document.getElementById("typing");
      const words = [
        "Cyber Security Undergraduate",
        "Flutter Developer",
        "Android Developer",
        "Web / App Developer",
      ];

      let wordIndex = 0;
      let charIndex = 0;
      let deleting = false;

      function typeLoop() {
        const currentWord = words[wordIndex];

        if (!deleting) {
          typingEl.textContent = currentWord.slice(0, charIndex + 1);
          charIndex++;

          if (charIndex === currentWord.length) {
            deleting = true;
            setTimeout(typeLoop, 1100);
            return;
          }
        } else {
          typingEl.textContent = currentWord.slice(0, charIndex - 1);
          charIndex--;

          if (charIndex === 0) {
            deleting = false;
            wordIndex = (wordIndex + 1) % words.length;
          }
        }

        setTimeout(typeLoop, deleting ? 45 : 80);
      }

      typeLoop();

      // REVEAL ON SCROLL
      const revealItems = document.querySelectorAll(".reveal");
      const revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("show");
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.14 }
      );

      revealItems.forEach((item) => revealObserver.observe(item));

      // ACTIVE NAV LINK
      const sections = document.querySelectorAll("main section[id]");

      function setActiveLink() {
        const scrollPoint = window.scrollY + 140;

        sections.forEach((section) => {
          const top = section.offsetTop;
          const height = section.offsetHeight;
          const id = section.getAttribute("id");
          const activeLink = document.querySelector(`.nav-link[href="#${id}"]`);

          if (scrollPoint >= top && scrollPoint < top + height) {
            activeLink?.classList.add("active");
          } else {
            activeLink?.classList.remove("active");
          }
        });
      }

      window.addEventListener("scroll", setActiveLink);
      setActiveLink();

      // FOOTER YEAR
      document.getElementById("year").textContent = new Date().getFullYear();
    
