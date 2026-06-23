import ServicePage from '../components/ui/ServicePage';
import { rentals, rentalCategories } from '../data/rentals';
export default function Rentals() {
  return <ServicePage title="Clothing Rentals" subtitle="Rent premium wedding outfits — men's and women's designer wear delivered to your door." emoji="👔" items={rentals} categories={rentalCategories} apiEndpoint="rentals" priceLabel="Rental from" />;
}
