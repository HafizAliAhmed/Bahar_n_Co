import { client } from "@/sanity/lib/client";
import { simplifiedProduct } from "./interface";
import ProductCard from "./ProductCard";

async function getData() {
  const query = 
  `*[_type == "product"] [0...4] | order(_createdAt desc) {
    _id,
    price,
    name,
    "slug":slug.current,
    "categoryName": category->name,
    "images": images[].asset->url
  }`;

  const data = await client.fetch(query);
  return data;
}

const NewArrival = async () => {
  const data: simplifiedProduct[] = await getData();

  return (
    <div className="bg-white">
      <div className="mx-auto max-w-8-lg px-8 py-16 mt-1">
        <div className="flex justify-center items-center">
          <h2 className="text-2xl font-semibold tracking-tight text-gray-900">
            <span className="border-bottom 1px solid">NEW ARRIVAL</span>
          </h2>
        </div>

        {/* Grid for small/medium screens (2 images per row), large screens (4 images per row) */}
        <div className="mt-1 grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {data.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}


        </div>
      </div>
    </div>
  );
};

export default NewArrival;


