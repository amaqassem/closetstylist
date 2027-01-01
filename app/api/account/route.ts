// app/api/account/route.ts
export async function POST(request: Request) {
    const body = await request.json();
    const { action } = body;

    return new Response(JSON.stringify({ 
        message: `${action} successful` 
    }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
    });
}
