import { Link } from 'lucide-react'
import React from 'react'

const MenuItem = ({mn}) => {
  return (
    <Link href={mn.url}>{mn.name}</Link>
  )
}

export default MenuItem