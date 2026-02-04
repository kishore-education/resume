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
    title: 'Automated Server Tunneling Tool',
    description:
      'Shell toolkit that spins up secure Bore-powered tunnels inside Termux, exposing local services to the public internet with sane defaults.',
    tech: ['Shell', 'Linux', 'Termux'],
    link: 'https://github.com/kishore-education/termux-tunnel-setup',
  },
  {
    title: 'Gaswala',
    description:
      'End-to-end LPG delivery platform with live cylinder tracking, franchise dashboards, and proactive safety alerts for households.',
    tech: ['React', 'Node.js', 'PostgreSQL'],
    link: 'https://github.com/kishore-education/gaswala',
  },
  {
    title: 'JioSaavn API Wrapper',
    description:
      'TypeScript abstraction that streamlines data fetching from music streaming APIs, ready for downstream integrations.',
    tech: ['TypeScript', 'API'],
    link: 'https://github.com/kishore-education/jiosaavn-api',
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
  return `
    <article class="project-card tilt-card reveal" style="--delay:${index * 0.08 + 0.1}s">
      <div class="project-card__header">
        <p class="eyebrow">Featured Build</p>
        <a href="${project.link}" target="_blank" rel="noopener" aria-label="Visit ${project.title} on GitHub">
          <span>View repo</span>
        </a>
      </div>
      <h3>${project.title}</h3>
      <p>${project.description}</p>
      <div class="project-card__tech">${techList}</div>
    </article>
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
        <div class="hero__badge floating">
          <p>5+ secured cloud deployments</p>
          <span>Cloud & Cyber • 2026</span>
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
  </main>
`

enableCursorGlow()
bindInteractiveCards()
