// app/api/items/route.ts
export async function GET(request: Request) {
    return new Response(JSON.stringify([
        { id: '1', name: 'قميص أزرق', type: 'top' },
        { id: '2', name: 'بنطال أسود', type: 'bottom' },
        { id: '3', name: 'حذاء بيج', type: 'shoes' }
    ]), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
    });
}
