/** The site's base path: empty locally and on a root domain, "/v-j-codeing"
    on GitHub Pages. next/link adds it to routes on its own, but plain file
    paths (img, video, poster, next/image with unoptimized) need it added. */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const asset = (path: string) => (path.startsWith("/") ? BASE_PATH + path : path);
