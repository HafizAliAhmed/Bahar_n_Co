"use client";
import { simplifiedProduct } from "./interface";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

interface ProductCardProps {
  product: simplifiedProduct;
}

const ProductCard = ({ product }: ProductCardProps) => {
  return (
    <motion.div
      key={product._id}
      className="group relative"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Link href={`/product/${product.slug}`}>
        <div className="w-full overflow-hidden bg-gray-200 mt-2 cursor-pointer relative aspect-[2/3]">
          <Image
            src={product.images[0]}
            alt="Product image"
            className="w-full h-full object-cover object-top transition-transform duration-300"
            layout="fill"
          />
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <Image
              src={product.images[1] || product.images[0]}
              alt="Hover image"
              className="w-full h-full object-cover object-top"
              layout="fill"
            />
          </div>
        </div>
      </Link>
      <div className="mt-4 flex justify-between">
        <div>
          <h3 className="text-sm text-gray-900">
            <Link href={`/product/${product.slug}`}>
              {product.name}
            </Link>
          </h3>
          <p className="mt-1 text-sm text-gray-500">{product.categoryName}</p>
        </div>
        <p className="text-small font-medium text-gray-900">${product.price}</p>
      </div>
      
      <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <button className="px-4 py-2 bg-black text-white font-semibold rounded">Add to Cart</button>
        <div className="flex space-x-2 mt-3">
          {["S", "M", "L", "XL"].map((size) => (
            <span
              key={size}
              className="px-2 py-1 bg-gray-300 rounded-full text-sm font-medium"
            >
              {size}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
