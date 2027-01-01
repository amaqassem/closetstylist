export const MODEL_URL = process.env.OLLAMA_BASE_URL || 'http://localhost:11434';
export const MODEL_NAME = process.env.OLLAMA_MODEL || 'qwen3.5:4b';

interface ModelConfig {
    baseURL: string;
    model: string;
    temperature?: number;
}

export function createClient(config?: Partial<ModelConfig>): ModelConfig {
    return {
        baseURL: config?.baseURL || MODEL_URL,
        model: config?.model || MODEL_NAME,
        temperature: 0.7
    };
}
