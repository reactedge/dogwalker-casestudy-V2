"use client";

import { Widget } from "@reactedge/categoryfaq";
import { WidgetComponent as CategoryFaqSSR } from "@reactedge/categoryfaq/ssr";
import WidgetHost from "../WidgetHost";
import contract from "../contracts/categoryfaq/home.json";

const options = { contract, bootstrap: contract.data.faqs };

export default function CategoryFaq() {
  return (
    <WidgetHost widget={Widget} options={options} readySelector=".categoryfaq__list">
      <CategoryFaqSSR {...options} />
    </WidgetHost>
  );
}
