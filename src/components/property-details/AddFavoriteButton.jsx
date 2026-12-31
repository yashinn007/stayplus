"use client";
import {
  addFavoriteProperty,
  deleteFavoriteProperty,
} from "@/lib/api/properties/action";
import { getAlreadyExistsResult } from "@/lib/api/properties/data";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { FaHeart } from "react-icons/fa";
import { FiHeart } from "react-icons/fi";

const AddFavoriteButton = ({ propertyId, tenantId }) => {
  const [isFavorite, setIsFavorite] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const data = {
    propertyId: propertyId,
    tenantId: tenantId,
  };

  useEffect(() => {
    let isMounted = true;

    const checkFavoriteStatus = async () => {
      if (!propertyId || !tenantId) return;

      try {
        const alreadyExists = await getAlreadyExistsResult(
          propertyId,
          tenantId,
        );
        if (isMounted) {
          setIsFavorite(Boolean(alreadyExists));
        }
      } catch (error) {
        console.error("Failed to check favorite status:", error);
      }
    };

    checkFavoriteStatus();

    return () => {
      isMounted = false;
    };
  }, [propertyId, tenantId]);

  const handelFavoriteBtn = async () => {
    if (isLoading) return;
    setIsLoading(true);

    try {
      if (!isFavorite) {
        // Add to favorite
        const res = await addFavoriteProperty(data);

        if (res?.insertedId) {
          toast.success("Property saved on Favorites.");
          setIsFavorite(true);
        } else {
          toast.error("Something wrong.");
        }
      } else {
        // Remove from favorite
        const res = await deleteFavoriteProperty(propertyId, tenantId);

        if (res && res.deletedCount > 0) {
          toast.success("Property removed from Favorites.");
          setIsFavorite(false);
        } else {
          toast.error("Something wrong.");
        }
      }
    } catch (error) {
      console.error("Favorite toggle error:", error);
      toast.error("Something wrong.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <button
      disabled={isLoading}
      type="button"
      onClick={handelFavoriteBtn}
      className={`flex items-center gap-2 rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 transition hover:border-[#1B9BFB] hover:text-[#1B9BFB] ${isFavorite && "bg-[#FFD33E]"}`}
    >
      {isFavorite ? (
        <FaHeart className="text-red-500" size={16} />
      ) : (
        <FiHeart size={16} />
      )}

      {isFavorite ? "Saved" : "Save"}
    </button>
  );
};

export default AddFavoriteButton;
