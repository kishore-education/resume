import './style.css'

type IconId = 'email' | 'phone' | 'location' | 'linkedin' | 'github'

type Project = {
  title: string
  description: string
  tech: string[]
  link: string
}

type Channel = {
  type: IconId
  label: string
  value: string
  href?: string
}

const heroContent = {
  name: 'Kishore S',
  title: 'Cyber Security Student & Full-Stack Developer',
  tagline: 'Building secure infrastructures and scalable web solutions.',
  availability: 'Pre-final-year CSE @ SKCT • Open for internships & freelance',
}

const aboutBlurb =
  'I engineer resilient cloud architectures across AWS and Azure, harden networks, and ship full-stack products that feel effortless to use. My sweet spot lives between secure infrastructure design, automation scripts, and expressive user interfaces.'

const projects: Project[] = [
  {
    title: 'KSCal3',
    description:
      'Point-of-sale and billing app built with React Native (Expo). Features customer management, numeric keypad, local storage, and printing support.',
    tech: ['React Native', 'Expo', 'JavaScript'],
    link: '#kscal3',
  },
  {
    title: 'Gaswala',
    description:
      'End-to-end LPG delivery platform with live cylinder tracking, franchise dashboards, and proactive safety alerts for households.',
    tech: ['React', 'Node.js', 'PostgreSQL'],
    link: 'https://github.com/kishore-education/gaswala',
  },
  {
    title: 'Gascal',
    description:
      'Mobile Expo app for gas delivery and customer management with a Node.js backend for syncing and storage.',
    tech: ['React Native', 'Expo', 'Node.js'],
    link: 'https://github.com/kishore-education/gascal',
  },
  {
    title: 'JioSaavn API Wrapper',
    description:
      'TypeScript abstraction that streamlines data fetching from music streaming APIs, ready for downstream integrations.',
    tech: ['TypeScript', 'API'],
    link: 'https://jio-savaa.vercel.app/',
  },
]

const contactChannels: Channel[] = [
  {
    type: 'email',
    label: 'Email',
    value: 'kishoresaravanan440@gmail.com',
    href: 'mailto:kishoresaravanan440@gmail.com',
  },
  {
    type: 'phone',
    label: 'Phone',
    value: '+91 7904783094',
    href: 'tel:+917904783094',
  },
  {
    type: 'location',
    label: 'Location',
    value: 'Coimbatore, Tamil Nadu, India',
    href: 'https://maps.app.goo.gl/mSizh2wXbzgsequK6',
  },
  {
    type: 'linkedin',
    label: 'LinkedIn',
    value: 'linkedin.com/in/kishore-s-08374a299',
    href: 'https://linkedin.com/in/kishore-s-08374a299',
  },
  {
    type: 'github',
    label: 'GitHub',
    value: 'github.com/kishore-education',
    href: 'https://github.com/kishore-education',
  },
]

const iconLibrary: Record<IconId, string> = {
  email: '<path d="M4 6h16v12H4z" fill="none" stroke="currentColor" stroke-width="1.5" /><path d="m4 8 8 5 8-5" fill="none" stroke="currentColor" stroke-width="1.5" />',
  phone:
    '<path d="M9 4h6l1 4-3 2 4 4-2 3-4-3-2 3-4-1V9z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" />',
  location:
    '<path d="M12 21s-6-6.2-6-10.5A6 6 0 0 1 18 10.5C18 14.8 12 21 12 21z" fill="none" stroke="currentColor" stroke-width="1.5" /><circle cx="12" cy="10" r="2" fill="currentColor" />',
  linkedin:
    '<path d="M6 9h3v9H6zM7.5 6A1.5 1.5 0 1 1 6 7.5 1.5 1.5 0 0 1 7.5 6" fill="currentColor" /><path d="M11 9h3v1.6a3 3 0 0 1 2.5-1.6c2 0 3.5 1.3 3.5 4.1V18h-3v-4.2c0-1.1-.3-2.1-1.6-2.1S14 12.6 14 14V18h-3z" fill="currentColor" />',
  github:
    '<path d="M12 1.8A10.2 10.2 0 0 0 1.8 12a10.2 10.2 0 0 0 7 9.6c.5.1.7-.2.7-.5v-1.8c-2.9.6-3.5-1.3-3.5-1.3-.4-1.1-1-1.4-1-1.4-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1a2.3 2.3 0 0 0 3.1.9 2.3 2.3 0 0 1 .7-1.4c-2.3-.3-4.8-1.2-4.8-5.2a4 4 0 0 1 1.1-2.8 3.7 3.7 0 0 1 .1-2.8s.9-.3 3 .9a10.2 10.2 0 0 1 5.4 0c2-.2 3-.9 3-.9a3.7 3.7 0 0 1 .1 2.8 4 4 0 0 1 1.1 2.8c0 4-2.5 4.9-4.9 5.2a2.5 2.5 0 0 1 .7 2v3.1c0 .3.2.6.7.5A10.2 10.2 0 0 0 22.2 12 10.2 10.2 0 0 0 12 1.8" fill="currentColor" />',
}

const heroImage = 'https://i.ibb.co/nNCpS67m/prfile-Photo.jpg'

const setupTiltEffect = (element: HTMLElement) => {
  let animationFrame = 0

  const resetTilt = () => {
    element.style.setProperty('--tilt-x', '0deg')
    element.style.setProperty('--tilt-y', '0deg')
    element.style.setProperty('--glow-x', '50%')
    element.style.setProperty('--glow-y', '50%')
  }

  const handlePointerMove = (event: PointerEvent) => {
    if (animationFrame) {
      cancelAnimationFrame(animationFrame)
    }

    animationFrame = requestAnimationFrame(() => {
      const rect = element.getBoundingClientRect()
      const x = event.clientX - rect.left
      const y = event.clientY - rect.top
      const centerX = rect.width / 2
      const centerY = rect.height / 2
      const rotateX = ((y - centerY) / centerY) * 6
      const rotateY = ((x - centerX) / centerX) * -6

      element.style.setProperty('--tilt-x', `${rotateX.toFixed(2)}deg`)
      element.style.setProperty('--tilt-y', `${rotateY.toFixed(2)}deg`)
      element.style.setProperty('--glow-x', `${(x / rect.width) * 100}%`)
      element.style.setProperty('--glow-y', `${(y / rect.height) * 100}%`)
    })
  }

  element.addEventListener('pointermove', handlePointerMove)
  element.addEventListener('pointerleave', resetTilt)
  resetTilt()
}

const bindInteractiveCards = () => {
  const interactiveElements = document.querySelectorAll<HTMLElement>('.tilt-card')
  interactiveElements.forEach((element) => {
    setupTiltEffect(element)
  })
}

const enableCursorGlow = () => {
  let frame = 0
  let cursorX = 50
  let cursorY = 50

  const updateGlow = () => {
    document.documentElement.style.setProperty('--cursor-x', `${cursorX}%`)
    document.documentElement.style.setProperty('--cursor-y', `${cursorY}%`)
    frame = 0
  }

  document.addEventListener('pointermove', (event) => {
    cursorX = (event.clientX / window.innerWidth) * 100
    cursorY = (event.clientY / window.innerHeight) * 100

    if (!frame) {
      frame = requestAnimationFrame(updateGlow)
    }
  })
}

const createProjectCard = (project: Project, index: number) => {
  const techList = project.tech.map((tech) => `<span class="chip">${tech}</span>`).join('')
  const anchorAttrs = project.link.startsWith('http') ? ' target="_blank" rel="noopener"' : ''
  return `
    <a class="project-link" href="${project.link}"${anchorAttrs} aria-label="Open ${project.title}">
      <article class="project-card tilt-card reveal" style="--delay:${index * 0.08 + 0.1}s">
        <div class="project-card__header">
          <p class="eyebrow">Featured Build</p>
          <span class="view-repo">View</span>
        </div>
        <h3>${project.title}</h3>
        <p>${project.description}</p>
        <div class="project-card__tech">${techList}</div>
      </article>
    </a>
  `
}

const createContactItem = (channel: Channel, index: number) => {
  const icon = iconLibrary[channel.type]
  const isExternal = channel.href ? channel.href.startsWith('http') : false
  const anchorAttributes = isExternal ? ' target="_blank" rel="noopener"' : ''
  const valueMarkup = channel.href
    ? `<a href="${channel.href}"${anchorAttributes}>${channel.value}</a>`
    : `<span>${channel.value}</span>`

  return `
    <li class="contact-item reveal" style="--delay:${index * 0.08 + 0.2}s">
      <span class="icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" role="presentation">${icon}</svg>
      </span>
      <div>
        <p class="label">${channel.label}</p>
        ${valueMarkup}
      </div>
    </li>
  `
}

const app = document.querySelector<HTMLDivElement>('#app')

if (!app) {
  throw new Error('Root #app element not found')
}

app.innerHTML = `
  <main class="site">
    <header class="hero">
      <div class="hero__content reveal" style="--delay:0.05s">
        <p class="eyebrow">${heroContent.availability}</p>
        <h1>${heroContent.name}</h1>
        <h2>${heroContent.title}</h2>
        <p class="tagline">${heroContent.tagline}</p>
        <div class="cta">
          <a class="btn primary" href="#projects">View Projects</a>
          <a class="btn ghost" href="mailto:kishoresaravanan440@gmail.com">Get in Touch</a>
        </div>
        <nav class="hero__nav" style="margin-top:12px">
          <a class="btn ghost" href="#kscal3">KSCal3</a>
        </nav>
        <div class="hero__meta">
          <div class="pill">
            <span class="pill__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" role="presentation">
                <path d="M4 6h16v12H4z" fill="none" stroke="currentColor" stroke-width="1.5" />
                <path d="m4 8 8 5 8-5" fill="none" stroke="currentColor" stroke-width="1.5" />
              </svg>
            </span>
            <a href="mailto:kishoresaravanan440@gmail.com">kishoresaravanan440@gmail.com</a>
          </div>
        </div>
      </div>
      <div class="hero__visual reveal" style="--delay:0.15s">
        <div class="hero__photo tilt-card">
          <img src="${heroImage}" alt="Portrait of Kishore S" loading="eager" />
        </div>
        
      </div>
    </header>

    <section id="about" class="panel reveal" style="--delay:0.2s">
      <p class="eyebrow">About</p>
      <h3>Bridging cyber security and expressive UX</h3>
      <p class="body">${aboutBlurb}</p>
      <ul class="details">
        <li>Cloud: AWS, Azure, Terraform</li>
        <li>Security: Threat modeling, network hardening</li>
        <li>Dev: TypeScript, React, Next.js, Node.js</li>
      </ul>
    </section>

    

    <section id="interests" class="panel reveal" style="--delay:0.22s">
      <p class="eyebrow">Interests</p>
      <h3>Outside of work</h3>
      <p class="body">Ethical vulnerability research in web and mobile applications. Responsible disclosure and participation in bug bounty programs.</p>
    </section>

    <section id="projects" class="panel">
      <div class="panel__heading reveal" style="--delay:0.25s">
        <p class="eyebrow">Projects</p>
        <h3>Selected Work</h3>
        <p class="body">Operational tools, commerce experiences, and API surfaces built for reliability and speed.</p>
      </div>
      <div class="projects-grid">
        ${projects.map((project, index) => createProjectCard(project, index)).join('')}
      </div>
    </section>

    <!-- Gascal section moved here (was below) -->
    <section id="gascal" class="panel reveal" style="--delay:0.30s">
      <div class="panel__heading reveal" style="--delay:0.05s">
        <p class="eyebrow">Project Details</p>
        <h3>Gascal — Gas Amount Calculator</h3>
        <p class="body">Gascal is a gas amount calculator that helps compute LPG quantities and quick estimates for deliveries and billing.</p>
      </div>

      <div class="projects-grid" style="margin-top:12px">
        <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:8px;max-width:640px">
          <img src="/assets/gascal-1.jpeg" alt="Gascal screenshot 1" style="width:100%;height:140px;object-fit:cover;border-radius:8px;box-shadow:0 6px 18px rgba(6,22,39,0.06)" />
          <img src="/assets/gascal-2.jpeg" alt="Gascal screenshot 2" style="width:100%;height:140px;object-fit:cover;border-radius:8px;box-shadow:0 6px 18px rgba(6,22,39,0.06)" />
        </div>

        <div style="margin-top:14px">
          <h4>Overview</h4>
          <p>Gascal provides quick calculations for gas quantities and simple billing estimates used by delivery agents and retail staff.</p>


          <p>Repository: <a href="https://github.com/kishore-education/gascal" target="_blank" rel="noopener">gascal</a></p>
        </div>
      </div>
    </section>

    <section id="kscal3" class="panel reveal" style="--delay:0.28s">
      <div class="panel__heading reveal" style="--delay:0.05s">
        <p class="eyebrow">Project Details</p>
        <h3>KSCal3 — Mobile POS</h3>
        <p class="body">Lightweight point-of-sale and billing app for small businesses, built with Expo and React Native.</p>
      </div>

      <div class="projects-grid" style="margin-top:16px">
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:8px;align-items:stretch;max-width:920px">
          <img src="/assets/whatsapp-1.jpeg" alt="KSCal3 screenshot 1" style="width:100%;height:120px;object-fit:cover;border-radius:8px;box-shadow:0 6px 18px rgba(6,22,39,0.06)" />
          <img src="/assets/whatsapp-2.jpeg" alt="KSCal3 screenshot 2" style="width:100%;height:120px;object-fit:cover;border-radius:8px;box-shadow:0 6px 18px rgba(6,22,39,0.06)" />
          <img src="/assets/whatsapp-3.jpeg" alt="KSCal3 screenshot 3" style="width:100%;height:120px;object-fit:cover;border-radius:8px;box-shadow:0 6px 18px rgba(6,22,39,0.06)" />
          <img src="/assets/whatsapp-4.jpeg" alt="KSCal3 screenshot 4" style="width:100%;height:120px;object-fit:cover;border-radius:8px;box-shadow:0 6px 18px rgba(6,22,39,0.06)" />
          <img src="/assets/whatsapp-5.jpeg" alt="KSCal3 screenshot 5" style="width:100%;height:120px;object-fit:cover;border-radius:8px;box-shadow:0 6px 18px rgba(6,22,39,0.06)" />
          <img src="/assets/whatsapp-6.jpeg" alt="KSCal3 screenshot 6" style="width:100%;height:120px;object-fit:cover;border-radius:8px;box-shadow:0 6px 18px rgba(6,22,39,0.06)" />
        </div>

        <div style="margin-top:18px">
          <h4>Overview</h4>
          <p>KSCal3 is a mobile point-of-sale and billing application that focuses on fast bill creation, customer management, and offline reliability. It includes a numeric keypad for speedy entry, local persistence, and printing support.</p>

          <h4>Key features</h4>
          <ul>
            <li>Customer listing and quick selection for repeat buyers.</li>
            <li>Numeric keypad optimized for quick quantity and price entry.</li>
            <li>Local persistence with optional backend sync.</li>
            <li>Print/export receipts.</li>
          </ul>


          <p>Repository: <a href="https://github.com/kishore-education/kscal3" target="_blank" rel="noopener">kscal3</a></p>
        </div>
      </div>
    </section>

    <section id="contact" class="panel contact-panel">
      <div class="panel__heading reveal" style="--delay:0.3s">
        <p class="eyebrow">Contact</p>
        <h3>Let’s collaborate</h3>
        <p class="body">Whether it is securing infra, automating workflows, or crafting apps, I’m ready to help.</p>
      </div>
      <ul class="contact-list">
        ${contactChannels.map((channel, index) => createContactItem(channel, index)).join('')}
      </ul>
    </section>
    <div id="lightbox" style="display:none;position:fixed;inset:0;align-items:center;justify-content:center;background:rgba(11,17,28,0.8);z-index:9999">
      <button id="lightbox-close" aria-label="Close image" style="position:absolute;top:20px;right:24px;background:transparent;border:none;color:#fff;font-size:32px;cursor:pointer">×</button>
      <button id="lightbox-prev" aria-label="Previous image" style="position:absolute;left:18px;top:50%;transform:translateY(-50%);background:rgba(0,0,0,0.35);border:none;color:#fff;font-size:28px;padding:12px;border-radius:8px;cursor:pointer">‹</button>
      <button id="lightbox-next" aria-label="Next image" style="position:absolute;right:18px;top:50%;transform:translateY(-50%);background:rgba(0,0,0,0.35);border:none;color:#fff;font-size:28px;padding:12px;border-radius:8px;cursor:pointer">›</button>
      <img id="lightbox-img" src="" alt="" style="max-width:94%;max-height:86%;border-radius:8px;box-shadow:0 12px 40px rgba(2,6,23,0.6)" />
    </div>
  </main>
`

enableCursorGlow()
bindInteractiveCards()
// Lightbox setup: clicking a KSCal3 thumbnail opens it fullscreen
const setupLightbox = () => {
  const lightbox = document.getElementById('lightbox') as HTMLDivElement | null
  const lbImg = document.getElementById('lightbox-img') as HTMLImageElement | null
  const closeBtn = document.getElementById('lightbox-close') as HTMLButtonElement | null
  if (!lightbox || !lbImg || !closeBtn) return

  let thumbs: HTMLImageElement[] = []
  let currentIndex = -1
  const prevBtn = document.getElementById('lightbox-prev') as HTMLButtonElement | null
  const nextBtn = document.getElementById('lightbox-next') as HTMLButtonElement | null

  const showByIndex = (index: number) => {
    if (!lbImg || !lightbox) return
    if (!thumbs.length) return
    currentIndex = (index + thumbs.length) % thumbs.length
    const img = thumbs[currentIndex]
    lbImg.src = img.src
    lbImg.alt = img.alt || ''
    lightbox.style.display = 'flex'
    document.body.style.overflow = 'hidden'
  }

  // Attach click handlers to images inside each project section so navigation is per-section
  const allThumbs = Array.from(document.querySelectorAll<HTMLImageElement>('#kscal3 img, #gascal img'))
  allThumbs.forEach((img) => {
    img.style.cursor = 'pointer'
    img.addEventListener('click', () => {
      const section = img.closest('section')
      if (!section) return
      thumbs = Array.from(section.querySelectorAll('img'))
      const idx = thumbs.indexOf(img)
      showByIndex(idx)
    })
  })

  const close = () => {
    lightbox.style.display = 'none'
    if (lbImg) lbImg.src = ''
    currentIndex = -1
    thumbs = []
    document.body.style.overflow = ''
  }

  const showPrev = () => { if (thumbs.length) showByIndex(currentIndex - 1) }
  const showNext = () => { if (thumbs.length) showByIndex(currentIndex + 1) }

  closeBtn.addEventListener('click', close)
  prevBtn?.addEventListener('click', (e) => { e.stopPropagation(); showPrev() })
  nextBtn?.addEventListener('click', (e) => { e.stopPropagation(); showNext() })

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) close()
  })
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') return close()
    if (e.key === 'ArrowLeft') return showPrev()
    if (e.key === 'ArrowRight') return showNext()
  })
}

setupLightbox()
