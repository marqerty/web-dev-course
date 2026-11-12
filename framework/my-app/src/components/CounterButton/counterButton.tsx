import { useState } from "react";

export const CounterButton = () => {
    const [count, setCount] = useState<number>(0);
    let my_count = 0
    
    let inMyCount = () => {
        my_count += 1
        console.log(my_count)
    }

    return <button
          type="button"
          className="counter"
          onClick={inMyCount}
        >
          Count is {count}
        </button>
}