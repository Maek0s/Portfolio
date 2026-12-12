const BIRTH_DATE = new Date(2005, 11, 1) // 1 de diciembre de 2005 (los meses empiezan en 0)
const LABERIT_START = new Date(2025, 2, 1) // marzo de 2025
const LABERIT_BREAK_MONTHS = 2 // julio y agosto de 2025, entre las prácticas y el contrato
const EMAIL = "marcoszaho@gmail.com"

document.addEventListener("DOMContentLoaded", () => {
    setAge()
    setTenure()
    setCurrentYear()
    setupThemeToggle()
    setupHeaderShadow()
    setupMobileNav()
    setupActiveSection()
    setupReveal()
    setupCopyEmail()
})

/* ---------- Datos dinámicos ---------- */

// Tiempo en Laberit en meses completos, escrito como "1 año y 9 meses"
function setTenure(today = new Date()) {
    const element = document.getElementById("tenure")
    const months =
        (today.getFullYear() - LABERIT_START.getFullYear()) * 12 +
        today.getMonth() - LABERIT_START.getMonth() -
        LABERIT_BREAK_MONTHS
    if (!element || months < 1) return

    const years = Math.floor(months / 12)
    const rest = months % 12
    const parts = []
    if (years) parts.push(years === 1 ? "1 año" : `${years} años`)
    if (rest) parts.push(rest === 1 ? "1 mes" : `${rest} meses`)
    element.textContent = `· ${parts.join(" y ")}`
}

// Años cumplidos, teniendo en cuenta si ya ha pasado el cumpleaños este año
function getAge(birthDate, today = new Date()) {
    let age = today.getFullYear() - birthDate.getFullYear()
    const birthdayPassed =
        today.getMonth() > birthDate.getMonth() ||
        (today.getMonth() === birthDate.getMonth() && today.getDate() >= birthDate.getDate())
    if (!birthdayPassed) age--
    return age
}

function setAge() {
    const el = document.getElementById("years")
    if (el) el.textContent = getAge(BIRTH_DATE)
}

function setCurrentYear() {
    const el = document.getElementById("current-year")
    if (el) el.textContent = new Date().getFullYear()
}

/* ---------- Tema claro / oscuro ---------- */

// El tema nuevo se extiende en un círculo desde el botón (View Transitions API).
// Sin soporte del navegador, o con menos movimiento activado, cambia al instante.
function revealTheme(button, update) {
    const root = document.documentElement
    if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) {
        update()
        return
    }

    const { left, top, width, height } = button.getBoundingClientRect()
    const x = left + width / 2
    const y = top + height / 2
    // Distancia hasta la esquina más lejana, para cubrir toda la pantalla
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))

    // Sin transiciones de color mientras tanto, para que la captura ya tenga el tema final
    root.classList.add("theme-switching")
    const transition = document.startViewTransition(update)

    transition.ready.then(() => {
        root.animate(
            { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
            { duration: 600, easing: "cubic-bezier(0.65, 0, 0.35, 1)", pseudoElement: "::view-transition-new(root)" }
        )
    }).catch(() => {}) // si el navegador descarta la animación, el tema cambia igualmente

    transition.finished.finally(() => root.classList.remove("theme-switching"))
}

function setupThemeToggle() {
    const root = document.documentElement
    const button = document.querySelector(".theme-toggle")
    const media = matchMedia("(prefers-color-scheme: dark)")
    if (!button) return

    const apply = (theme) => {
        root.dataset.theme = theme
        const isDark = theme === "dark"
        button.setAttribute("aria-pressed", String(isDark))
        button.setAttribute("aria-label", isDark ? "Activar modo claro" : "Activar modo oscuro")
        document.querySelectorAll('meta[name="theme-color"]').forEach(meta => {
            meta.setAttribute("content", isDark ? "#09090b" : "#fafafa")
        })
    }

    apply(root.dataset.theme || (media.matches ? "dark" : "light"))

    button.addEventListener("click", () => {
        const next = root.dataset.theme === "dark" ? "light" : "dark"
        localStorage.setItem("theme", next)
        revealTheme(button, () => apply(next))
    })

    // Si el usuario no ha elegido tema, seguir los cambios del sistema
    media.addEventListener("change", (e) => {
        if (!localStorage.getItem("theme")) apply(e.matches ? "dark" : "light")
    })
}

/* ---------- Cabecera y navegación ---------- */

function setupHeaderShadow() {
    const header = document.querySelector(".site-header")
    if (!header) return
    const update = () => header.classList.toggle("scrolled", window.scrollY > 8)
    update()
    window.addEventListener("scroll", update, { passive: true })
}

function setupMobileNav() {
    const toggle = document.querySelector(".nav-toggle")
    const nav = document.getElementById("site-nav")
    if (!toggle || !nav) return

    const setOpen = (open) => {
        nav.classList.toggle("open", open)
        toggle.setAttribute("aria-expanded", String(open))
        toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú")
    }

    toggle.addEventListener("click", () => setOpen(!nav.classList.contains("open")))
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => setOpen(false)))

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && nav.classList.contains("open")) {
            setOpen(false)
            toggle.focus()
        }
    })

    // Cerrar al pulsar fuera del menú
    document.addEventListener("click", (e) => {
        if (nav.classList.contains("open") && !nav.contains(e.target) && !toggle.contains(e.target)) {
            setOpen(false)
        }
    })
}

// Resalta en el menú la sección que cruza el centro de la pantalla
function setupActiveSection() {
    const links = [...document.querySelectorAll(".site-nav a")]
    const sections = links
        .map(link => document.querySelector(link.getAttribute("href")))
        .filter(Boolean)
    if (!("IntersectionObserver" in window) || sections.length === 0) return

    const setActive = (id) => {
        links.forEach(link => {
            const active = link.getAttribute("href") === `#${id}`
            link.classList.toggle("active", active)
            if (active) link.setAttribute("aria-current", "true")
            else link.removeAttribute("aria-current")
        })
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) setActive(entry.target.id)
        })
    }, { rootMargin: "-45% 0px -50% 0px" })

    sections.forEach(section => observer.observe(section))

    // Al llegar al final, la última sección (Contacto) no alcanza el centro: forzarla
    const lastId = sections[sections.length - 1].id
    window.addEventListener("scroll", () => {
        const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
        if (atBottom) setActive(lastId)
    }, { passive: true })

    // En el hero no se resalta ninguna sección
    const hero = document.getElementById("inicio")
    if (hero) {
        new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) setActive(null)
        }, { rootMargin: "-45% 0px -50% 0px" }).observe(hero)
    }
}

/* ---------- Animación de entrada ---------- */

function setupReveal() {
    const items = document.querySelectorAll(".reveal")
    if (!("IntersectionObserver" in window)) {
        items.forEach(el => el.classList.add("visible"))
        return
    }

    // Escalonado ligero entre elementos hermanos (40 ms)
    items.forEach(el => {
        const siblings = [...el.parentElement.children].filter(c => c.classList.contains("reveal"))
        el.style.setProperty("--delay", `${Math.min(siblings.indexOf(el), 5) * 40}ms`)
    })

    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible")
                obs.unobserve(entry.target)
            }
        })
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" })

    items.forEach(el => observer.observe(el))
}

/* ---------- Copiar correo ---------- */

function setupCopyEmail() {
    const toast = document.getElementById("toast")
    const toastText = toast?.querySelector(".toast-text")
    let hideTimer

    const showToast = (message) => {
        if (!toast) return
        toastText.textContent = message
        toast.classList.add("show")
        clearTimeout(hideTimer)
        hideTimer = setTimeout(() => toast.classList.remove("show"), 3000)
    }

    document.querySelectorAll(".copy-email").forEach(button => {
        button.addEventListener("click", async () => {
            try {
                await navigator.clipboard.writeText(EMAIL)
                showToast("Correo copiado al portapapeles")
            } catch {
                // Sin acceso al portapapeles: abrir el cliente de correo
                window.location.href = `mailto:${EMAIL}`
            }
        })
    })
}
