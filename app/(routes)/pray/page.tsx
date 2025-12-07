import CardAthker from '@/app/components/CardAthker';
import Title from '@/app/components/Title';
import { athkarPray } from "@/data/athkary";
import { Loader } from 'lucide-react';
import { Suspense } from 'react'
import { Metadata } from "next";
export const metadata: Metadata = {
  title: "اذكار بعد الصلاة",
  description:
    "موقع حصن المسلم لتسهيل الوصول إلى الأذكار والأدعية الإسلامية بطريقة سهلة ومريحة.",
};
const PrayPage = () => {
  return (
    <div className="flex flex-col min-h-full ">
      <div className="flex justify-end">
        <Title title="أذكار بعد الصلاة" />
      </div>
      <div className="flex flex-col gap-y-4 items-center justify-center p-4">
        <Suspense
          fallback={
            <p>
              <Loader className="h-10 w-10 animate-spin text-green-700" />
            </p>
          }
        >
          {athkarPray.map((athkar) => {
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
}

export default PrayPage
