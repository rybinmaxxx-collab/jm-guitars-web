export type Photo = {
  src: string
  alt: string
  width: number
  height: number
}

type PortfolioEntry = {
  title: string
  cover: Photo | null
  details: Photo[]
}

export const heroImage: Photo = {
  src: '/media/hero-a.svg',
  alt: 'Демонстрационная иллюстрация электрогитары',
  width: 1000,
  height: 390,
}

export const portfolio: PortfolioEntry[] = Array.from({ length: 8 }, (_, index) => ({
  title: `Кадр ${String(index + 1).padStart(2, '0')}`,
  cover: null,
  details: [],
}))

export const workshopPhotos: (Photo | null)[] = Array.from({ length: 12 }, () => null)
