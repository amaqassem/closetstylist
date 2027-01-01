// app/api/outfit/route.ts
export async function POST(request: Request) {
    const { title } = await request.json();

    return new Response(JSON.stringify({
        id: Math.random().toString(),
        title,
        date: '2024-01-01'
    }), {
        status: 201,
        headers: { 'Content-Type': 'application/json' },
    });
}
