"use client";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import React  from "react";
import { Button } from "@/components/ui/button";
import { CircleCheckBig, RefreshCcw } from "lucide-react";
import { AthkarType } from "../types/CategoryType";

const CardAthker = ({title ,subTitle ,counter }:AthkarType) => {
  const [count, setCount] = React.useState(counter);
  const [isFinished, setIsFinished] = React.useState(false);
  const handleClick = () => {
    if(count===1)
        setIsFinished(true);
        setCount(count - 1);
  };
  return (
    <>
      <Card className="w-full boredr border-black border-b-4 shadow p-4 md:w-2xl ">
        <div>
          <h1 className="text-md text-end">{title}</h1>
          {subTitle && (
            <>
              <Separator className="my-2" />
              <h6 className="text-slate-500 text-[12px] font-light text-end">
                {subTitle}
              </h6>
            </>
          )}
        </div>
        <div className="flex items-center justify-between gap-x-2">
          <div className="w-12 h-10 bg-green-800 rounded-full flex items-center justify-center cursor-pointer">
            <RefreshCcw
              className={` h-5 w-5 text-white active:animate-spin transition-all duration-300 `}
              onClick={() => {
                setCount(counter);
                setIsFinished(false);
              }}
            />
          </div>

          <div className="w-full">
            <Button
              disabled={isFinished}
              className={`w-full active:scale-98  transition-all duration-300  ${
                isFinished && "cursor-not-allowed active:scale-100 "
              }`}
              onClick={handleClick}
            >
              {isFinished ? (
                <p className="flex items-center gap-x-2">
                  <CircleCheckBig />
                  تم الانتهاء
                </p>
              ) : (
                "تسبيح"
              )}
            </Button>
          </div>
          <div className="rounded-full p-4 bg-green-800 w-10 h-10 flex items-center justify-center text-white">
            {count}
          </div>
        </div>
      </Card>
    </>
  );
};

export default CardAthker;
