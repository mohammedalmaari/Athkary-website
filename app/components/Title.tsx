import React from 'react'

const Title = ({title , subTitle} :{title?:string , subTitle?:string}) => {
  return (
    <div className='flex flex-col gap-y-2 items-center justify-center p-4'>
      <h1 className='text-2xl'>{title}</h1>
      <p className='font-thin text-md'>{subTitle}</p>
    </div>
  )
}

export default Title
