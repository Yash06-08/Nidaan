import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { apiKey, action } = body;

    if (action === 'update_api_key') {
      if (!apiKey || typeof apiKey !== 'string') {
        return NextResponse.json(
          { error: 'API key is required' },
          { status: 400 }
        );
      }

      // In a production environment, you would want to handle this more securely
      // For now, we'll just validate the format and provide feedback
      const isValidFormat = apiKey.startsWith('AIzaSy') && apiKey.length > 20;
      
      if (!isValidFormat) {
        return NextResponse.json(
          { error: 'Invalid API key format' },
          { status: 400 }
        );
      }

      // In production, you would update the environment variable securely
      // For now, we'll just return success
      return NextResponse.json({
        success: true,
        message: 'API key format is valid. Please add it to your .env.local file as GEMINI_API_KEY=your_key_here and restart the application.'
      });
    }

    return NextResponse.json(
      { error: 'Invalid action' },
      { status: 400 }
    );
  } catch (error) {
    console.error('Settings API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function GET() {
  const hasApiKey = !!process.env.GEMINI_API_KEY;
  const isValidKey = process.env.GEMINI_API_KEY && 
                     process.env.GEMINI_API_KEY !== 'your_gemini_api_key_here' && 
                     process.env.GEMINI_API_KEY !== 'AIzaSyDummyApiKeyReplaceMeWithActualKey1234567890';

  return NextResponse.json({
    apiKeyConfigured: hasApiKey,
    apiKeyValid: isValidKey,
    instructions: hasApiKey ? 'API key is configured' : 'No API key found. Add GEMINI_API_KEY to your .env.local file.'
  });
}
