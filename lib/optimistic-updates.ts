// lib/optimistic-updates.ts
export function useOptimisticUpdate<T>(stateKey: string, initialState: T) {
    const [optimisticState, setOptimisticState] = useState(initialState);
    
    const commitUpdate = (updatedState: Partial<T>) => {
        setOptimisticState(prev => ({ ...prev, ...updatedState }));
    };

    const rollback = () => {
        setOptimisticState(initialState);
    };

    return { optimisticState, commitUpdate, rollback };
}
