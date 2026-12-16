"use strict";

const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");

if (menuToggle && primaryNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    primaryNav.classList.toggle("is-open", !isOpen);
  });

  primaryNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
      primaryNav.classList.remove("is-open");
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
      primaryNav.classList.remove("is-open");
      menuToggle.focus();
    }
  });
}

const themeToggle = document.querySelector(".theme-toggle");

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = nextTheme;
    const nextLabel = nextTheme === "dark" ? "Switch to light theme" : "Switch to dark theme";
    themeToggle.setAttribute("aria-label", nextLabel);
    themeToggle.setAttribute("title", nextLabel);
    themeToggle.querySelector(".theme-label").textContent = nextTheme === "dark" ? "Light mode" : "Dark mode";
  });
}

const skillSearch = document.querySelector("#skill-search");
const filterButtons = [...document.querySelectorAll(".filter-chip")];
const skillGroups = [...document.querySelectorAll(".skill-group")];
const skillEmpty = document.querySelector("#skill-empty");
const skillCount = document.querySelector("#skill-count");

if (skillSearch && filterButtons.length && skillGroups.length && skillEmpty && skillCount) {
  let activeCategory = "all";

  const updateSkills = () => {
    const query = skillSearch.value.trim().toLocaleLowerCase();
    let visibleSkills = 0;
    let visibleGroups = 0;

    skillGroups.forEach((group) => {
      const categoryMatches = activeCategory === "all" || group.dataset.category === activeCategory;
      let groupSkills = 0;

      group.querySelectorAll("[data-skill]").forEach((skill) => {
        const matches = categoryMatches && skill.dataset.skill.toLocaleLowerCase().includes(query);
        skill.hidden = !matches;
        if (matches) groupSkills += 1;
      });

      group.hidden = groupSkills === 0;
      if (groupSkills > 0) visibleGroups += 1;
      visibleSkills += groupSkills;
    });

    skillEmpty.hidden = visibleSkills > 0;
    skillCount.hidden = visibleSkills === 0;
    skillCount.firstChild.textContent = `${visibleSkills} ${visibleSkills === 1 ? "technology" : "technologies"} `;
    skillCount.lastChild.textContent = ` ${visibleGroups} ${visibleGroups === 1 ? "discipline" : "disciplines"}`;
  };

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      activeCategory = button.dataset.filter;
      filterButtons.forEach((filterButton) => {
        const selected = filterButton === button;
        filterButton.classList.toggle("is-active", selected);
        filterButton.setAttribute("aria-pressed", String(selected));
      });
      updateSkills();
    });
  });

  skillSearch.addEventListener("input", updateSkills);
}

const year = document.querySelector("#current-year");
if (year) year.textContent = String(new Date().getFullYear());

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!reducedMotion && "IntersectionObserver" in window) {
  document.documentElement.classList.add("js-motion");
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));
}
