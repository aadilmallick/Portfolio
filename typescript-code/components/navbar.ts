import WebComponent from "./WebComponent.js";

const NAV_LINKS = [
  { label: "Home", href: "index.html" },
  { label: "About", href: "about.html" },
  { label: "Work", href: "work.html" },
  { label: "Tools", href: "tools.html" },
  { label: "Products", href: "products.html" },
  { label: "Contact", href: "contact.html" },
];

const RESUME_URL =
  "https://aadilmallick.notion.site/Resume-Aadil-Mallick-d74ee18d708a4b0cb7c3a38bd11d2c62?pvs=4";

export default class Navbar extends WebComponent {
  static content = `
    <header id="site-header" class="site-header">
      <div class="container">
        <nav id="main-nav" aria-label="Main navigation">
          <a href="index.html" class="logo-link" aria-label="Aadil Mallick, home">
            <img
              src="images/logo-white.png"
              alt="Aadil Mallick"
              class="logo"
              width="70"
              height="70"
            />
          </a>
          <button
            id="nav-toggle"
            class="nav-toggle"
            type="button"
            aria-label="Open navigation menu"
            aria-expanded="false"
            aria-controls="link-list"
          >
            <span class="nav-toggle-bar"></span>
            <span class="nav-toggle-bar"></span>
            <span class="nav-toggle-bar"></span>
          </button>
          <ul id="link-list" class="link-list">
            ${NAV_LINKS.map(
              (link) => `<li><a href="${link.href}">${link.label}</a></li>`
            ).join("")}
            <li>
              <a href="${RESUME_URL}" target="_blank" rel="noopener noreferrer">Resume</a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  `;

  private header: HTMLElement | null = null;
  private toggle: HTMLButtonElement | null = null;

  constructor() {
    super({
      cssFileName: "navbar.css",
      HTMLContent: Navbar.content,
      templateId: "navbar-template",
    });
  }

  connectedCallback() {
    // The base class renders the template into the shadow root.
    super.connectedCallback();
    // this.$ points at the template content, so query the rendered shadow root.
    this.header = this.shadow.querySelector<HTMLElement>("#site-header");
    this.toggle = this.shadow.querySelector<HTMLButtonElement>("#nav-toggle");

    this.highlightCurrentPage();

    this.toggle?.addEventListener("click", () => {
      const isOpen = this.header?.classList.toggle("nav-open") ?? false;
      this.toggle?.setAttribute("aria-expanded", String(isOpen));
      this.toggle?.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
      );
    });

    document.addEventListener("keydown", this.handleKeydown);
    document.addEventListener("click", this.handleOutsideClick, true);
  }

  disconnectedCallback() {
    document.removeEventListener("keydown", this.handleKeydown);
    document.removeEventListener("click", this.handleOutsideClick, true);
  }

  private getCurrentPage() {
    const filename = window.location.pathname.split("/").pop();
    return filename && filename.length > 0 ? filename : "index.html";
  }

  private highlightCurrentPage() {
    const currentPage = this.getCurrentPage();
    const links = Array.from(
      this.shadow.querySelectorAll<HTMLAnchorElement>("#link-list a")
    );
    links.forEach((link) => {
      const href = link.getAttribute("href");
      if (href && href === currentPage) {
        link.classList.add("current");
        link.setAttribute("aria-current", "page");
      }
    });
  }

  private closeMenu() {
    if (this.header?.classList.contains("nav-open")) {
      this.header.classList.remove("nav-open");
      this.toggle?.setAttribute("aria-expanded", "false");
      this.toggle?.setAttribute("aria-label", "Open navigation menu");
    }
  }

  private handleKeydown = (event: KeyboardEvent) => {
    if (event.key !== "Escape" || !this.header?.classList.contains("nav-open")) return;
    this.closeMenu();
    this.toggle?.focus();
  };

  private handleOutsideClick = (event: MouseEvent) => {
    if (!this.header?.classList.contains("nav-open")) return;
    if (!event.composedPath().includes(this)) this.closeMenu();
  };
}

if (!customElements.get("nav-bar")) {
  customElements.define("nav-bar", Navbar);
}
