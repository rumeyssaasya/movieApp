import { Link } from 'lucide-react'
import React from 'react'

const MenuItem = ({mn}) => {
  return (
    <Link>{mn.name}</Link>
  )
}

export default MenuItem