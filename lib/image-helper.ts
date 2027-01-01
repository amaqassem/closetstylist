// lib/image-helper.ts
import sharp from 'sharp';

interface ImageFile {
    file: File;
    processed: Promise<any>;
}

export async function handleImageUpload(
    file: File,
    userId: string
): Promise<ImageFile> {
    try {
        // Convert file to Uint8Array for processing
        const arrayBuffer = await file.arrayBuffer();
        const buffer = Buffer.from(arrayBuffer);
        
        // Remove background if needed
        const processedImage = await processBackground(buffer);
        
        return {
            file,
            processed: Promise.resolve(processedImage)
        };
    } catch (error) {
        console.error('Image processing error:', error);
        throw error;
    }
}

function processBackground(buffer: Buffer): Buffer {
    // In production, use @imgly/background-removal-node
    return buffer;
}