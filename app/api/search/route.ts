import { source } from '@/lib/source';
import { createFromSource } from 'fumadocs-core/search/server';

export const { GET } = createFromSource(source, {
  buildIndex: async (page) => ({
    // Quoted page IDs cannot collide with Fumadocs' appended numeric section IDs.
    id: JSON.stringify(page.url),
    url: page.url,
    title: page.data.title,
    description: page.data.description,
    structuredData: page.data.structuredData,
  }),
});
