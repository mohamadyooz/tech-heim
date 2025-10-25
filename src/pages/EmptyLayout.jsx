import React from 'react'
import PropTypes from 'prop-types'
import '../assets/css/emptylayout.css'

function EmptyLayout({children}) {
  return (
    <div className=''>{children}</div>
  )
}

EmptyLayout.propTypes = {
  children: PropTypes.node,
}

export default EmptyLayout