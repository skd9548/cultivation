const yieldForm = document.getElementById("yield-form");
const yieldResult = document.getElementById("yield-result");
const navLinks = document.querySelectorAll(".nav-links a");
const sections = document.querySelectorAll("main section[id], header[id]");
const revealTargets = document.querySelectorAll(
  ".stat-item, .feature-card, .service-card, .timeline-item, .card, .testimonial-card, .contact-box, .process-band-card, .final-cta-card, details"
);
const metricNumbers = document.querySelectorAll("[data-count]");

function calculateYield(bags, bagWeightKg, efficiencyPercent) {
  const totalSubstrate = bags * bagWeightKg;
  return (totalSubstrate * efficiencyPercent) / 100;
}

if (yieldForm && yieldResult) {
  yieldForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const bags = Number(document.getElementById("bags").value);
    const weight = Number(document.getElementById("weight").value);
    const efficiency = Number(document.getElementById("efficiency").value);

    if (!bags || !weight || !efficiency) {
      yieldResult.textContent = "Please enter valid values in all fields.";
      return;
    }

    const estimatedYield = calculateYield(bags, weight, efficiency);
    yieldResult.textContent = `Estimated total yield: ${estimatedYield.toFixed(
      2
    )} kg per cycle.`;
  });
}

function setActiveLink(targetId) {
  navLinks.forEach((item) => {
    item.classList.toggle("active-link", item.getAttribute("href") === `#${targetId}`);
  });
}

function animateMetric(element) {
  if (element.dataset.animated === "true") {
    return;
  }

  const targetText = element.getAttribute("data-count") || "0";
  const numericTarget = Number.parseInt(targetText, 10);

  if (Number.isNaN(numericTarget)) {
    element.textContent = targetText;
    element.dataset.animated = "true";
    return;
  }

  const suffix = targetText.replace(String(numericTarget), "");
  let current = 0;
  const step = Math.max(1, Math.ceil(numericTarget / 30));

  const timer = window.setInterval(() => {
    current += step;
    if (current >= numericTarget) {
      current = numericTarget;
      window.clearInterval(timer);
      element.dataset.animated = "true";
    }
    element.textContent = `${current}${suffix}`;
  }, 35);
}

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    const targetId = link.getAttribute("href")?.replace("#", "");
    if (targetId) {
      setActiveLink(targetId);
    }
  });
});

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveLink(entry.target.id);
        }
      });
    },
    {
      threshold: 0.35,
    }
  );

  sections.forEach((section) => {
    if (section.id) {
      observer.observe(section);
    }
  });

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
    }
  );

  revealTargets.forEach((item) => {
    item.classList.add("reveal");
    revealObserver.observe(item);
  });

  const metricObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateMetric(entry.target);
          metricObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.4,
    }
  );

  metricNumbers.forEach((metric) => {
    metricObserver.observe(metric);
  });
} else {
  setActiveLink("home");
}

window.addEventListener("load", () => {
  if (!window.location.hash) {
    setActiveLink("home");
  } else {
    const targetId = window.location.hash.replace("#", "");
    setActiveLink(targetId);
  }

  revealTargets.forEach((item) => {
    item.classList.add("is-visible");
  });

  metricNumbers.forEach((metric) => {
    animateMetric(metric);
  });
});