import CardAthker from "@/app/components/CardAthker";
import Title from "@/app/components/Title";
import { athkarMorning } from "@/data/athkary";
import { Loader } from "lucide-react";
import  { Suspense } from "react";
import { Metadata } from "next";
export const metadata: Metadata = {
  title: "اذكار الصباح",
  description:
    "موقع حصن المسلم لتسهيل الوصول إلى الأذكار والأدعية الإسلامية بطريقة سهلة ومريحة.",
};
const MorningPage = () => {
  return (
    <div className="flex flex-col min-h-full ">
      <div className="flex justify-end">
        <Title title="اذكار الصباح" />
      </div>
      <div className="flex flex-col gap-y-4 items-center justify-center p-4">
        <Suspense
          fallback={
            <p>
              <Loader className="h-10 w-10 animate-spin text-green-700" />
            </p>
          }
        >
          {athkarMorning.map((athkar) => {
            return (
              <CardAthker
                key={athkar.title}
                title={athkar.title}
                subTitle={athkar.subTitle}
                counter={athkar.counter}
              />
            );
          })}
        </Suspense>
      </div>
    </div>
  );
};

export default MorningPage;
