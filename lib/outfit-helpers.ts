export interface OutfitValidationResult {
    valid: boolean;
    missingItemTypes?: string[];
    duplicates?: string[];
    error?: string;
}

const REQUIRED_TYPES = ['top', 'bottom', 'shoes'] as const;
const ITEM_TYPES = ['top', 'bottom', 'shoes', 'dress'] as const;

export function validateOutfitItems(itemIds: string[]): OutfitValidationResult {
    const missing = [];
    const duplicates = new Set<string>();
    
    for (const itemType of REQUIRED_TYPES) {
        if (!itemIds.includes(itemType)) {
            missing.push(itemType);
        }
    }
    
    return {
        valid: missing.length === 0,
        missingItemTypes: missing,
        duplicates: Array.from(duplicates),
        error: missing.length > 0 ? `Missing: ${missing.join(', ')}` : undefined
    };
}
