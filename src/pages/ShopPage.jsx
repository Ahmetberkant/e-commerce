import Clients from "../components/Clients";
import ProductGrid from "../components/ProductGrid";
import ShopBreadcrumb from "../components/ShopBreadcrumb";
import ShopCategories from "../components/ShopCategories";
import ShopFilterBar from "../components/ShopFilterBar";

const ShopPage = () => {
  return (
    <>
      <ShopBreadcrumb />
      <ShopCategories />
      <ShopFilterBar />
      <ProductGrid />
      <Clients />
    </>
  );
};

export default ShopPage;
