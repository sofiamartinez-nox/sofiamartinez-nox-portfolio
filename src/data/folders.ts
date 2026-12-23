export interface FolderEntry {
  slug: string;
  name: string;
  image: string;
  isPixelArt?: boolean;
}

export interface CategoryEntry {
  slug: string;
  name: string;
  image: string;
  isPixelArt?: boolean;
  folders: FolderEntry[];
}

export interface ResourceItem {
  title: string;
  description: string;
  href: string;
  lang: 'ES' | 'EN';
}

export const ITCH_IO_URL = 'https://nightfishstudios.itch.io';
export const COVER_IMAGE = 'https://i.ibb.co/DfpdRNYB/Illustration.png';
const PLACEHOLDER_FOLDER_IMG = 'https://i.ibb.co/gMCqPdcY/Art-Station-Logo.png';

export const CATEGORIES: CategoryEntry[] = [
  {
    slug: 'illustration',
    name: 'Illustration',
    image: PLACEHOLDER_FOLDER_IMG,
    folders: [
      { slug: 'character', name: 'Character', image: PLACEHOLDER_FOLDER_IMG },
      { slug: 'background', name: 'Background', image: PLACEHOLDER_FOLDER_IMG },
      { slug: 'asset', name: 'Asset', image: PLACEHOLDER_FOLDER_IMG, isPixelArt: true },
      { slug: 'key-art', name: 'Key Art', image: PLACEHOLDER_FOLDER_IMG },
    ],
  },
  {
    slug: 'animation',
    name: 'Animation',
    image: PLACEHOLDER_FOLDER_IMG,
    folders: [
      { slug: 'hand-drawn', name: 'Hand-drawn', image: PLACEHOLDER_FOLDER_IMG, isPixelArt: true },
      { slug: 'by-bones', name: 'By bones', image: PLACEHOLDER_FOLDER_IMG },
    ],
  },
  {
    slug: 'concept-art',
    name: 'Concept Art',
    image: PLACEHOLDER_FOLDER_IMG,
    folders: [
      { slug: 'character', name: 'Character', image: PLACEHOLDER_FOLDER_IMG },
      { slug: 'background', name: 'Background', image: PLACEHOLDER_FOLDER_IMG },
    ],
  },
];

export const RESOURCES: ResourceItem[] = [
  {
    title: 'Guía de UI en Videojuegos',
    description: 'Notas sobre jerarquía visual, HUD y legibilidad.',
    href: '/contact',
    lang: 'ES',
  },
  {
    title: 'Checklist de Entrega de Sprites',
    description: 'Atlas, pivotes y nomenclatura para motores 2D.',
    href: '/contact',
    lang: 'ES',
  },
  {
    title: 'Game UI Layout Notes',
    description: 'Hierarchy, contrast, and controller navigation basics.',
    href: '/contact',
    lang: 'EN',
  },
  {
    title: 'Sprite Sheet Handoff Guide',
    description: 'Pivot conventions and export checklist for Unity/UE.',
    href: '/contact',
    lang: 'EN',
  },
];

export function getCategory(slug: string) {
  return CATEGORIES.find((c) => c.slug === slug);
}

export function getFolder(categorySlug: string, folderSlug: string) {
  return getCategory(categorySlug)?.folders.find((f) => f.slug === folderSlug);
}

export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${base}${cleanPath}`;
}
