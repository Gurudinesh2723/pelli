import ServicePage from '../components/ui/ServicePage';
import { hotels, accommodationCategories } from '../data/accommodation';
export default function Accommodation() {
  return <ServicePage title="Guest Accommodation" subtitle="Book hotels, resorts, and transport for your wedding guests with group discounts." emoji="🏨" items={hotels} categories={accommodationCategories} apiEndpoint="accommodation" priceLabel="Per night from" priceUnit="/night" />;
}
