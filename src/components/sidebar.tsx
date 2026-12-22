import Image from 'next/image'
import { faEnvelope, faHeart } from '@fortawesome/free-solid-svg-icons'
import { faGithub, faInstagram, faLinkedin } from '@fortawesome/free-brands-svg-icons'
import { EMAIL, SOCIALS } from '@/data/site'
import Icon from './Icon'
import SidebarNav from './SidebarNav'
import ThemeToggle from './ThemeToggle'
import { sidebarItem, sidebarLabel } from './sidebarItem'

const socialIcons = { LinkedIn: faLinkedin, GitHub: faGithub, Instagram: faInstagram }

const BLUR = 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAASABIAAD/wAARCAAKAAoDASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9sAQwAGBgYGBgYKBgYKDgoKCg4SDg4ODhIXEhISEhIXHBcXFxcXFxwcHBwcHBwcIiIiIiIiJycnJycsLCwsLCwsLCws/9sAQwEHBwcLCgsTCgoTLh8aHy4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4u/90ABAAB/9oADAMBAAIRAxEAPwDxzwl4VGt6DqM32Gae42/6JIgOCyAkheQpPrn8Oa4CS2mikaKWNkdCVZWUggjggj1FfZHw4VU8E6XsAGYyTjjku2a8Q8SO/wDwkWpcn/j7n7/9NGqVGzbNHK6Ssf/Z'

const section = 'mb-12 place-content-center self-center short:mb-5 mini:mb-4 mini:border-t mini:border-current/15 mini:pt-4'

// `short:` is a laptop-height screen, `mini:` the sidebar folded to icons; both are defined in globals.css
export default function Sidebar() {
  return (
    <div className="custom-sidebar grid md:max-h-[calc(100dvh-3rem)] md:overflow-y-auto md:[scrollbar-width:none] mini:max-h-none mini:grid-rows-[auto_auto_auto_1fr] mini:justify-items-center mini:overflow-visible">
      <div className="mb-12 short:mb-5 mini:mb-4">
        <div className="relative m-auto mb-5 aspect-square w-[80%] sm:w-[50%] md:w-[90%] lg:w-[70%] mini:mb-0 mini:w-12">
          <Image
            className="size-full rounded-full object-cover"
            src="/images/kelvin-stuten-2026.jpg"
            fill
            // Width of the photo itself: a share of the sidebar, which is a third (from 2xl a quarter) of the screen
            sizes="(max-width: 639px) 65vw, (max-width: 767px) 45vw, (max-width: 1023px) 22vw, 20vw"
            alt="Portrait of Kelvin Stuten"
            preload
            placeholder="blur"
            blurDataURL={BLUR}
            quality={85}
          />
          {/* On the edge of the round photo, at 45 degrees: 14.64% from the right and the bottom */}
          <ThemeToggle className="absolute right-[14.64%] bottom-[14.64%] grid size-11 translate-x-1/2 translate-y-1/2 rounded-full bg-slate-100 text-lg text-[#012030] ring-4 ring-white hover:bg-slate-200 dark:bg-[#0b3347] dark:text-white dark:ring-[#012030] dark:hover:bg-[#124560] mini:hidden" />
        </div>
        <div className="text-center">
          <p className="text-3xl font-bold md:text-2xl lg:text-3xl mini:sr-only">Kelvin Stuten</p>
          <p className="text-2xl md:text-xl lg:text-2xl mini:sr-only">DevOps Tech Lead</p>
          <SidebarNav />
        </div>
      </div>
      <div className={section}>
        <p id="follow" className="mb-2 text-center text-xl uppercase mini:sr-only">
          Follow me on
        </p>
        <ul className="grid place-content-center gap-1.5 short:gap-0.5" aria-labelledby="follow">
          {SOCIALS.map(({ label, href }) => (
            <li key={label} className="font-bold">
              <a className={sidebarItem} href={href} target="_blank" rel="noopener noreferrer">
                <Icon className="text-3xl" icon={socialIcons[label]} />
                <span className={sidebarLabel}>{label}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className={section}>
        <p className="mb-2 text-center uppercase mini:sr-only">or say hello!</p>
        <p className="grid place-content-center font-bold">
          <a className={sidebarItem} href={`mailto:${EMAIL}`}>
            <Icon className="text-3xl" icon={faEnvelope} />
            <span className={sidebarLabel}>E-mail</span>
          </a>
        </p>
      </div>
      <div className="self-center xl:self-end mini:self-end">
        {/* The photo is too small for the button when the sidebar is folded */}
        <ThemeToggle className="mb-3 hidden size-12 rounded-lg text-2xl hover:bg-black/[0.06] dark:hover:bg-white/10 mini:grid" />
        <p className="text-center">
          <span className="mini:sr-only">Made with </span>
          <Icon className="animate-pulse motion-reduce:animate-none" icon={faHeart} />
        </p>
      </div>
    </div>
  )
}
