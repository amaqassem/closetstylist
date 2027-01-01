// app/api/auth/signin/route.ts
export async function POST(request: Request) {
    const { email, password } = await request.json();

    if (!email || !password) {
        return new Response(JSON.stringify({ error: 'Email and password required' }), {
            status: 400,
            headers: { 'Content-Type': 'application/json' },
        });
    }

    // Simulate authentication
    return new Response(JSON.stringify({
        message: 'Authentication successful',
        user: {
            email: email,
            id: 'user-1'
        }
    }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
    });
}

// app/api/auth/logout/route.ts
export async function POST(request: Request) {
    return new Response(JSON.stringify({ message: 'Logged out successfully' }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
    });
}
