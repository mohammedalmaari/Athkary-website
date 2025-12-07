'use client'
import CardCategory from "./components/CardCategory";
import Title from "./components/Title";

export default function Home() {
  return (
    <div className="flex flex-col gap-y-6 min-h-screen items-center justify-center  font-sans dark:bg-black">
      <Title title=" حصن المسلم" subTitle="من اذكار الكتاب و السنة" />
      <div className="grid md:grid-cols-2 gap-2">
          <CardCategory />
      </div>
    </div>
  );
}
