import React, { PropsWithChildren } from 'react'
import ButtonBack from '../components/ButtonBack'

const LayoutRoutes = ({children}:PropsWithChildren) => {
  return (
    <div className="container m-auto w-full h-full flex flex-col gap-y-6 my-10 ">
      <div className="flex justify-end px-4">
        <ButtonBack />
      </div>
      <main className=" w-full h-full  ">{children}</main>
    </div>
  );
}

export default LayoutRoutes
