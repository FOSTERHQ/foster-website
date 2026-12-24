import { ProductsAudiences } from './sections/ProductsAudiences/ProductsAudiences';
import { ProductsCapabilities } from './sections/ProductsCapabilities/ProductsCapabilities';
import { ProductsConnected } from './sections/ProductsConnected/ProductsConnected';
import { ProductsCta } from './sections/ProductsCta/ProductsCta';
import { ProductsHero } from './sections/ProductsHero/ProductsHero';
import './Products.css';

export function Products() {
  return (
    <div className="products-page">
      <ProductsHero />
      <ProductsCapabilities />
      <ProductsConnected />
      <ProductsAudiences />
      <ProductsCta />
    </div>
  );
}
