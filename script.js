// Portfolio Interactive Scripts

document.addEventListener("DOMContentLoaded", () => {
  const navLinks = document.querySelectorAll(".nav-link")
  const sections = document.querySelectorAll("section")

  // 1. Scrollspy: Highlight active nav link based on scroll position
  const observerOptions = {
    root: null,
    rootMargin: "0px",
    threshold: 0.5, // Trigger when 50% of the section is visible
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute("id")

        // Remove active class from all links
        navLinks.forEach((link) => {
          link.classList.remove("active")
          if (link.getAttribute("href") === `#${id}`) {
            link.classList.add("active")
          }
        })
      }
    })
  }, observerOptions)

  sections.forEach((section) => observer.observe(section))

  // 2. Smooth scrolling for navigation links
  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault()
      const targetId = link.getAttribute("href")
      const targetSection = document.querySelector(targetId)

      if (targetSection) {
        window.scrollTo({
          top: targetSection.offsetTop - 100, // Offset for sticky header
          behavior: "smooth",
        })
      }
    })
  })

  // 3. Optional: Add a "glow" effect that follows the mouse (Modern aesthetic)
  const body = document.querySelector("body")
  body.addEventListener("mousemove", (e) => {
    const { clientX, clientY } = e
    body.style.setProperty("--mouse-x", `${clientX}px`)
    body.style.setProperty("--mouse-y", `${clientY}px`)
  })
})
