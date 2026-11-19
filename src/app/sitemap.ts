import { MetadataRoute } from 'next';
import { PROJECTS } from '@/constants/projects';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://dev.iasmtech.com',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    },
    {
      url: 'https://dev.iasmtech.com/proyectos',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    ...PROJECTS.map((project) => ({
      url: `https://dev.iasmtech.com/proyectos/${project.slug}`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
  ];
}
