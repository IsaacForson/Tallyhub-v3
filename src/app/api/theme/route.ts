// TallyHub v3.0 - Theme API Route
// Handles theme changes server-side using cookies

import { cookies } from 'next/headers';
import { NextRequest, NextResponse } from 'next/server';
import { themes, defaultTheme } from '@/lib/themes';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const theme = formData.get('theme') as string;

    // Validate theme
    const isValidTheme = themes.some(t => t.id === theme);
    const selectedTheme = isValidTheme ? theme : defaultTheme;

    // Set theme cookie (1 year expiry)
    const cookieStore = await cookies();
    cookieStore.set('tallyhub-theme', selectedTheme, {
      path: '/',
      maxAge: 60 * 60 * 24 * 365, // 1 year
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
    });

    // Get the referer to redirect back
    const referer = request.headers.get('referer') || '/';
    
    return NextResponse.redirect(referer, { status: 303 });
  } catch (error) {
    console.error('Theme API error:', error);
    return NextResponse.json(
      { error: 'Failed to update theme' },
      { status: 500 }
    );
  }
}

export async function GET() {
  const cookieStore = await cookies();
  const theme = cookieStore.get('tallyhub-theme')?.value || defaultTheme;
  
  return NextResponse.json({ theme });
}
