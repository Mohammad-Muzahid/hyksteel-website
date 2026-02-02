import express from 'express';
import natural from 'natural';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { distance } from 'fastest-levenshtein';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const router = express.Router();
const { WordTokenizer, PorterStemmer, TfIdf, BayesClassifier } = natural;
const tokenizer = new WordTokenizer();

// Load FAQ data
let enhancedFaqData;
try {
  const faqPath = path.join(__dirname, '../chatbot-data/faq-data.json');
  console.log('📁 Loading FAQ data from:', faqPath);
  enhancedFaqData = JSON.parse(fs.readFileSync(faqPath, 'utf8'));
  console.log('✅ FAQ data loaded successfully. FAQs:', enhancedFaqData.faqs.length);
} catch (error) {
  console.error('❌ Error loading FAQ data:', error);
  // Fallback data
  enhancedFaqData = {
    faqs: [
      {
        questions: ["test"],
        answer: "Test answer - FAQ system working"
      }
    ],
    greetings: ["hello", "hi"],
    greetingResponses: ["Hello! How can I help you with HYK Steel services?"],
    fallbackResponses: ["I'm not sure about that. Please contact us at +971-58-1820033 for more information."]
  };
}

class WorkingChatbot {
  constructor() {
    this.classifier = new BayesClassifier();
    this.setupModels();
  }

  setupModels() {
    console.log('🤖 Setting up ML models...');
    
    // Train Naive Bayes classifier
    enhancedFaqData.faqs.forEach((faq, index) => {
      faq.questions.forEach(question => {
        this.classifier.addDocument(question, index.toString());
      });
    });

    // Add some general patterns
    this.classifier.addDocument('hello', 'greeting');
    this.classifier.addDocument('hi', 'greeting');
    this.classifier.addDocument('hey', 'greeting');

    this.classifier.train();
    console.log('✅ ML models trained successfully');
  }

  // 1. Naive Bayes Classification
  classifyWithNB(query) {
    try {
      const classifications = this.classifier.getClassifications(query);
      console.log('🎯 NB Classifications:', classifications.slice(0, 3));
      
      if (classifications.length > 0 && classifications[0].value > 0.1) {
        return {
          label: classifications[0].label,
          confidence: classifications[0].value,
          method: 'naive_bayes'
        };
      }
      return null;
    } catch (error) {
      console.log('❌ NB Classification error:', error.message);
      return null;
    }
  }

  // 2. Levenshtein Distance Similarity
  calculateLevenshteinSimilarity(str1, str2) {
    const maxLength = Math.max(str1.length, str2.length);
    if (maxLength === 0) return 0;
    const distanceVal = distance(str1.toLowerCase(), str2.toLowerCase());
    return 1 - (distanceVal / maxLength);
  }

  // 3. Jaro-Winkler Similarity
  calculateJaroWinklerSimilarity(str1, str2) {
    try {
      return natural.JaroWinklerDistance(str1.toLowerCase(), str2.toLowerCase());
    } catch (error) {
      return 0;
    }
  }

  // 4. Keyword-based matching with stemming
  keywordMatching(query) {
    const tokens = this.tokenize(query);
    console.log('🔑 Tokens:', tokens);

    const keywordMap = {
      'location': { 
        answer: "We are based in Dubai, UAE and serve clients across the Middle East region.",
        weight: 0.9 
      },
      'where': { 
        answer: "We are based in Dubai, UAE and serve clients across the Middle East region.",
        weight: 0.8 
      },
      'dubai': { 
        answer: "We are based in Dubai, UAE and serve clients across the Middle East region.",
        weight: 0.7 
      },
      'experi': { 
        answer: "We have over 3+ years of experience in steel construction with 30+ completed projects and 50+ steel structures built.",
        weight: 0.9 
      },
      'year': { 
        answer: "We have over 3+ years of experience in steel construction with 30+ completed projects and 50+ steel structures built.",
        weight: 0.8 
      },
      'servic': { 
        answer: "We provide comprehensive steel construction services including structural steel fabrication, steel supply, project management, site erection, and design engineering.",
        weight: 0.9 
      },
      'provid': { 
        answer: "We provide comprehensive steel construction services including structural steel fabrication, steel supply, project management, site erection, and design engineering.",
        weight: 0.8 
      },
      'project': { 
        answer: "We've completed various projects including commercial buildings, residential complexes, restaurants, schools, and mixed-use developments.",
        weight: 0.8 
      },
      'client': { 
        answer: "We work with a diverse range of clients including government entities, private developers, main contractors, architects, and individual project owners across the Middle East.",
        weight: 0.8 
      },
      'quote': { 
        answer: "You can get a quote by contacting us through our contact form, calling us at +971-58-1820033, or clicking the 'Get Quote' button on our website.",
        weight: 0.7 
      },
      'price': { 
        answer: "You can get a quote by contacting us through our contact form, calling us at +971-58-1820033, or clicking the 'Get Quote' button on our website.",
        weight: 0.7 
      },
      'steel': { 
        answer: "Yes, we provide standalone steel supply services as well as complete turnkey solutions including fabrication and erection.",
        weight: 0.7 
      }
    };

    let bestMatch = { confidence: 0, answer: null, keyword: null };

    tokens.forEach(token => {
      if (keywordMap[token] && keywordMap[token].weight > bestMatch.confidence) {
        bestMatch = {
          answer: keywordMap[token].answer,
          confidence: keywordMap[token].weight,
          keyword: token,
          method: 'keyword_matching'
        };
      }
    });

    return bestMatch.confidence > 0 ? bestMatch : null;
  }

  // 5. Direct FAQ matching
  directFaqMatching(query) {
    const lowerQuery = query.toLowerCase();
    
    for (let i = 0; i < enhancedFaqData.faqs.length; i++) {
      const faq = enhancedFaqData.faqs[i];
      for (const question of faq.questions) {
        if (lowerQuery.includes(question.toLowerCase()) || 
            question.toLowerCase().includes(lowerQuery)) {
          console.log(`✅ Direct FAQ match: "${question}"`);
          return {
            answer: faq.answer,
            confidence: 0.95,
            method: 'direct_match',
            faqIndex: i
          };
        }
      }
    }
    return null;
  }

  // 6. Similarity-based FAQ matching
  similarityFaqMatching(query) {
    let bestMatch = null;
    let bestScore = 0;

    enhancedFaqData.faqs.forEach((faq, index) => {
      faq.questions.forEach(question => {
        // Use multiple similarity measures
        const levScore = this.calculateLevenshteinSimilarity(query, question);
        const jaroScore = this.calculateJaroWinklerSimilarity(query, question);
        
        const combinedScore = (levScore * 0.6 + jaroScore * 0.4);
        
        if (combinedScore > bestScore && combinedScore > 0.6) {
          bestScore = combinedScore;
          bestMatch = {
            answer: faq.answer,
            confidence: combinedScore,
            method: 'similarity_match',
            faqIndex: index,
            matchedQuestion: question
          };
        }
      });
    });

    return bestMatch;
  }

  tokenize(text) {
    const tokens = tokenizer.tokenize(text.toLowerCase()) || [];
    return tokens.map(token => PorterStemmer.stem(token));
  }

  // Main prediction function
  findBestAnswer(userQuestion) {
    console.log(`\n🤖 Processing: "${userQuestion}"`);

    // Method 1: Direct FAQ matching (highest priority)
    const directMatch = this.directFaqMatching(userQuestion);
    if (directMatch) return directMatch;

    // Method 2: Naive Bayes classification
    const nbMatch = this.classifyWithNB(userQuestion);
    if (nbMatch && nbMatch.confidence > 0.3 && nbMatch.label !== 'greeting') {
      const faqIndex = parseInt(nbMatch.label);
      if (enhancedFaqData.faqs[faqIndex]) {
        console.log(`✅ NB match: FAQ ${faqIndex}, Confidence: ${nbMatch.confidence}`);
        return {
          answer: enhancedFaqData.faqs[faqIndex].answer,
          confidence: nbMatch.confidence,
          method: 'naive_bayes',
          faqIndex: faqIndex
        };
      }
    }

    // Method 3: Similarity matching
    const similarityMatch = this.similarityFaqMatching(userQuestion);
    if (similarityMatch) return similarityMatch;

    // Method 4: Keyword matching
    const keywordMatch = this.keywordMatching(userQuestion);
    if (keywordMatch) return keywordMatch;

    console.log('❌ No confident match found');
    return null;
  }
}

// Initialize chatbot
const chatbot = new WorkingChatbot();

// Greeting detection
function isGreeting(message) {
  const greetings = enhancedFaqData.greetings;
  const cleanMessage = message.toLowerCase().trim();
  
  if (greetings.includes(cleanMessage)) return true;
  
  const tokens = chatbot.tokenize(cleanMessage);
  const greetingTokens = greetings.flatMap(g => chatbot.tokenize(g));
  
  return tokens.some(token => greetingTokens.includes(token));
}

// Chatbot endpoint
router.post('/chat', (req, res) => {
  const { message } = req.body;
  
  if (!message) {
    return res.status(400).json({ 
      error: 'Message is required',
      answer: 'Please send a message in the request body.'
    });
  }

  try {
    console.log(`\n💬 Received: "${message}"`);

    // Check for greetings
    if (isGreeting(message)) {
      console.log('🎯 Detected greeting');
      const randomResponse = enhancedFaqData.greetingResponses[
        Math.floor(Math.random() * enhancedFaqData.greetingResponses.length)
      ];
      return res.json({ 
        answer: randomResponse, 
        type: 'greeting',
        confidence: 1.0,
        method: 'greeting_detection'
      });
    }

    // Find best answer
    const result = chatbot.findBestAnswer(message);
    
    if (result && result.confidence > 0.3) {
      console.log(`✅ Answer found (${result.method}, confidence: ${result.confidence})`);
      return res.json({ 
        answer: result.answer, 
        type: 'faq',
        confidence: result.confidence,
        method: result.method,
        timestamp: new Date().toISOString()
      });
    }

    // Smart fallback
    console.log('🤔 Using smart fallback');
    const fallbackResponse = enhancedFaqData.fallbackResponses[
      Math.floor(Math.random() * enhancedFaqData.fallbackResponses.length)
    ];
    
    res.json({ 
      answer: fallbackResponse, 
      type: 'fallback',
      confidence: 0.1,
      method: 'fallback',
      timestamp: new Date().toISOString()
    });
    
  } catch (error) {
    console.error('💥 Chatbot error:', error);
    res.status(500).json({ 
      answer: "I'm having technical difficulties. Please contact us directly at +971-58-1820033.",
      type: 'error',
      method: 'error'
    });
  }
});

// Health check for chatbot
router.get('/health', (req, res) => {
  res.json({
    status: 'OK',
    message: 'Chatbot is running',
    faqsCount: enhancedFaqData.faqs.length,
    timestamp: new Date().toISOString()
  });
});

export default router;