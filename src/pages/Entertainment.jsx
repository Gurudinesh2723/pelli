import ServicePage from '../components/ui/ServicePage';
import { entertainers, entertainmentCategories } from '../data/entertainment';
export default function Entertainment() {
  return <ServicePage title="Music & Entertainment" subtitle="DJs, dhol groups, bands, dance troupes, anchors, and special effects for your celebration." emoji="🎵" items={entertainers} categories={entertainmentCategories} apiEndpoint="entertainment" />;
}
