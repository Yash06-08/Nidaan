# Disease Severity Classification System

This document defines the updated severity classification system for medical conditions in the Nidaan healthcare application, with special attention to preventing over-classification of common, self-limiting conditions.

## 🎯 **Key Principles**

### **Self-Limiting Conditions**
- Common cold, seasonal fever, hay fever should rarely be classified as "severe"
- Short duration (<3 days) should favor "mild" classification
- Include disclaimers about when to seek professional help

### **Duration-Based Adjustments**
- **< 3 days**: Reduce severity score for viral conditions
- **3-7 days**: Normal progression for most viral conditions
- **7-14 days**: Slight concern increase
- **> 14 days**: More significant concern, especially for self-limiting conditions

## 📊 **Disease Categories by Typical Severity**

### **Mild-to-Moderate Conditions (Conservative Scoring)**
These conditions should rarely reach "severe" unless complications present:

#### **Common Cold** (`common_cold`)
- **Typical Duration**: 7-10 days
- **Mild Threshold**: ≤15 points
- **Moderate Threshold**: 16-30 points  
- **Severe Threshold**: ≥50 points (very rare)
- **Disclaimer**: "Common cold typically resolves in 7-10 days. Seek medical help if symptoms worsen or persist beyond 10 days."

#### **Seasonal Fever** (`seasonal_fever`)
- **Typical Duration**: 3-7 days
- **Mild Threshold**: ≤15 points
- **Moderate Threshold**: 16-30 points
- **Severe Threshold**: ≥45 points
- **Disclaimer**: "Seasonal fever typically resolves in 3-7 days. Seek medical help if symptoms worsen or persist beyond 7 days."

#### **Hay Fever** (`hay_fever`)
- **Typical Duration**: Seasonal/ongoing
- **Mild Threshold**: ≤10 points
- **Moderate Threshold**: 11-20 points
- **Severe Threshold**: ≥30 points
- **Disclaimer**: "Hay fever is manageable with proper treatment. Seek medical help if symptoms significantly impact daily activities."

### **Standard Severity Conditions**
These conditions use standard severity thresholds:

#### **Malaria** (`malaria`)
- **Mild Threshold**: ≤20 points
- **Moderate Threshold**: 21-35 points
- **Severe Threshold**: ≥36 points
- **Duration Factor**: Becomes more severe after 5 days

#### **Dengue** (`dengue`)
- **Mild Threshold**: ≤20 points
- **Moderate Threshold**: 21-35 points
- **Severe Threshold**: ≥36 points
- **Duration Factor**: Critical phase typically starts day 4-5

#### **Tuberculosis** (`tuberculosis`)
- **Mild Threshold**: ≤20 points
- **Moderate Threshold**: 21-35 points
- **Severe Threshold**: ≥36 points
- **Duration Factor**: Chronic condition, severity based on symptoms

#### **Typhoid** (`typhoid`)
- **Mild Threshold**: ≤15 points
- **Moderate Threshold**: 16-25 points
- **Severe Threshold**: ≥26 points
- **Duration Factor**: Becomes more severe after 5 days

#### **Cholera** (`cholera`)
- **Mild Threshold**: ≤15 points
- **Moderate Threshold**: 16-30 points
- **Severe Threshold**: ≥31 points
- **Duration Factor**: Can become severe quickly (after 2 days)

#### **Hepatitis A** (`hepatitis_a`)
- **Mild Threshold**: ≤20 points
- **Moderate Threshold**: 21-35 points
- **Severe Threshold**: ≥36 points
- **Duration Factor**: Standard progression

#### **Chikungunya** (`chikungunya`)
- **Mild Threshold**: ≤25 points
- **Moderate Threshold**: 26-40 points
- **Severe Threshold**: ≥41 points
- **Duration Factor**: Joint pain can be prolonged

## 🔢 **Severity Scoring System**

### **Base Symptom Scoring**
- **Mild symptoms**: 1 × weight
- **Moderate symptoms**: 2 × weight
- **Severe symptoms**: 4 × weight

### **Duration Adjustments**
#### **Self-Limiting Conditions** (common_cold, seasonal_fever, hay_fever)
- **< 3 days**: -1 point (reduce severity)
- **7-14 days**: +1 point
- **≥ 14 days**: +2 points

#### **Other Conditions**
- **≥ 3 days**: +1 point
- **≥ 7 days**: +3 points

### **Age Adjustments**
- **< 2 years or > 65 years**: +2 points (higher risk)

### **Comorbidity Adjustments**
- **Each comorbidity**: +1 point

### **Emergency Indicators**
- **Any emergency indicator present**: Automatic "severe" classification

## 🚨 **Emergency Indicators by Condition**

### **Common Cold**
- High fever (>102°F)
- Severe breathing difficulty
- Symptoms lasting more than 10 days
- Severe headache with neck stiffness

### **Seasonal Fever**
- High fever (>103°F) lasting more than 3 days
- Severe headache with neck stiffness
- Difficulty breathing
- Confusion or altered mental state
- Signs of dehydration

### **Serious Conditions** (Malaria, Dengue, etc.)
- Confusion or altered consciousness
- Seizures
- Severe bleeding
- Signs of shock
- Severe dehydration
- Difficulty breathing

## 📋 **Implementation Guidelines**

### **For Developers**
1. **Duration Check**: Always consider illness duration in severity calculation
2. **Disease-Specific Logic**: Apply different thresholds for different disease categories
3. **Conservative Approach**: For self-limiting conditions, err on the side of lower severity
4. **Disclaimer Display**: Always show disclaimers for mild conditions

### **For AI Integration (Gemini)**
1. **Special Rules**: Apply conservative severity rules for common conditions
2. **Duration Awareness**: Factor in symptom duration for severity assessment
3. **Disclaimer Inclusion**: Always include appropriate disclaimers in treatment recommendations

### **For Medical Review**
1. **Regular Audits**: Review severity classifications periodically
2. **Feedback Integration**: Adjust thresholds based on healthcare provider feedback
3. **WHO Compliance**: Ensure all classifications align with WHO guidelines

## 🔄 **Update History**

### **Version 2.1** (Current)
- Implemented conservative severity scoring for self-limiting conditions
- Added duration-based adjustments with disease-specific rules
- Introduced disclaimer system for mild conditions
- Adjusted thresholds for common cold and seasonal fever

### **Previous Versions**
- Standard WHO-based severity classification without duration considerations

## 📚 **References**

- WHO Clinical Guidelines for Disease Management
- CDC Guidelines for Common Viral Conditions  
- Indian Council of Medical Research (ICMR) Guidelines
- Evidence-based Medicine Reviews for Self-limiting Conditions

---

**Note**: This classification system is designed to provide appropriate medical guidance while avoiding over-medicalization of common, self-limiting conditions. Always encourage users to seek professional medical advice when in doubt.
