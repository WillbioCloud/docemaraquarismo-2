declare const __HERO_VIDEO__: string | null
const root = '/media/hero'
const defaultHeroVideo = 'https://res.cloudinary.com/dxplpg36m/video/upload/v1797200945/docemaraquarismo_vfjcfn.webm'
export const aquariumVideo = __HERO_VIDEO__ ?? defaultHeroVideo
export const posterRoot = root + '/posters'
