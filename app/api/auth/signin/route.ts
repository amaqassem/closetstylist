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

// app/api/rate-outfit/route.ts
export async function POST(request: Request) {
    const { rating, feedback } = await request.json();

    return new Response(JSON.stringify({
        message: 'Rating saved',
        avgRating: 4.2
    }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
    });
}
