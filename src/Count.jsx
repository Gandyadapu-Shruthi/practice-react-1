import React, { useState } from 'react'

function Count() {
    const [count, setCount] = useState(0) // 10
    function incre(){
        // alert("incre")
        setCount(count+1)
    }
    function decre(){
        setCount(count-1)
    }
    return (
        <div>
            <button onClick={decre} disabled={count === 0}>-</button>
            <h2>count :-- {count}</h2>
            <button onClick={incre} disabled={count === 10}>+</button>
        </div>
    )
}

export default Count
