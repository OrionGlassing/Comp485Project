// Builds a public/ URL that works locally and under /Comp485Project/ on GitHub Pages
export const asset = (path: string) => import.meta.env.BASE_URL + path

export const menuImage = (itemId: string) => asset(`images/menu/${itemId}.webp`)
