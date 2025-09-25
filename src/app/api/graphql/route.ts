import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    console.log('Proxy received request:', JSON.stringify(body, null, 2));

    const response = await fetch('https://horizon-api.www.matalan.co.uk/graphql', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });

    console.log('Matalan API response status:', response.status);

    const data = await response.json();
    console.log('Matalan API response data:', JSON.stringify(data, null, 2));

    return NextResponse.json(data);
  } catch (error) {
    console.error('GraphQL proxy error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch from Matalan API' },
      { status: 500 }
    );
  }
}
