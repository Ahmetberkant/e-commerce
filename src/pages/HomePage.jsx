import CategoryPick from "../components/CategoryPick";
import ProductCategoryList from "../layout/ProductCategoryList";
import Slider from "../components/Slider";
import NeuralUniverse from "../components/NeuralUniverse";
import FeaturedPosts from "../layout/FeaturedPosts";
import Hero from "../components/Hero";

const HomePage = () => {
  return (
    <>
      <Hero />
      <CategoryPick />
      <ProductCategoryList />
      <Slider />
      <NeuralUniverse />
      <FeaturedPosts />
    </>
  );
};

export default HomePage;
