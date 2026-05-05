/* ==================================================
   FINAL CLEAN SCRIPT.JS
   ito yung clean version para gumana ulit lahat ng buttons
================================================== */

document.addEventListener("DOMContentLoaded", () => {
  /* ==============================
     PROJECT MODAL DATA
     dito mo papalitan video/poster paths if iba filenames mo
  ============================== */

  const projectModalData = {
    "project-1": {
      title: "RISK RANGER",
      category: "School Project",
      year: "2026",
      use: "Created as a school project focused on safety awareness, workplace hazard identification, and risk prevention.",
      video: "assets/project-1-video.mp4",
      poster: "assets/project-1-thumb.jpg"
    },
    "project-2": {
      title: "CAMPUS TASK TRACKER",
      category: "Web Application Concept",
      year: "2026",
      use: "Designed as a student concept to help learners organize academic tasks, deadlines, reminders, and school requirements.",
      video: "assets/project-2-video.mp4",
      poster: "assets/project-2-thumb.jpg"
    },
    "project-3": {
      title: "STUDENT PORTFOLIO",
      category: "Web Design",
      year: "2026",
      use: "Built to showcase my background, skills, projects, education, experience, and contact information in one responsive website.",
      video: "assets/project-3-video.mp4",
      poster: "assets/project-3-thumb.jpg"
    },
    "project-4": {
      title: "TECH SAFETY GUIDE",
      category: "Mobile App Concept",
      year: "2026",
      use: "Designed as a mobile concept that provides safety reminders, basic troubleshooting tips, and emergency response information.",
      video: "assets/project-4-video.mp4",
      poster: "assets/project-4-thumb.jpg"
    }
  };

  /* ==============================
     PROJECT POP-UP
  ============================== */

  const projectDialog = document.querySelector("#projectModal");
  const modalTitle = document.querySelector("#modalProjectTitle");
  const modalVideo = document.querySelector("#modalProjectVideo");
  const modalVideoSource = modalVideo ? modalVideo.querySelector("source") : null;
  const modalImage = document.querySelector("#modalProjectImage");
  const modalCategory = document.querySelector("#modalProjectCategory");
  const modalYear = document.querySelector("#modalProjectYear");
  const modalUse = document.querySelector("#modalProjectUse");
  const closeProjectModalButton = document.querySelector("#closeProjectModal");

  document.querySelectorAll(".view-project-button").forEach((button) => {
    button.addEventListener("click", () => {
      const projectId = button.dataset.projectId;
      const project = projectModalData[projectId];

      if (!project || !projectDialog) return;

      if (modalTitle) modalTitle.textContent = project.title;
      if (modalCategory) modalCategory.textContent = project.category;
      if (modalYear) modalYear.textContent = project.year;
      if (modalUse) modalUse.textContent = project.use;

      /* if video modal ang gamit mo */
      if (modalVideo && modalVideoSource) {
        modalVideoSource.src = project.video;
        modalVideo.poster = project.poster;

        modalVideo.classList.remove(
          "project-1-modal-video",
          "project-2-modal-video",
          "project-3-modal-video",
          "project-4-modal-video"
        );

        modalVideo.classList.add(`${projectId}-modal-video`);
        modalVideo.load();
      }

      /* backup if image modal pa rin yung nasa HTML */
      if (modalImage) {
        modalImage.src = project.poster;
        modalImage.alt = `${project.title} preview`;
      }

      projectDialog.showModal();
    });
  });

  function closeProjectModal() {
    if (modalVideo) {
      modalVideo.pause();
      modalVideo.currentTime = 0;
    }

    if (projectDialog) {
      projectDialog.close();
    }
  }

  if (closeProjectModalButton) {
    closeProjectModalButton.addEventListener("click", closeProjectModal);
  }

  if (projectDialog) {
    projectDialog.addEventListener("click", (event) => {
      const modalCard = projectDialog.querySelector(".project-modal-card");

      if (modalCard && !modalCard.contains(event.target)) {
        closeProjectModal();
      }
    });
  }

  /* ==============================
     MODAL TAB ACTIVE EFFECT
  ============================== */

  document.querySelectorAll(".modal-tab").forEach((tabButton) => {
    tabButton.addEventListener("click", () => {
      document.querySelectorAll(".modal-tab").forEach((button) => {
        button.classList.remove("active-modal-tab");
      });

      tabButton.classList.add("active-modal-tab");
    });
  });

  /* ==============================
     PROJECT FILTER BUTTONS
  ============================== */

  document.querySelectorAll(".filter-button").forEach((filterButton) => {
    filterButton.addEventListener("click", () => {
      const selectedFilter = filterButton.dataset.filter;

      document.querySelectorAll(".filter-button").forEach((button) => {
        button.classList.remove("active-filter");
      });

      filterButton.classList.add("active-filter");

      document.querySelectorAll(".project-card").forEach((projectCard) => {
        const projectCategory = projectCard.dataset.projectCategory;
        const shouldShow =
          selectedFilter === "all" || projectCategory === selectedFilter;

        projectCard.classList.toggle("is-filtered-out", !shouldShow);
      });
    });
  });

  /* ==============================
     GENERIC LOAD MORE BUTTON EFFECT
     hindi nito gagalawin certificate and expertise buttons
  ============================== */

  document.querySelectorAll("[data-load-button]").forEach((button) => {
    if (
      button.classList.contains("certification-load-button") ||
      button.classList.contains("small-load-button")
    ) {
      return;
    }

    const originalText = button.textContent;

    button.addEventListener("click", () => {
      button.disabled = true;
      button.textContent = "LOADING...";

      window.setTimeout(() => {
        button.textContent = "ALL ITEMS SHOWN";
      }, 450);

      window.setTimeout(() => {
        button.textContent = originalText;
        button.disabled = false;
      }, 1500);
    });
  });

  /* ==============================
     SMOOTH SCROLL NAVIGATION
  ============================== */

  document.querySelectorAll('a[href^="#"]').forEach((anchorLink) => {
    anchorLink.addEventListener("click", (event) => {
      const targetId = anchorLink.getAttribute("href");
      const targetElement = document.querySelector(targetId);

      if (!targetElement) return;

      event.preventDefault();

      targetElement.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    });
  });

  /* ==============================
     SKILLS SLIDESHOW
  ============================== */

  const skillSlideImage = document.querySelector("#skillSlideImage");
  const previousSkillSlideButton = document.querySelector("#previousSkillSlide");
  const nextSkillSlideButton = document.querySelector("#nextSkillSlide");
  const skillSlideDots = document.querySelectorAll(".skill-slide-dot");
  const skillSlideshowWrapper = document.querySelector(".skill-slideshow");

  const skillSlideImages = [
    "assets/skill-slide-1.jpg",
    "assets/skill-slide-2.jpg",
    "assets/skill-slide-3.jpg",
    "assets/skill-slide-4.jpg"
  ];

  let currentSkillSlideIndex = 0;
  let skillSlideshowTimer;

  function showSkillSlide(slideIndex) {
    if (!skillSlideImage) return;

    if (slideIndex < 0) {
      currentSkillSlideIndex = skillSlideImages.length - 1;
    } else if (slideIndex >= skillSlideImages.length) {
      currentSkillSlideIndex = 0;
    } else {
      currentSkillSlideIndex = slideIndex;
    }

    skillSlideImage.classList.add("is-changing");

    setTimeout(() => {
      skillSlideImage.src = skillSlideImages[currentSkillSlideIndex];

      skillSlideDots.forEach((dot) => {
        dot.classList.remove("active-skill-dot");
      });

      if (skillSlideDots[currentSkillSlideIndex]) {
        skillSlideDots[currentSkillSlideIndex].classList.add("active-skill-dot");
      }

      skillSlideImage.classList.remove("is-changing");
    }, 180);
  }

  function goToNextSkillSlide() {
    showSkillSlide(currentSkillSlideIndex + 1);
  }

  function goToPreviousSkillSlide() {
    showSkillSlide(currentSkillSlideIndex - 1);
  }

  function startSkillSlideshow() {
    stopSkillSlideshow();
    skillSlideshowTimer = setInterval(goToNextSkillSlide, 2500);
  }

  function stopSkillSlideshow() {
    clearInterval(skillSlideshowTimer);
  }

  if (nextSkillSlideButton) {
    nextSkillSlideButton.addEventListener("click", () => {
      goToNextSkillSlide();
      startSkillSlideshow();
    });
  }

  if (previousSkillSlideButton) {
    previousSkillSlideButton.addEventListener("click", () => {
      goToPreviousSkillSlide();
      startSkillSlideshow();
    });
  }

  skillSlideDots.forEach((dot) => {
    dot.addEventListener("click", () => {
      const selectedSlide = Number(dot.dataset.skillSlide);
      showSkillSlide(selectedSlide);
      startSkillSlideshow();
    });
  });

  if (skillSlideshowWrapper) {
    skillSlideshowWrapper.addEventListener("mouseenter", stopSkillSlideshow);
    skillSlideshowWrapper.addEventListener("mouseleave", startSkillSlideshow);
  }

  showSkillSlide(0);
  startSkillSlideshow();

  /* ==============================
     CERTIFICATE POP-UP
  ============================== */

  const certificateModal = document.querySelector("#certificateModal");
  const certificateModalImage = document.querySelector("#certificateModalImage");
  const certificateModalTitle = document.querySelector("#certificateModalTitle");
  const closeCertificateModalButton = document.querySelector("#closeCertificateModal");

  document.querySelectorAll(".certification-item").forEach((certificateButton) => {
    certificateButton.addEventListener("click", () => {
      const certificateImage = certificateButton.getAttribute("data-certificate-image");
      const certificateTitle = certificateButton.getAttribute("data-certificate-title");

      if (!certificateModal || !certificateModalImage || !certificateModalTitle) return;

      certificateModalImage.src = certificateImage;
      certificateModalImage.alt = certificateTitle + " certificate preview";
      certificateModalTitle.textContent = certificateTitle;

      certificateModal.showModal();
    });
  });

  if (closeCertificateModalButton) {
    closeCertificateModalButton.addEventListener("click", () => {
      certificateModal.close();
    });
  }

  if (certificateModal) {
    certificateModal.addEventListener("click", (event) => {
      const certificateCard = certificateModal.querySelector(".certificate-modal-card");

      if (certificateCard && !certificateCard.contains(event.target)) {
        certificateModal.close();
      }
    });
  }

  /* ==============================
     EXPERTISE BUTTON TEXT FIX
  ============================== */

  const expertiseButton = document.querySelector(".expertise-card .small-load-button");

  if (expertiseButton) {
    expertiseButton.removeAttribute("id");
    expertiseButton.removeAttribute("data-load-button");
    expertiseButton.textContent = "LOAD MORE";

    expertiseButton.onclick = function () {
      this.textContent = "ALL ITEMS SHOWN";
      this.disabled = true;
    };
  }
});