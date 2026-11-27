import { Suspense } from "react";
import Shop from "@/views/Shop";

// Shop reads the URL query (?category=...) via useSearchParams, which requires
// a Suspense boundary in the App Router.
export default function ShopPage() {
  return (
    <Suspense>
      <Shop />
    </Suspense>
  );
}
