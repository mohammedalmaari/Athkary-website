import { CircleArrowLeft } from 'lucide-react'
import Link from 'next/link'
import React from 'react'

const ButtonBack = () => {
  return (
    <Link href='/' className='flex items-center gap-2 text-primary-700 hover:text-primary-900 transition-colors'>
      الرجوع
      <CircleArrowLeft className='w-8 h-8 text-green-800' />
    </Link>
  )
}

export default ButtonBack
