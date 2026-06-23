import ServicePage from '../components/ui/ServicePage';
import { caterers, cateringCategories } from '../data/catering';
export default function Catering() {
  return <ServicePage title="Catering Services" subtitle="From South Indian to Mughlai — find the perfect wedding feast with per-plate pricing." emoji="🍽️" items={caterers} categories={cateringCategories} apiEndpoint="caterers" priceLabel="Per plate from" priceUnit="/plate" />;
}
