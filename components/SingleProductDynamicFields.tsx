"use client";

import React, { useState } from "react";
import QuantityInput from "./QuantityInput";
import AddToCartSingleProductBtn from "./AddToCartSingleProductBtn";
import BuyNowSingleProductBtn from "./BuyNowSingleProductBtn";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import { useWishlistStore } from "@/app/_zustand/wishlistStore";

const SingleProductDynamicFields = ({ product }: { product: Product }) => {
  const [quantityCount, setQuantityCount] = useState<number>(1);

  const wishlist = useWishlistStore((state) => state.wishlist);

  const addToWishlist = useWishlistStore(
    (state) => state.addToWishlist
  );

  const removeFromWishlist = useWishlistStore(
    (state) => state.removeFromWishlist
  );

  const isInWishlist = wishlist.some(
    (item) => item.id === product.id
  );

  const handleWishlist = () => {
    if (isInWishlist) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  return (
    <>
      <QuantityInput
        quantityCount={quantityCount}
        setQuantityCount={setQuantityCount}
      />

      {Boolean(product.inStock) && (
        <>
          <div className="flex gap-x-5 max-[500px]:flex-col max-[500px]:items-center max-[500px]:gap-y-1">
            <AddToCartSingleProductBtn
              quantityCount={quantityCount}
              product={product}
            />

            <BuyNowSingleProductBtn
              quantityCount={quantityCount}
              product={product}
            />
          </div>

          <button
            onClick={handleWishlist}
            className="mt-4 flex items-center gap-2 text-base font-medium"
          >
            {isInWishlist ? (
              <>
                <FaHeart className="text-red-500" />
                Remove from Wishlist
              </>
            ) : (
              <>
                <FaRegHeart />
                Add to Wishlist
              </>
            )}
          </button>
        </>
      )}
    </>
  );
};

export default SingleProductDynamicFields;