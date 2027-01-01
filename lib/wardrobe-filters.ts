// Wardrobe filter types
export interface WardrobeFilter {
    type: 'all' | 'top' | 'bottom' | 'shoes' | 'dress';
    color?: string;
    category?: string;
    material?: string;
    styleTags?: string[];
    season?: string;
    occasion?: string;
}

export interface FilterOptions {
    types: ['top', 'bottom', 'shoes', 'dress'];
    colors: string[];
    categories: string[];
    materials: string[];
    seasons: string[];
    occasions: string[];
    styleTags: string[];
}

export const DEFAULT_FILTERS: FilterOptions = {
    types: ['top', 'bottom', 'shoes', 'dress'],
    colors: ['black', 'white', 'gray', 'red', 'blue', 'green', 'yellow', 
             'orange', 'purple', 'pink', 'brown', 'beige', 'navy', 'olive', 'maroon'],
    categories: ['shirt', 'pants', 'skirt', 'dress', 'jacket', 'sweater', 'tshirt', 'jeans'],
    materials: ['cotton', 'wool', 'denim', 'polyester', 'linen', 'silk', 'leather', 'knit'],
    seasons: ['Spring', 'Summer', 'Autumn', 'Winter'],
    occasions: ['Casual', 'Formal', 'Sport', 'Party']
};