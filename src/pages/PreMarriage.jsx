import ServicePage from '../components/ui/ServicePage';
import { packages, premarriageCategories } from '../data/premarriage';
export default function PreMarriage() {
  return <ServicePage title="Pre-Marriage Packages" subtitle="Spa, skin care, fitness, diet plans, and salon appointments to get wedding-ready." emoji="📦" items={packages} categories={premarriageCategories} apiEndpoint="premarriage" />;
}
