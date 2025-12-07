import React from 'react'

function layout( {children, left, right} ) {
    const isLeftSidebar= true
  return (
    <div>
      { children }
      { left }
      { right }

      {/* {isLeftSidebar ? left : right} */}
    </div>
  )
}

export default layout
