/* =========================================================
   SHARED HTML COMPONENT LOADER
   Loads components/header.html and components/footer.html.
   Run the site through a local server; fetch() may fail on file://.
   ========================================================= */
async function loadComponent(targetSelector, componentPath, rootPath) {
  const target = document.querySelector(targetSelector);
  if (!target) return;

  try {
    const response = await fetch(componentPath);
    if (!response.ok) throw new Error(`Could not load ${componentPath}`);
    const html = await response.text();
    target.innerHTML = html.replaceAll("{{ROOT}}", rootPath);
  } catch (error) {
    console.error(error);
    target.innerHTML = `
      <div class="container" style="padding:20px 0">
        <p>Component loading failed. Run the project through a local server. See README.md.</p>
      </div>`;
  }
}

async function initializeSharedComponents() {
  const rootPath = document.body.dataset.root || ".";
  await Promise.all([
    loadComponent("[data-header-component]", `${rootPath}/components/header.html`, rootPath),
    loadComponent("[data-footer-component]", `${rootPath}/components/footer.html`, rootPath),
  ]);
  document.dispatchEvent(new CustomEvent("components:loaded"));
}

initializeSharedComponents();
