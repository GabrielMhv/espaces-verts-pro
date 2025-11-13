/* =====================================================
   ESPACES VERTS PRO - JAVASCRIPT PRINCIPAL
   Navigation, Lightbox, Smooth Scroll, Back to Top
   ===================================================== */

document.addEventListener("DOMContentLoaded", function () {
  /* =================== MOBILE NAVIGATION =================== */
  const navToggle = document.getElementById("nav-toggle");
  const navMenu = document.getElementById("nav-menu");
  const navLinks = document.querySelectorAll(".nav-link");

  // Toggle menu mobile
  if (navToggle) {
    navToggle.addEventListener("click", function () {
      navMenu.classList.toggle("active");
      navToggle.classList.toggle("active");
    });
  }

  // Fermer le menu au clic sur un lien
  navLinks.forEach((link) => {
    link.addEventListener("click", function () {
      navMenu.classList.remove("active");
      if (navToggle) {
        navToggle.classList.remove("active");
      }
    });
  });

  // Fermer le menu en cliquant en dehors
  document.addEventListener("click", function (event) {
    const isClickInsideNav = navMenu.contains(event.target);
    const isClickOnToggle = navToggle && navToggle.contains(event.target);

    if (
      !isClickInsideNav &&
      !isClickOnToggle &&
      navMenu.classList.contains("active")
    ) {
      navMenu.classList.remove("active");
      if (navToggle) {
        navToggle.classList.remove("active");
      }
    }
  });

  /* =================== HEADER SCROLL EFFECT =================== */
  const header = document.getElementById("header");
  let lastScroll = 0;

  window.addEventListener("scroll", function () {
    const currentScroll = window.pageYOffset;

    // Ajouter une ombre au header lors du scroll
    if (currentScroll > 50) {
      header.style.boxShadow = "0 4px 12px rgba(0, 0, 0, 0.1)";
    } else {
      header.style.boxShadow = "0 2px 4px rgba(0, 0, 0, 0.1)";
    }

    lastScroll = currentScroll;
  });

  /* =================== SMOOTH SCROLL =================== */
  // Déjà géré par CSS scroll-behavior: smooth
  // Mais on peut ajouter un comportement personnalisé si nécessaire
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const href = this.getAttribute("href");

      // Ignorer les liens vides ou juste "#"
      if (href === "#" || href === "") {
        return;
      }

      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const headerHeight = header ? header.offsetHeight : 70;
        const targetPosition =
          target.getBoundingClientRect().top +
          window.pageYOffset -
          headerHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: "smooth",
        });
      }
    });
  });

  /* =================== BACK TO TOP BUTTON =================== */
  const backToTopButton = document.getElementById("backToTop");

  if (backToTopButton) {
    // Afficher/masquer le bouton selon la position de scroll
    window.addEventListener("scroll", function () {
      if (window.pageYOffset > 300) {
        backToTopButton.classList.add("show");
      } else {
        backToTopButton.classList.remove("show");
      }
    });

    // Scroll vers le haut au clic
    backToTopButton.addEventListener("click", function () {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    });
  }

  /* =================== LIGHTBOX GALLERY =================== */
  const lightbox = document.getElementById("lightbox");
  const lightboxClose = document.getElementById("lightboxClose");
  const galleryItems = document.querySelectorAll(".gallery-item");

  // Ouvrir la lightbox au clic sur une image
  galleryItems.forEach((item) => {
    item.addEventListener("click", function () {
      const projectTitle = this.querySelector(".gallery-info h3").textContent;
      const projectLocation = this.querySelector(".gallery-info p").textContent;
      const imagePlaceholder = this.querySelector(
        ".gallery-placeholder"
      ).cloneNode(true);

      if (lightbox) {
        const lightboxImage = lightbox.querySelector(".lightbox-image");
        const lightboxCaption = lightbox.querySelector(".lightbox-caption");

        // Remplacer le contenu de la lightbox
        lightboxImage.innerHTML = "";
        lightboxImage.appendChild(imagePlaceholder);
        lightboxCaption.innerHTML = `<h3>${projectTitle}</h3><p>${projectLocation}</p>`;

        // Afficher la lightbox
        lightbox.classList.add("active");
        document.body.style.overflow = "hidden"; // Empêcher le scroll
      }
    });
  });

  // Fermer la lightbox
  function closeLightbox() {
    if (lightbox) {
      lightbox.classList.remove("active");
      document.body.style.overflow = ""; // Réactiver le scroll
    }
  }

  if (lightboxClose) {
    lightboxClose.addEventListener("click", closeLightbox);
  }

  // Fermer au clic sur le fond
  if (lightbox) {
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) {
        closeLightbox();
      }
    });
  }

  // Fermer avec la touche Échap
  document.addEventListener("keydown", function (e) {
    if (
      e.key === "Escape" &&
      lightbox &&
      lightbox.classList.contains("active")
    ) {
      closeLightbox();
    }
  });

  /* =================== CONTACT FORM HANDLING =================== */
  const contactForm = document.getElementById("contactForm");
  const formMessage = document.getElementById("formMessage");

  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();

      // Récupérer les données du formulaire
      const formData = {
        name: document.getElementById("name").value,
        phone: document.getElementById("phone").value,
        email: document.getElementById("email").value,
        service: document.getElementById("service").value,
        message: document.getElementById("message").value,
        urgence: document.getElementById("urgence").checked,
      };

      // Validation basique
      if (
        !formData.name ||
        !formData.phone ||
        !formData.service ||
        !formData.message
      ) {
        showFormMessage(
          "Veuillez remplir tous les champs obligatoires.",
          "error"
        );
        return;
      }

      // Validation du téléphone (format béninois)
      const phoneRegex = /^(\+229)?[0-9]{8,10}$/;
      if (!phoneRegex.test(formData.phone.replace(/\s/g, ""))) {
        showFormMessage(
          "Veuillez entrer un numéro de téléphone valide.",
          "error"
        );
        return;
      }

      // Validation de l'email si fourni
      if (formData.email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
          showFormMessage("Veuillez entrer une adresse email valide.", "error");
          return;
        }
      }

      // Simuler l'envoi du formulaire
      // Dans une vraie application, vous enverriez les données à un serveur
      simulateFormSubmission(formData);
    });
  }

  function showFormMessage(message, type) {
    if (formMessage) {
      formMessage.textContent = message;
      formMessage.className = `form-message ${type}`;
      formMessage.style.display = "block";

      // Faire défiler jusqu'au message
      formMessage.scrollIntoView({ behavior: "smooth", block: "nearest" });

      // Masquer le message après 5 secondes
      setTimeout(() => {
        formMessage.style.display = "none";
      }, 5000);
    }
  }

  function simulateFormSubmission(formData) {
    // Désactiver le bouton de soumission
    const submitButton = contactForm.querySelector('button[type="submit"]');
    const originalButtonText = submitButton.textContent;
    submitButton.disabled = true;
    submitButton.textContent = "Envoi en cours...";

    // Simuler un délai d'envoi
    setTimeout(() => {
      // Réactiver le bouton
      submitButton.disabled = false;
      submitButton.textContent = originalButtonText;

      // Afficher le message de succès
      showFormMessage(
        "✓ Votre message a été envoyé avec succès ! Nous vous répondrons dans les plus brefs délais.",
        "success"
      );

      // Réinitialiser le formulaire
      contactForm.reset();

      // Option : Rediriger vers WhatsApp avec le message pré-rempli
      const urgenceText = formData.urgence ? "[URGENT] " : "";
      const whatsappMessage = `${urgenceText}Bonjour,\n\nNom: ${
        formData.name
      }\nTéléphone: ${formData.phone}\n${
        formData.email ? "Email: " + formData.email + "\n" : ""
      }Service: ${formData.service}\n\nMessage: ${formData.message}`;
      const whatsappURL = `https://wa.me/22997000000?text=${encodeURIComponent(
        whatsappMessage
      )}`;

      // Optionnel : Afficher un lien vers WhatsApp
      console.log("Message WhatsApp :", whatsappURL);

      // Vous pouvez décommenter cette ligne pour rediriger automatiquement vers WhatsApp
      // window.open(whatsappURL, '_blank');
    }, 1500);
  }

  /* =================== ANIMATIONS AU SCROLL =================== */
  // Observer pour animer les éléments lors du scroll
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
      }
    });
  }, observerOptions);

  // Éléments à animer
  const animatedElements = document.querySelectorAll(
    ".service-card, .gallery-item, .testimonial-card, .value-item, .faq-item"
  );

  animatedElements.forEach((el) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(30px)";
    el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    observer.observe(el);
  });

  /* =================== ACTIVE NAVIGATION LINK =================== */
  // Mettre en surbrillance le lien de navigation correspondant à la page actuelle
  const currentPage = window.location.pathname.split("/").pop() || "index.html";

  navLinks.forEach((link) => {
    const linkPage = link.getAttribute("href");

    if (
      linkPage === currentPage ||
      (currentPage === "" && linkPage === "index.html") ||
      (currentPage === "/" && linkPage === "index.html")
    ) {
      link.classList.add("active");
    }
  });

  /* =================== PERFORMANCE: LAZY LOADING IMAGES =================== */
  // Si vous ajoutez de vraies images plus tard, décommentez ce code
  /*
    const lazyImages = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });
    
    lazyImages.forEach(img => imageObserver.observe(img));
    */

  /* =================== HELPER FUNCTIONS =================== */

  // Fonction pour détecter si on est sur mobile
  function isMobile() {
    return window.innerWidth <= 768;
  }

  // Fonction pour détecter si on est en mode paysage sur mobile
  function isMobileLandscape() {
    return isMobile() && window.innerWidth > window.innerHeight;
  }

  // Ajuster certains comportements selon le device
  window.addEventListener("resize", function () {
    // Fermer le menu mobile si on passe en desktop
    if (!isMobile() && navMenu.classList.contains("active")) {
      navMenu.classList.remove("active");
      if (navToggle) {
        navToggle.classList.remove("active");
      }
    }
  });

  /* =================== CONSOLE INFO =================== */
  console.log(
    "%c🌿 Espaces Verts Pro - Site Vitrine",
    "color: #1B5E20; font-size: 16px; font-weight: bold;"
  );
  console.log(
    "%cDéveloppé avec ❤️ pour l'excellence béninoise",
    "color: #555; font-size: 12px;"
  );
  console.log(
    "%cOptimisé pour mobile et connexions lentes",
    "color: #555; font-size: 12px;"
  );
});

/* =================== SERVICE WORKER (OPTIONNEL) =================== */
// Pour une meilleure performance hors ligne, vous pouvez ajouter un Service Worker
// Décommentez ce code si vous voulez activer le cache hors ligne

/*
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        navigator.serviceWorker.register('/sw.js')
            .then(function(registration) {
                console.log('Service Worker enregistré avec succès:', registration.scope);
            })
            .catch(function(error) {
                console.log('Erreur d\'enregistrement du Service Worker:', error);
            });
    });
}
*/
