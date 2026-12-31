import type { Metadata } from 'next';

/** Change this one line if the museum moves to its own domain. */
export const SITE_URL = 'https://musee-as.vercel.app';
export const SITE_NAME = 'Musée Abderrahman Slaoui';
export const HOME_TITLE = 'Musée Abderrahman Slaoui | Art et culture du Maroc à Casablanca';
export const HOME_DESCRIPTION =
  'Bijoux, affiches orientalistes, céramique de Fès et expositions temporaires au 12, rue du Parc, Casablanca. Horaires, tarifs, visites et ateliers.';

const IMAGE = {
  url: '/og.jpg',
  width: 1200,
  height: 630,
  type: 'image/jpeg',
  alt: 'La façade du Musée Abderrahman Slaoui à Casablanca',
};

export function pageMeta(title: string, description: string): Metadata {
  const full = title === HOME_TITLE ? title : `${title} | ${SITE_NAME}`;
  return {
    title: { absolute: full },
    description,
    alternates: { canonical: './' },
    openGraph: {
      type: 'website',
      siteName: SITE_NAME,
      locale: 'fr_MA',
      url: './',
      title: full,
      description,
      images: [IMAGE],
    },
    twitter: { card: 'summary_large_image', title: full, description, images: [IMAGE] },
  };
}
