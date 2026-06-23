import ServicePage from '../components/ui/ServicePage';
import { gifts, giftCategories } from '../data/gifts';
export default function Gifts() {
  return <ServicePage title="Return Gifts & Favors" subtitle="Customized gifts, traditional sweets, dry fruit packs, and eco-friendly favors for guests." emoji="🎁" items={gifts} categories={giftCategories} apiEndpoint="gifts" priceLabel="From" />;
}
