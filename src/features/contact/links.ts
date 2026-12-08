import { profile } from '../../content/portfolio'

// Only well-formed values become actions; anything else is treated as not configured.
// Kept apart from Contact.tsx so that file exports only a component and Vite can hot-update it.
export const email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profile.email) ? profile.email : ''
const web = (url: string) => /^https:\/\/[^\s]+$/.test(url) ? url : ''
export const links = [['GitHub', web(profile.github)], ['LinkedIn', web(profile.linkedIn)]].filter(([, url]) => url)
// The résumé must be a local file under public/, never an outside address.
export const resume = profile.resume && !/^[a-z]+:|^\/\//i.test(profile.resume) ? profile.resume : ''
