import FavoritePropertiesTable from "@/components/dashboard/properties/FavoritePropertiesTable";
import { getFavoriteProperties } from "@/lib/api/properties/data";
import { getUser } from "@/lib/api/session";

import { Spinner } from "@heroui/react";
import { Suspense } from "react";

const FavoritesContent = async () => {
  const user = await getUser();
  const properties = await getFavoriteProperties(user?.id);

  return <FavoritePropertiesTable properties={properties || []} />;
};

const FavoritesPage = () => {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center">
          <Spinner color="primary" />
        </div>
      }
    >
      <FavoritesContent />
    </Suspense>
  );
};

export default FavoritesPage;
