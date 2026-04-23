import ProductList from "@/components/ProductList";
import Image from "next/image";

const Homepage = async ({
  searchParams,
}: {
  searchParams: Promise<{ category: string }>;
}) => {
  const category = (await searchParams).category;
  return (
    <div className="">
      {/* aspect-[3/1] means the height will be 3 times smaller than the width */}
      <div className="relative aspect-[3/1] mb-12">
        <Image src={"/featured.png"} fill alt="Featured image" />
      </div>
      <ProductList category={category} params="homepage" />
    </div>
  );
};

export default Homepage;
