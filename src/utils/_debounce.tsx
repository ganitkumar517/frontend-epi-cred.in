import { useState, useEffect } from "react";

interface UseDebounceProps {
    inputValue: string;
    delay: number;
}

export default function useDebounce({ inputValue, delay }: UseDebounceProps) {
    const [debounceValue, setDebounceValue] = useState<string>(inputValue);

    useEffect(() => {
        const id = setTimeout(() => {
            setDebounceValue(inputValue);
        }, delay);

        return () => clearTimeout(id);
    }, [inputValue, delay]);

    return debounceValue;
}
