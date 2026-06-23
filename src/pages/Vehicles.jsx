import ServicePage from '../components/ui/ServicePage';
import { vehicles, vehicleCategories } from '../data/vehicles';
export default function Vehicles() {
  return <ServicePage title="Vehicle Rentals" subtitle="Vintage cars, horse carriages, limousines, and guest transport for your wedding day." emoji="🚗" items={vehicles} categories={vehicleCategories} apiEndpoint="vehicles" />;
}
