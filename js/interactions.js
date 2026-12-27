/* Copy code buttons, FAQ accordion, filters, back-to-top */
(function () {
  // Copy code buttons
  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-copy]");
    if (!btn) return;
    const pre = btn.closest(".code-wrap")?.querySelector("pre code");
    if (!pre) return;
    const text = pre.innerText;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => {
        const orig = btn.textContent;
        btn.textContent = "Copied!";
        setTimeout(() => { btn.textContent = orig; }, 1600);
      });
    }
  });

  // FAQ accordion
  document.addEventListener("click", (e) => {
    const q = e.target.closest(".faq-q");
    if (!q) return;
    const item = q.closest(".faq-item");
    if (!item) return;
    const open = item.classList.toggle("is-open");
    q.setAttribute("aria-expanded", open ? "true" : "false");
  });

  // Category filter buttons
  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-filter]");
    if (!btn) return;
    const group = btn.closest("[data-filter-group]") || document;
    const target = btn.getAttribute("data-filter");
    group.querySelectorAll("[data-filter]").forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");
    group.querySelectorAll("[data-category]").forEach((el) => {
      const cat = el.getAttribute("data-category");
      el.hidden = target !== "all" && cat !== target;
    });
  });

  // Back to top button
  const topBtn = document.getElementById("back-to-top");
  if (topBtn) {
    window.addEventListener("scroll", () => {
      topBtn.classList.toggle("is-visible", window.scrollY > 360);
    }, { passive: true });
    topBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }

  // Documentation active TOC link highlight
  const tocLinks = document.querySelectorAll(".doc-toc a");
  if (tocLinks.length && "IntersectionObserver" in window) {
    const sections = Array.from(document.querySelectorAll(".doc-article section[id]"));
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          tocLinks.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === `#${entry.target.id}`));
        }
      });
    }, { rootMargin: "-20% 0px -65% 0px" });
    sections.forEach((s) => io.observe(s));
  }
})();
