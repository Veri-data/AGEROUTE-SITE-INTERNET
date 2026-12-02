import { useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Courbe de base : décélération marquée, sans rebond
export const EASE = 'expo.out'
export const MOTION_OK = '(prefers-reduced-motion: no-preference)'

/**
 * Lance des animations GSAP uniquement si l'utilisateur n'a pas demandé
 * à réduire les animations. Tout est annulé (styles inclus) au démontage.
 */
export function useMotion(setup, deps = []) {
  useLayoutEffect(() => {
    const mm = gsap.matchMedia()
    mm.add(MOTION_OK, setup)
    return () => mm.revert()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
}

export { gsap, ScrollTrigger }
