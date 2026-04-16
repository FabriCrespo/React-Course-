import { useState } from "react";


export const useCounter = (initialValue: number) => {
    const [counter, setCounter] = useState(initialValue);

    const handleAdd = () => {
        setCounter(counter + 1);
    };

    const handleSub = () => {
        setCounter(counter - 1);
    };

    const handleReset = () => {
        setCounter(initialValue);
    };
  
    return {
        // Properties o Values 
        counter,

        // Methods o Actions
        handleAdd,
        handleSub,
        handleReset
    }
}
