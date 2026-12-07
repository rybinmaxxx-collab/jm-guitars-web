import { gsap } from 'gsap'

/* Grid to Full Preview, Codrops, MIT. Cross-mask geometry and timeline
 * timings are from src/js/product-preview.js. */
function crossMask(x: number, y: number) {
  const left = 50 - x / 2
  const right = 50 + x / 2
  const top = 50 - y / 2
  const bottom = 50 + y / 2
  return `polygon(${left}% 0%, ${right}% 0%,
    ${right}% ${top}%, 100% ${top}%, 100% ${bottom}%,
    ${right}% ${bottom}%, ${right}% 100%, ${left}% 100%,
    ${left}% ${bottom}%, 0% ${bottom}%, 0% ${top}%, ${left}% ${top}%)`
}

export class PreviewTimeline {
  private timeline: gsap.core.Timeline
  private gallery?: gsap.core.Timeline

  constructor(private container: HTMLElement, products: HTMLElement[]) {
    const mask = container.querySelector<HTMLElement>('.masked-preview')!
    const armWidth = window.innerWidth * .05
    const width = container.offsetWidth
    const height = container.offsetHeight
    this.timeline = gsap.timeline({ paused: true, defaults: { ease: 'power2.inOut' } })
      .to(container, { opacity: 1 }, 0)
      .to(container, { scaleX: (width - armWidth) / width, scaleY: (height - armWidth) / height, transformOrigin: 'center center' }, 0)
      .to(products, {
        opacity: 0,
        x: (index: number) => index % 2 === 0 ? '2.5vw' : '-2.5vw',
        y: (index: number) => index < 2 ? '2.5vw' : '-2.5vw',
      }, 0)
      .fromTo(mask,
        { clipPath: crossMask(armWidth / width * 100, armWidth / height * 100) },
        { clipPath: crossMask(0, 0) },
        0,
      )
  }

  show(index: number, title: string, reduced: boolean) {
    this.gallery?.kill()
    this.container.querySelector('.product-title')!.textContent = title
    const allImages = this.container.querySelectorAll<HTMLImageElement>('img[data-entry]')
    const images = Array.from(allImages).filter(image => image.dataset.entry === String(index))
    this.container.classList.toggle('has-preview-images', images.length > 0)
    if (allImages.length) gsap.set(allImages, { opacity: 0 })
    if (images.length) gsap.set(images[0], { opacity: 1 })

    if (reduced) {
      this.timeline.progress(1).pause()
      return
    }

    this.timeline.play()
    if (images.length > 1) {
      this.gallery = gsap.timeline({ repeat: -1 })
      for (const image of images) {
        this.gallery.set(images, { opacity: 0 }).set(image, { opacity: 1 })
          .to(image, { duration: 0, opacity: 1 }, '+=.5')
      }
    }
  }

  hide(reduced: boolean) {
    this.gallery?.kill()
    if (reduced) this.timeline.progress(0).pause()
    else this.timeline.reverse()
  }

  destroy() {
    this.gallery?.kill()
    this.timeline.revert()
  }
}
