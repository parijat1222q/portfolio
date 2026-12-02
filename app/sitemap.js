import { SITE } from './data';
export default function sitemap() {
  return [{ url: SITE.url, changeFrequency: 'monthly', priority: 1 }];
}
