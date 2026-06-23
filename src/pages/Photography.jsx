import ServicePage from '../components/ui/ServicePage';
import { photographers, photographyCategories } from '../data/photography';
export default function Photography() {
  return <ServicePage title="Photography & Videography" subtitle="Pre-wedding shoots, drone coverage, cinematic films, and premium photo albums." emoji="📸" items={photographers} categories={photographyCategories} apiEndpoint="photography" />;
}
