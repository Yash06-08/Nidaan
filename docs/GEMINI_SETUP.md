# Gemini AI Integration Setup

This application now includes advanced AI-powered medical diagnosis using Google's Gemini AI, integrated with WHO guidelines for enhanced accuracy and evidence-based recommendations.

## Features

- **AI-Powered Diagnosis**: Advanced symptom analysis using Gemini Pro
- **Confidence & Probability Scores**: Get both diagnostic confidence and disease probability
- **WHO Guidelines Integration**: Evidence-based recommendations following WHO protocols
- **Enhanced Reasoning**: Detailed AI explanations for diagnosis decisions
- **Fallback System**: Automatic fallback to local diagnosis engine if Gemini is unavailable

## Setup Instructions

### 1. Get Gemini API Key

1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy the generated API key

### 2. Configure Environment Variables

Create a `.env` file in your project root:

```bash
# Gemini AI API Configuration
GEMINI_API_KEY=your_actual_gemini_api_key_here

# Optional: Custom Gemini API URL (uses default if not specified)
GEMINI_API_URL=https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Application

```bash
npm run dev
```

## How It Works

### 1. Symptom Analysis
When you enter symptoms, the system:
- Sends symptoms and patient info to Gemini AI
- Includes WHO guidelines as context
- Requests structured diagnosis with confidence scores

### 2. AI Response Processing
Gemini AI returns:
- Primary diagnosis with probability score
- Differential diagnoses with confidence levels
- Evidence-based reasoning
- WHO-compliant treatment recommendations

### 3. Fallback System
If Gemini AI is unavailable:
- Automatically falls back to local diagnosis engine
- Maintains full functionality
- No disruption to user experience

## API Response Format

The enhanced diagnosis includes:

```json
{
  "primaryDiagnosis": {
    "disease": "malaria",
    "confidence": 85,
    "probability": 78,
    "reasoning": "Patient presents with classic triad of fever, chills, and sweating...",
    "severity": "moderate"
  },
  "differentialDiagnoses": [
    {
      "disease": "dengue",
      "confidence": 65,
      "probability": 45,
      "reasoning": "Fever and headache present but lacks typical dengue markers..."
    }
  ],
  "geminiAnalysis": {
    "totalConfidence": 82,
    "aiReasoning": "Based on WHO diagnostic criteria...",
    "whoGuidelines": {
      "treatment": ["Artemisinin-based combination therapy"],
      "prevention": ["Use mosquito nets", "Eliminate standing water"],
      "complications": ["Cerebral malaria", "Severe anemia"],
      "emergencyIndicators": ["Confusion", "Seizures"]
    }
  }
}
```

## UI Enhancements

### Enhanced Results Display
- **AI-Powered Badge**: Shows when Gemini AI is used
- **Probability vs Confidence**: Displays probability scores from AI
- **AI Reasoning Section**: Shows detailed AI analysis
- **WHO Guidelines**: Integrated prevention and treatment advice

### Visual Indicators
- Blue "GEMINI AI" badge for AI-powered diagnoses
- Green "AI-POWERED" secondary badge
- Enhanced probability bars with AI-specific messaging
- Dedicated AI analysis section with reasoning

## Configuration Options

### Environment Variables

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| `GEMINI_API_KEY` | Yes | - | Your Gemini API key from Google AI Studio |
| `GEMINI_API_URL` | No | Google's default | Custom API endpoint if needed |

### Model Configuration

The system uses `gemini-pro` model with:
- Temperature: Default (balanced creativity/accuracy)
- Max tokens: Auto-managed
- Safety settings: Default (medical content appropriate)

## Troubleshooting

### Common Issues

1. **"Failed to generate diagnosis with Gemini AI"**
   - Check your API key is correct
   - Verify internet connection
   - Check API quota limits

2. **Diagnosis falls back to local engine**
   - API key not set or invalid
   - Gemini service temporarily unavailable
   - Network connectivity issues

3. **No AI reasoning displayed**
   - Gemini response parsing failed
   - Check console for parsing errors
   - Verify response format

### Debugging

Enable debug logging:
```bash
# Add to your .env file
DEBUG=gemini:*
```

Check the browser console and server logs for detailed error messages.

## API Limits and Pricing

- **Free Tier**: 60 requests per minute
- **Paid Tiers**: Higher limits available
- **Rate Limiting**: Automatic retry with exponential backoff
- **Fallback**: Local engine ensures continuous service

## Security Considerations

- API keys are server-side only (never exposed to client)
- Patient data is processed according to Google's privacy policies
- No persistent storage of medical data in Gemini
- WHO guidelines ensure medical accuracy

## Support

For issues related to:
- **Gemini API**: Check [Google AI documentation](https://ai.google.dev/docs)
- **WHO Guidelines**: Refer to official WHO resources
- **Application Issues**: Check the main README.md file

## Contributing

When contributing to Gemini integration:
1. Test both AI and fallback modes
2. Verify WHO guideline compliance
3. Ensure proper error handling
4. Update this documentation for new features
