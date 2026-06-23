import ServicePage from '../components/ui/ServicePage';
import { decorators, decoratorCategories } from '../data/decorators';
export default function Decorators() {
  return <ServicePage title="Event Decorators" subtitle="Mandap, floral, lighting, entry decor, and theme-based wedding decoration services." emoji="🎊" items={decorators} categories={decoratorCategories} apiEndpoint="decorators" priceLabel="Starting at" />;
}
