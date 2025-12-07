"use client";
import { Card } from "@/components/ui/card";
import { Category } from "@/data/category";
import { useRouter } from "next/navigation";
const CardCategory = () => {
  const router = useRouter();
  return (
    <>
      
        {Category.map((item) => {
          const Icon = item.icon;
          return (
            <Card
              key={item.title}
              className={`flex flex-col items-center gap-2 w-[400px] md:w-[300px] hover:bg-slate-50 transition-all duration-300 p-4 cursor-pointer  ${item.className} text-black hover:scale-102`}
              onClick={() => router.push(`${item.url}`)}
            >
              
                <Icon className={` ${item.className} `} />

                {item.title}
            </Card>
          );
        })}
      
    </>
  );
};

export default CardCategory;
