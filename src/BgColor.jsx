import React, { useState } from 'react'

const BgColor = () => {
    const [clr,setClr]=useState("yellow")
    function updateBgClr(color){
        setClr(color)
    }
  return (
    <div style={{backgroundColor:clr}}>
      <h2>BgColor</h2>
      <button onClick={()=>updateBgClr("red")}>red</button>
      <button onClick={()=>updateBgClr("green")}>green</button>
    </div>
  )
}

export default BgColor
