export const revalidate = 3600;
import HeroSlider from "@/components/home/HeroSlider";
import { ProductService } from "@/features/products/product.service";
import dynamic from "next/dynamic";
import { Suspense } from "react";

const CategoryShowcase = dynamic(
  () => import("@/components/home/CategoryShowcase"),
  {
    loading: () => (
      <div className="py-12 max-w-360 mx-auto px-6 w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-80">
          <div className="bg-zinc-100 dark:bg-zinc-900 rounded-3xl animate-pulse w-full h-full" />
          <div className="hidden md:block bg-zinc-50 dark:bg-zinc-900/50 rounded-3xl animate-pulse w-full h-full" />
        </div>
      </div>
    ),
  },
);
const HomeTabsCarousel = dynamic(
  () => import("@/components/home/HomeTabsCarousel"),
  {
    loading: () => (
      <div className="h-96 w-full bg-zinc-50 dark:bg-zinc-900/40 animate-pulse" />
    ),
  },
);
const RealProjectsHomeSection = dynamic(
  () => import("@/components/home/RealProjectsHomeSection"),
  {
    loading: () => (
      <div className="h-96 w-full bg-zinc-50 dark:bg-zinc-900/40 animate-pulse" />
    ),
  },
);
const FlashSale = dynamic(() => import("@/components/home/FlashSale"));
const ValueProps = dynamic(() => import("@/components/home/ValueProps"));

async function SuspendedEnvironmentTabs() {
  const [dormitorio, sala, oficina] = await Promise.all([
    ProductService.getByCategory("Dormitorio", 8),
    ProductService.getByCategory("Sala", 8),
    ProductService.getByCategory("Oficina", 8),
  ]);

  return (
    <HomeTabsCarousel
      tabs={[
        {
          slug: "dormitorio",
          label: "Dormitorio",
          products: JSON.parse(JSON.stringify(dormitorio)),
        },
        {
          slug: "sala",
          label: "Sala",
          products: JSON.parse(JSON.stringify(sala)),
        },
        {
          slug: "oficina",
          label: "Oficina",
          products: JSON.parse(JSON.stringify(oficina)),
        },
      ]}
    />
  );
}

function CarouselSkeleton() {
  return (
    <div className="h-96 w-full bg-zinc-50 dark:bg-[#0a0a0a] animate-pulse my-4" />
  );
}

const HomePage = () => {
  return (
    <div className="flex flex-col w-full dark:bg-[#050505] overflow-x-hidden mb-20">
      <HeroSlider />
      <Suspense fallback={<CarouselSkeleton />}>
        <SuspendedEnvironmentTabs />
      </Suspense>
      <CategoryShowcase />
      <RealProjectsHomeSection />
      <FlashSale />
      <ValueProps />
    </div>
  );
};

export default HomePage;
