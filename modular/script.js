document.addEventListener("DOMContentLoaded", () => {
  const links = document.querySelectorAll(".sidebar a");
  const content = document.getElementById("content");

  function loadPage(page) {
    content.innerHTML = "<p class='loading'>Loading...</p>";

    fetch(`./modules/${page}.php`)
      .then(response => {
        if (!response.ok) throw new Error("Page not found");
        return response.text();
      })
      .then(html => {
        content.innerHTML = html;
        setActiveLink(page);
        history.pushState({ page }, "", `?page=${page}`);
      })
      .catch(() => {
        content.innerHTML = "<p>Failed to load content.</p>";
      });
  }

  function setActiveLink(currentPage) {
    links.forEach(link => {
      link.classList.toggle("active", link.dataset.page === currentPage);
    });
  }

  links.forEach(link => {
    link.addEventListener("click", e => {
      e.preventDefault();
      loadPage(link.dataset.page);
    });
  });

  window.addEventListener("popstate", e => {
    const page = e.state?.page;
    if (page) loadPage(page);
  });

  const params = new URLSearchParams(window.location.search);
  const current = params.get("page");
  if (current) loadPage(current);
});
