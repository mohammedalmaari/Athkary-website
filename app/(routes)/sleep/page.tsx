import CardAthker from '@/app/components/CardAthker';
import Title from '@/app/components/Title';
import { athkarSleep } from "@/data/athkary";
import { Loader } from 'lucide-react';
import React, { Suspense } from 'react'
import { Metadata } from 'next';
export const metadata: Metadata = {
  title: "اذكار النوم",
  description:
    "موقع حصن المسلم لتسهيل الوصول إلى الأذكار والأدعية الإسلامية بطريقة سهلة ومريحة.",
};
const SleepPage = () => {
  return (
    <div className="flex flex-col min-h-full ">
      <div className="flex justify-end">
        <Title title="اذكار النوم" />
      </div>
      <div className="flex flex-col gap-y-4 items-center justify-center p-4">
        <Suspense
          fallback={
            <p>
              <Loader className="h-10 w-10 animate-spin text-green-700" />
            </p>
          }
        >
          {athkarSleep.map((athkar) => {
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

export default SleepPage
