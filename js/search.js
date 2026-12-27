/* Client-side Documentation Search across all 16 pages */
(function () {
  const INDEX = [
    { title: "Home / Overview", url: "index.html", desc: "VM Pass v1.1 landing page, tagline, and overview." },
    { title: "About VM Pass", url: "about.html", desc: "Product philosophy, objectives, and vision." },
    { title: "Features", url: "features.html", desc: "Account management, organization, import, backup, desktop UX." },
    { title: "Download Center", url: "download.html", desc: "Official VM-Pass-Setupv1.1.exe and PDF documentation links." },
    { title: "Installation Guide", url: "installation.html", desc: "Step-by-step Windows 7–11 setup instructions." },
    { title: "User Documentation", url: "documentation.html", desc: "Full reader with table of contents and progress bar." },
    { title: "Account Management", url: "accounts.html", desc: "Categories, organization, editing records." },
    { title: "Import Center", url: "import.html", desc: "Import workflow, validation, and error handling." },
    { title: "Backup & Restore", url: "backup.html", desc: "Data protection, backup safety, and restore guidance." },
    { title: "Security & Privacy", url: "security.html", desc: "Local storage notes, privacy principles, and limitations." },
    { title: "Changelog & Releases", url: "changelog.html", desc: "Release v1.1 timeline and version history." },
    { title: "FAQ", url: "faq.html", desc: "Frequently asked questions across installation and usage." },
    { title: "Troubleshooting", url: "troubleshooting.html", desc: "Common errors, startup checks, and safe reporting." },
    { title: "Support Center", url: "support.html", desc: "GitHub Issues, bug reports, and feature requests." },
    { title: "Contribution Guide", url: "contribute.html", desc: "Pull requests, developer guidelines, and security rules." },
    { title: "About INTECH TECHNOLOGY", url: "company.html", desc: "Corporate brand identity and official repository." }
  ];

  const input = document.getElementById("doc-search-input");
  const results = document.getElementById("doc-search-results");
  if (!input || !results) return;

  function render(query) {
    const q = query.trim().toLowerCase();
    if (!q) { results.classList.remove("is-open"); results.innerHTML = ""; return; }
    const hits = INDEX.filter((item) =>
      item.title.toLowerCase().includes(q) || item.desc.toLowerCase().includes(q)
    );
    results.innerHTML = hits.length
      ? hits.map((h) => `<a class="search-item" href="${h.url}"><strong>${h.title}</strong><span>${h.desc}</span></a>`).join("")
      : `<div class="search-item"><strong>No matching pages</strong><span>Try keywords like download, backup, security, or faq.</span></div>`;
    results.classList.add("is-open");
  }

  input.addEventListener("input", (e) => render(e.target.value));
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".search-wrap")) results.classList.remove("is-open");
  });
  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      input.focus();
    }
  });
})();
