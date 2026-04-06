
'use client'

import { initialItems } from '@/utils/utils'
import React, { useMemo, useState } from 'react'

const Home = () => {
    const [count, setCount] = useState(0);
    const [items] = useState(initialItems);

    const selectedItem = useMemo(() => {
        console.log("Finding selected item...");
        return items.find((ele) => ele.isSelected);
    }, [items]);
    // const selectedItem = items.find((ele) => ele.isSelected);
    console.log(count);

    const handleCLick = () => {
        setCount(count + 1) 
        console.log(count);
        
    }

    return (
        <div>
            <h1>Count: {count}</h1>
            <h1>
                {/* Selected Item: {selectedItem} */}
                Selected Item: {selectedItem ? selectedItem.id : "None"}
            </h1>

            <button onClick={handleCLick}>
                Increment
            </button>
        </div>
    )
}

export default Home