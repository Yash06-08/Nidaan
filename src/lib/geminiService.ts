import { GoogleGenerativeAI } from '@google/generative-ai';
import { whoGuidelines, DiseaseGuideline } from './whoGuidelines';

// Initialize Gemini AI
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

export interface GeminiDiagnosisRequest {
  symptoms: string[];
  rawSymptomText?: string; // Raw user input for NLP processing
  followUpAnswers?: Array<{
    question: string;
    answer: string | boolean;
  }>;
  patientInfo?: {
    age?: number;
    gender?: string;
    location?: string;
    duration?: number;
  };
}

export interface GeminiNLPResponse {
  extractedSymptoms: string[];
  processedSymptoms: string[];
  confidence: number;
  reasoning: string;
}

export interface GeminiDiseaseResult {
  disease: string;
  confidence: number;
  probability: number;
  reasoning: string;
  severity: 'mild' | 'moderate' | 'severe';
  whoGuidelines: {
    treatment: string[];
    prevention: string[];
    complications: string[];
    emergencyIndicators: string[];
  };
}

export interface GeminiDiagnosisResponse {
  primaryDiagnosis: GeminiDiseaseResult;
  differentialDiagnoses: GeminiDiseaseResult[];
  totalConfidence: number;
  recommendations: {
    immediate: string[];
    followUp: string[];
    prevention: string[];
  };
  emergencyRequired: boolean;
  emergencyReason?: string;
}

export class GeminiDiagnosisService {
  private model;

  constructor() {
    this.model = genAI.getGenerativeModel({ model: 'gemini-1.5-pro' });
  }

  /**
   * Process raw symptom text using Gemini NLP to extract and standardize symptoms
   */
  async processSymptomText(rawText: string): Promise<GeminiNLPResponse> {
    try {
      const prompt = `
You are a medical NLP assistant. Process the following symptom description and extract standardized medical symptoms.

USER INPUT: "${rawText}"

AVAILABLE SYMPTOMS TO MATCH:
${this.buildSymptomsList()}

INSTRUCTIONS:
1. Extract all symptoms mentioned in the user's text
2. Map them to standardized medical terms from the available symptoms
3. Include severity indicators (mild, moderate, severe) if mentioned
4. Consider colloquial terms and map them appropriately
5. Provide confidence in your extraction

REQUIRED OUTPUT FORMAT (JSON):
{
  "extractedSymptoms": ["symptom1", "symptom2", "symptom3"],
  "processedSymptoms": ["standardized_symptom1", "standardized_symptom2"],
  "confidence": 85,
  "reasoning": "Explanation of symptom extraction and mapping"
}

EXAMPLES:
- "I have a runny nose and keep sneezing" → ["runny_nose", "sneezing"]
- "My head hurts and I feel hot" → ["headache", "fever"] 
- "Stomach pain and loose motions" → ["abdominal_pain", "diarrhea"]
- "Cough and cold for 2 days" → ["cough", "runny_nose", "common_cold_symptoms"]

Return only valid JSON without markdown formatting.
`;

      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      
      return this.parseNLPResponse(text);
    } catch (error) {
      console.error('Gemini NLP processing error:', error);
      // Fallback to basic processing
      return {
        extractedSymptoms: rawText.split(/[,;]+/).map(s => s.trim()).filter(s => s.length > 0),
        processedSymptoms: rawText.split(/[,;]+/).map(s => s.trim().toLowerCase().replace(/\s+/g, '_')).filter(s => s.length > 0),
        confidence: 30,
        reasoning: 'NLP processing failed, using basic text splitting'
      };
    }
  }

  /**
   * Generate diagnosis using Gemini AI with WHO guidelines integration
   * Now includes NLP symptom processing as primary method
   */
  async generateDiagnosis(request: GeminiDiagnosisRequest): Promise<GeminiDiagnosisResponse> {
    try {
      // Step 1: Process raw symptom text if provided (NLP prioritized)
      let processedSymptoms = request.symptoms;
      let nlpConfidence = 100;
      
      if (request.rawSymptomText) {
        console.log('Using Gemini NLP for symptom processing:', request.rawSymptomText);
        const nlpResult = await this.processSymptomText(request.rawSymptomText);
        processedSymptoms = nlpResult.processedSymptoms.length > 0 ? nlpResult.processedSymptoms : request.symptoms;
        nlpConfidence = nlpResult.confidence;
        console.log('NLP processed symptoms:', processedSymptoms, 'Confidence:', nlpConfidence);
      }
      
      // Step 2: Generate diagnosis with processed symptoms
      const enhancedRequest = {
        ...request,
        symptoms: processedSymptoms
      };
      
      const prompt = this.buildDiagnosisPrompt(enhancedRequest);
      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      
      const diagnosis = this.parseDiagnosisResponse(text);
      
      // Step 3: Apply severity corrections for mild conditions
      diagnosis.primaryDiagnosis = this.applySeverityCorrections(diagnosis.primaryDiagnosis, request.patientInfo?.duration);
      diagnosis.differentialDiagnoses = diagnosis.differentialDiagnoses.map(dd => 
        this.applySeverityCorrections(dd, request.patientInfo?.duration)
      );
      
      // Adjust total confidence based on NLP confidence
      diagnosis.totalConfidence = Math.round((diagnosis.totalConfidence * nlpConfidence) / 100);
      
      return diagnosis;
    } catch (error) {
      console.error('Gemini diagnosis error:', error);
      throw new Error('Failed to generate diagnosis with Gemini AI');
    }
  }

  /**
   * Build comprehensive prompt for Gemini AI
   */
  private buildDiagnosisPrompt(request: GeminiDiagnosisRequest): string {
    const { symptoms, followUpAnswers, patientInfo } = request;
    
    // Include WHO guidelines context
    const whoContext = this.buildWHOContext();
    
    const prompt = `
You are a medical AI assistant trained on WHO guidelines and clinical protocols. Analyze the following patient symptoms and provide a comprehensive diagnosis with confidence scores.

WHO GUIDELINES CONTEXT:
${whoContext}

PATIENT INFORMATION:
- Symptoms: ${symptoms.join(', ')}
- Age: ${patientInfo?.age || 'Not specified'}
- Gender: ${patientInfo?.gender || 'Not specified'}
- Location: ${patientInfo?.location || 'Not specified'}
- Symptom Duration: ${patientInfo?.duration || 'Not specified'} days

${followUpAnswers && followUpAnswers.length > 0 ? `
FOLLOW-UP ANSWERS:
${followUpAnswers.map(qa => `Q: ${qa.question}\nA: ${qa.answer}`).join('\n\n')}
` : ''}

REQUIRED OUTPUT FORMAT (JSON):
{
  "primaryDiagnosis": {
    "disease": "Disease name",
    "confidence": 85,
    "probability": 75,
    "reasoning": "Detailed reasoning based on symptoms and WHO guidelines",
    "severity": "mild|moderate|severe",
    "whoGuidelines": {
      "treatment": ["treatment1", "treatment2"],
      "prevention": ["prevention1", "prevention2"],
      "complications": ["complication1", "complication2"],
      "emergencyIndicators": ["indicator1", "indicator2"]
    }
  },
  "differentialDiagnoses": [
    {
      "disease": "Alternative disease",
      "confidence": 60,
      "probability": 45,
      "reasoning": "Why this is considered",
      "severity": "mild|moderate|severe",
      "whoGuidelines": {
        "treatment": ["treatment1"],
        "prevention": ["prevention1"],
        "complications": ["complication1"],
        "emergencyIndicators": ["indicator1"]
      }
    }
  ],
  "totalConfidence": 85,
  "recommendations": {
    "immediate": ["immediate action1", "immediate action2"],
    "followUp": ["follow up action1", "follow up action2"],
    "prevention": ["prevention measure1", "prevention measure2"]
  },
  "emergencyRequired": false,
  "emergencyReason": "Reason if emergency required"
}

INSTRUCTIONS:
1. Base diagnosis on WHO clinical guidelines provided above
2. Provide confidence scores (0-100) representing diagnostic certainty
3. Provide probability scores (0-100) representing likelihood of each disease
4. Consider symptom patterns, severity, and duration
5. Include 1-3 differential diagnoses with lower confidence scores
6. Ensure total confidence reflects overall diagnostic certainty
7. Recommend emergency care if severe symptoms present
8. Use evidence-based treatment recommendations from WHO guidelines
9. Be conservative with high confidence scores unless symptoms clearly match
10. Consider geographic and demographic factors if provided

SPECIAL SEVERITY RULES:
- For common cold, seasonal fever, and hay fever: Use "mild" or "moderate" severity only
- If symptoms duration < 3 days for these conditions, strongly favor "mild" severity
- Only assign "severe" to these conditions if symptoms persist >14 days or emergency indicators present
- Always include disclaimers for self-limiting conditions about seeking help if symptoms persist

DISEASE SEVERITY GUIDELINES:
MILD CONDITIONS (should rarely be severe):
- Common Cold, Seasonal Fever, Hay Fever, Minor Respiratory Infections
- These should be "mild" if duration < 7 days, "moderate" if 7-14 days, "severe" only if >14 days with complications

MODERATE CONDITIONS (can be severe with complications):
- Gastroenteritis, Skin Infections, Mild Food Poisoning

SERIOUS CONDITIONS (can be severe):
- Malaria, Dengue, Typhoid, Tuberculosis, Hepatitis, Cholera, Chikungunya

IMPORTANT: Return only valid JSON without any markdown formatting or additional text.
`;

    return prompt;
  }

  /**
   * Build comprehensive symptoms list for NLP processing
   */
  private buildSymptomsList(): string {
    const diseases = Object.values(whoGuidelines);
    const allSymptoms = new Set<string>();
    
    diseases.forEach(disease => {
      disease.symptoms.forEach(symptom => {
        allSymptoms.add(symptom.symptom);
      });
    });
    
    return Array.from(allSymptoms).sort().join(', ');
  }

  /**
   * Parse NLP response from Gemini
   */
  private parseNLPResponse(text: string): GeminiNLPResponse {
    try {
      const cleanedText = text.replace(/```json\s?/g, '').replace(/```\s?/g, '').trim();
      const parsed = JSON.parse(cleanedText);
      
      return {
        extractedSymptoms: parsed.extractedSymptoms || [],
        processedSymptoms: parsed.processedSymptoms || [],
        confidence: Math.min(100, Math.max(0, parsed.confidence || 50)),
        reasoning: parsed.reasoning || 'No reasoning provided'
      };
    } catch (error) {
      console.error('Failed to parse NLP response:', error);
      return {
        extractedSymptoms: [],
        processedSymptoms: [],
        confidence: 0,
        reasoning: 'Failed to parse NLP response'
      };
    }
  }

  /**
   * Build WHO guidelines context for the prompt
   */
  private buildWHOContext(): string {
    const diseases = Object.values(whoGuidelines);
    
    return diseases.map(disease => `
DISEASE: ${disease.disease} (${disease.icd10Code})
CATEGORY: ${disease.category}
PRIMARY SYMPTOMS: ${disease.diagnosticCriteria.primary.join(', ')}
SECONDARY SYMPTOMS: ${disease.diagnosticCriteria.secondary.join(', ')}
EXCLUSION CRITERIA: ${disease.diagnosticCriteria.exclusion.join(', ')}
SEVERITY THRESHOLDS: Mild(${disease.severityAssessment.mild.threshold}), Moderate(${disease.severityAssessment.moderate.threshold}), Severe(${disease.severityAssessment.severe.threshold})
TREATMENTS: 
- Mild: ${disease.treatment.mild.join(', ')}
- Moderate: ${disease.treatment.moderate.join(', ')}
- Severe: ${disease.treatment.severe.join(', ')}
PREVENTION: ${disease.prevention.join(', ')}
COMPLICATIONS: ${disease.complications.join(', ')}
EMERGENCY INDICATORS: ${disease.emergencyIndicators.join(', ')}
`).join('\n---\n');
  }

  /**
   * Parse Gemini response into structured format
   */
  private parseDiagnosisResponse(text: string): GeminiDiagnosisResponse {
    try {
      // Clean the response text
      const cleanedText = text.replace(/```json\s?/g, '').replace(/```\s?/g, '').trim();
      const parsed = JSON.parse(cleanedText);
      
      // Validate and ensure required fields
      return {
        primaryDiagnosis: {
          disease: parsed.primaryDiagnosis?.disease || 'Unknown',
          confidence: Math.min(100, Math.max(0, parsed.primaryDiagnosis?.confidence || 50)),
          probability: Math.min(100, Math.max(0, parsed.primaryDiagnosis?.probability || 40)),
          reasoning: parsed.primaryDiagnosis?.reasoning || 'No reasoning provided',
          severity: this.validateSeverity(parsed.primaryDiagnosis?.severity),
          whoGuidelines: {
            treatment: parsed.primaryDiagnosis?.whoGuidelines?.treatment || [],
            prevention: parsed.primaryDiagnosis?.whoGuidelines?.prevention || [],
            complications: parsed.primaryDiagnosis?.whoGuidelines?.complications || [],
            emergencyIndicators: parsed.primaryDiagnosis?.whoGuidelines?.emergencyIndicators || []
          }
        },
        differentialDiagnoses: (parsed.differentialDiagnoses || []).map((dd: any) => ({
          disease: dd.disease || 'Unknown',
          confidence: Math.min(100, Math.max(0, dd.confidence || 30)),
          probability: Math.min(100, Math.max(0, dd.probability || 25)),
          reasoning: dd.reasoning || 'No reasoning provided',
          severity: this.validateSeverity(dd.severity),
          whoGuidelines: {
            treatment: dd.whoGuidelines?.treatment || [],
            prevention: dd.whoGuidelines?.prevention || [],
            complications: dd.whoGuidelines?.complications || [],
            emergencyIndicators: dd.whoGuidelines?.emergencyIndicators || []
          }
        })),
        totalConfidence: Math.min(100, Math.max(0, parsed.totalConfidence || 50)),
        recommendations: {
          immediate: parsed.recommendations?.immediate || [],
          followUp: parsed.recommendations?.followUp || [],
          prevention: parsed.recommendations?.prevention || []
        },
        emergencyRequired: Boolean(parsed.emergencyRequired),
        emergencyReason: parsed.emergencyReason || undefined
      };
    } catch (error) {
      console.error('Failed to parse Gemini response:', error);
      console.error('Raw response:', text);
      
      // Return fallback response
      return this.getFallbackResponse();
    }
  }

  /**
   * Validate severity level
   */
  private validateSeverity(severity: any): 'mild' | 'moderate' | 'severe' {
    const validSeverities = ['mild', 'moderate', 'severe'];
    return validSeverities.includes(severity) ? severity : 'moderate';
  }

  /**
   * Apply severity corrections for mild conditions
   */
  private applySeverityCorrections(diseaseResult: GeminiDiseaseResult, duration?: number): GeminiDiseaseResult {
    const disease = diseaseResult.disease.toLowerCase();
    const isMildCondition = disease.includes('common_cold') || disease.includes('cold') || 
                           disease.includes('seasonal_fever') || disease.includes('hay_fever') ||
                           disease.includes('minor') || disease.includes('mild');
    
    if (isMildCondition) {
      // Apply duration-based severity for mild conditions
      let correctedSeverity: 'mild' | 'moderate' | 'severe' = 'mild';
      
      if (duration) {
        if (duration < 3) {
          correctedSeverity = 'mild';
        } else if (duration < 7) {
          correctedSeverity = 'mild';
        } else if (duration < 14) {
          correctedSeverity = 'moderate';
        } else {
          correctedSeverity = 'moderate'; // Even chronic mild conditions shouldn't be severe
        }
      } else {
        // Default to mild for self-limiting conditions
        correctedSeverity = diseaseResult.severity === 'severe' ? 'moderate' : diseaseResult.severity;
      }
      
      return {
        ...diseaseResult,
        severity: correctedSeverity,
        reasoning: diseaseResult.reasoning + (diseaseResult.severity === 'severe' ? 
          ' [Severity adjusted: Self-limiting condition corrected from severe to moderate]' : '')
      };
    }
    
    return diseaseResult;
  }

  /**
   * Fallback response when parsing fails
   */
  private getFallbackResponse(): GeminiDiagnosisResponse {
    return {
      primaryDiagnosis: {
        disease: 'Unable to determine',
        confidence: 30,
        probability: 25,
        reasoning: 'AI analysis failed, please consult a healthcare professional',
        severity: 'moderate',
        whoGuidelines: {
          treatment: ['Consult healthcare professional'],
          prevention: ['Maintain good hygiene'],
          complications: ['Delayed diagnosis'],
          emergencyIndicators: ['Worsening symptoms']
        }
      },
      differentialDiagnoses: [],
      totalConfidence: 30,
      recommendations: {
        immediate: ['Consult healthcare professional'],
        followUp: ['Monitor symptoms'],
        prevention: ['Maintain good hygiene']
      },
      emergencyRequired: false
    };
  }

  /**
   * Generate follow-up questions based on symptoms
   */
  async generateFollowUpQuestions(symptoms: string[]): Promise<string[]> {
    try {
      const prompt = `
Based on these symptoms: ${symptoms.join(', ')}

Generate 3-5 relevant follow-up questions that would help narrow down the diagnosis. Questions should be:
1. Yes/No format when possible
2. Medically relevant
3. Help differentiate between common conditions
4. Consider WHO diagnostic criteria

Return as JSON array of strings:
["Question 1?", "Question 2?", "Question 3?"]
`;

      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      
      const cleanedText = text.replace(/```json\s?/g, '').replace(/```\s?/g, '').trim();
      const questions = JSON.parse(cleanedText);
      
      return Array.isArray(questions) ? questions : [];
    } catch (error) {
      console.error('Failed to generate follow-up questions:', error);
      return [
        'Have you had fever in the last 24 hours?',
        'Are you experiencing any difficulty breathing?',
        'Have you traveled recently or been in contact with someone who is ill?'
      ];
    }
  }
}

// Export singleton instance
export const geminiService = new GeminiDiagnosisService();
