# Nidaan - Healthcare for Rural Odisha

A comprehensive, mobile-first Progressive Web App (PWA) designed to provide preventive healthcare services for rural communities in Odisha, India. Nidaan offers WHO-compliant medical diagnosis, comprehensive vaccination tracking, location-based health alerts, and complete multilingual support with voice recognition.

## 🌟 Key Features

### 🩺 **AI-Powered Medical Diagnosis**
- **Advanced AI Integration**: Intelligent diagnosis system with WHO guidelines
- **Confidence & Probability Scores**: AI-generated confidence and disease probability ratings
- **Evidence-Based Reasoning**: Detailed AI explanations for diagnosis decisions
- **WHO Guidelines Integration**: Medical diagnosis based on WHO disease guidelines
- **Symptom Analysis**: Advanced symptom matching with confidence scoring
- **Voice Input**: Multi-language speech recognition (Hindi, English, Odia)
- **Severity Assessment**: Intelligent severity classification (Mild/Moderate/Severe)
- **Follow-up Questions**: Mandatory illness duration assessment
- **Location-Aware**: Disease detection based on pincode and regional patterns
- **Professional Recommendations**: Clear guidance on when to seek medical help
- **Fallback System**: Automatic fallback to local diagnosis engine if AI unavailable

### 💉 **Comprehensive Vaccination System**
- **WHO-Compliant Schedule**: Complete vaccination tracking from birth to adult
- **Indian Immunization Schedule**: Follows National Immunization Schedule (NIS)
- **Family Management**: Multi-member vaccination tracking
- **Smart Reminders**: Overdue and upcoming vaccine notifications
- **Center Locator**: Pincode-based vaccination center finder
- **Progress Tracking**: Completion rates and WHO compliance monitoring

### 🚨 **Location-Based Health Alerts**
- **Real-time Alerts**: Disease outbreak notifications by pincode
- **Seasonal Awareness**: Weather and season-based health warnings
- **Endemic Disease Tracking**: Region-specific disease monitoring
- **Prevention Tips**: Localized health recommendations
- **Risk Assessment**: Community health risk evaluation

### 🌐 **Multilingual Support**
- **Primary Languages**: English, Hindi (हिंदी), Odia (ଓଡ଼ିଆ)
- **Tribal Languages**: Sambalpuri (ସମ୍ବଲପୁରୀ)
- **Complete Translation**: All content including medical results
- **Voice Recognition**: Speech-to-text in all supported languages
- **Cultural Adaptation**: Locally appropriate medical terminology

## 🏗️ Technology Stack

### **Frontend Architecture**
- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript for type safety
- **Styling**: Tailwind CSS with dark mode support
- **Animations**: Framer Motion for smooth interactions
- **Icons**: Lucide React icon library
- **PWA**: Next-PWA for offline capabilities
- **Voice**: Web Speech API with custom React hooks

### **Backend Architecture**
- **API Routes**: Next.js API routes for serverless functions
- **AI Integration**: Advanced AI system for intelligent medical diagnosis
- **Data Management**: TypeScript interfaces and mock data structures
- **Medical Engine**: Custom diagnosis engine with WHO guidelines
- **Location Services**: Pincode-based data mapping
- **State Management**: React Context API (Language, Theme)

### **Data Sources**
- **WHO Guidelines**: World Health Organization disease protocols
- **Indian Health Data**: National Immunization Schedule, state-wise diseases
- **Medical Databases**: Symptom mappings, disease classifications
- **Location Data**: Indian pincode to district/state mapping

## 🧠 Medical Diagnosis System

### **Core Features**
- **Symptom Analysis**: Voice and text input for symptom reporting
- **AI-Powered Diagnosis**: Intelligent disease matching with confidence scoring
- **Severity Assessment**: Automatic classification (Mild/Moderate/Severe)
- **Location-Aware**: Regional disease pattern recognition
- **WHO Compliance**: Evidence-based medical recommendations

## 💉 Vaccination System

### **Key Features**
- **Family Tracking**: Multi-member vaccination schedules
- **Due Date Reminders**: Automatic notifications for upcoming vaccines
- **Center Locator**: Find nearby vaccination centers by pincode
- **ASHA Worker Contact**: Direct connection to local health workers
- **WHO Schedule**: Compliant with international vaccination guidelines

## 🚨 Health Alert System

### **Alert Features**
- **Outbreak Notifications**: Real-time disease outbreak alerts
- **Severity Levels**: Low, moderate, and high-risk classifications
- **Prevention Tips**: Actionable health recommendations
- **Emergency Contacts**: Quick access to health services
- **Location-Based**: Pincode-specific health information

## 🔧 API Endpoints

- **`/api/intelligent-diagnosis`** - AI-powered medical diagnosis
- **`/api/vaccines`** - Vaccination schedules and reminders
- **`/api/alerts`** - Health outbreak notifications
- **`/api/location-alerts`** - Location-based health alerts
- **`/api/settings`** - Application configuration

## 🎯 Key Features

### **Voice Recognition**
- Multi-language speech recognition (Hindi, English, Odia, Sambalpuri)
- Real-time symptom input via voice
- Browser-based speech processing

### **Family Health Management**
- Multi-member vaccination tracking
- Shared health profiles
- Emergency contact management

### **Offline Support**
- Progressive Web App (PWA) capabilities
- Core features available offline
- Mobile-optimized interface

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd nidaan-healthcare
```

2. Install dependencies:
```bash
npm install
```

3. Add AI API key to `.env.local` file:
```bash
AI_API_KEY=your_api_key_here
```
Configure your AI service API key for enhanced diagnosis features

4. Start the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

### Building for Production

```bash
npm run build
npm start
```

## 📱 PWA Installation

The app can be installed as a PWA on mobile devices:

1. Open the app in your mobile browser
2. Look for "Add to Home Screen" option
3. Tap to install the app
4. The app will work offline for core features

## 🎨 Design Principles

- **Mobile-First**: Optimized for smartphone use
- **Voice-First**: Accessible for low-literacy users
- **Offline-First**: Core features work without internet
- **WHO-Compliant**: Evidence-based medical information

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly (medical accuracy is critical)
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🤖 AI Integration

For detailed information about AI integration, probability scoring, and advanced features, see the setup documentation.

## 🙏 Acknowledgments

- AI technology providers for intelligent diagnosis capabilities
- World Health Organization for medical guidelines
- Indian Ministry of Health for vaccination schedules
- Odisha State Government for healthcare data
- ASHA workers for community health insights
- Local communities for feedback and testing

## 📞 Support

For support and questions, please create an issue in this repository.

---

**Nidaan** - Your Comprehensive Health Companion for Rural India 🏥💚

*Powered by WHO Guidelines | WHO-Compliant Vaccination Tracking | AI-Driven Medical Diagnosis*# Nidaan
