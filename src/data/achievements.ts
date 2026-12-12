import { Achievement } from '../types';

export const achievements: Achievement[] = [
  {
    id: 'unity-jam-2026',
    eventName: 'Official Unity Game Jam 2026',
    role: 'Honorable Mention',
    description: 'Made Pipknot solo in one week. It got an Honorable Mention in the official results, ranked #21 of 892 in Fun and Visual Design and #40 overall.',
    date: '2026-11',
    links: [
      { type: 'project', url: 'https://lativegames.itch.io/pipknot', label: 'Itch.io' },
      { type: 'project', url: 'https://apps.apple.com/us/app/pipknot-dice-number-puzzle/id6835040894', label: 'App Store' },
    ]
  },
  {
    id: 'bgj26',
    eventName: 'BGJ #26',
    role: '2nd Place 🥈',
    description: 'Made Purr & Bar, a cozy cafe simulator, with a team of two and placed 2nd.',
    date: '2026-10',
    links: [
      { type: 'project', url: 'https://lativegames.itch.io/purr-and-bar', label: 'Itch.io' },
    ]
  },
  {
    id: 'magara25',
    eventName: 'Magara Jam #25',
    role: 'Participant',
    description: 'A rhythm-based action game developed in 72 hours at Bahçeşehir University’s Galata Campus for Magara Jam 25, created by a team of five and placed among the top 50 games.',
    date: '2025-09',
    links: [
      { type: 'website', url: 'https://mrinin.itch.io/on-time', label: 'Itch.io' },
    ]
  },
  {
    id: 'turkcell-hackathon',
    eventName: 'Turkcell Hackathon',
    role: 'Winner - 1st Place 🥇',
    description: 'Developed a Roaming Assistant web application for Turkcell in a team of three and won first place. I built most of the frontend.',
    date: '2025-08',
    links: [
      { type: 'website', url: 'https://www.linkedin.com/feed/update/urn:li:activity:7363930550539051009/', label: 'LinkedIn' },
    ]
  },
  {
    id: 'magara23',
    eventName: 'Magara Jam #23',
    role: 'Participant',
    description: 'Developed on-site at the Istanbul StartGate office for Magara Jam 23 — a puzzle game created in 72 hours by a team of two, selected among the top 15 games.',
    date: '2023-11',
    links: [
      { type: 'project', url: 'https://store.steampowered.com/app/2887400/Chicklet/', label: 'Steam Page' },
      { type: 'video', url: 'https://youtu.be/tr73-ToqQE0?si=qXEvXIpA2y8WKcuq&t=352', label: 'Watch Video' },
      { type: 'video', url: 'https://www.youtube.com/watch?v=yuvWZZ8vjQo', label: 'Vlog' }
    ]
  },

];
