import React from "react";
import { Switch, Route } from "react-router-dom";
import HomePage from "../pages/HomePage";
import ShopPage from "../pages/ShopPage";
import ProductPage from "../pages/ProductPage";
import ContactSection from "../pages/ContactSection";

const PageContent = () => {
  return (
    <main className="flex-1 w-full flex flex-col">
      <Switch>
        <Route exact path="/">
          <HomePage />
        </Route>

        <Route exact path="/shop">
          <ShopPage />
        </Route>

        <Route path="/shop/:productId">
          <ProductPage />
        </Route>
        <Route exact path="/contact">
          <ContactSection />
        </Route>
      </Switch>
    </main>
  );
};

export default PageContent;
