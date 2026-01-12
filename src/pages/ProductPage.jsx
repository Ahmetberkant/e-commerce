import BestSellerProducts from "../components/BestSellerProducts";
import Clients from "../components/Clients";
import ProductDescription from "../components/ProductDescription";
import ProductDetail from "../components/ProductDetail";
import ShopHeader from "../components/ShopHeader";

const ProductPage = () => {
  return (
    <>
      <ShopHeader />
      <ProductDetail />
      <ProductDescription />
      <BestSellerProducts />
      <Clients />
    </>
  );
};

export default ProductPage;
