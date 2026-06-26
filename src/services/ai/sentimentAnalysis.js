import { pipeline } from '@xenova/transformers';

// Emotion detection model
const EMOTION_MODEL = 'Xenova/distilbert-base-uncased-emotion';

class SentimentAnalysisService {
  constructor() {
    this.classifier = null;
    this.initialized = false;
    this.emotions = ['joy', 'sadness', 'anger', 'fear', 'surprise', 'love'];
  }

  async initialize() {
    if (this.initialized) return true;

    try {
      this.classifier = await pipeline(
        'text-classification',
        EMOTION_MODEL,
        { quantized: true } // Smaller model for faster loading
      );
      this.initialized = true;
      return true;
    } catch (error) {
      console.error('Failed to initialize sentiment analysis:', error);
      return false;
    }
  }

  async analyze(text) {
    if (!this.initialized) {
      const success = await this.initialize();
      if (!success) {
        throw new Error('Sentiment analysis model not initialized');
      }
    }

    try {
      const startTime = Date.now();
      const result = await this.classifier(text, {
        topk: 6, // Get all emotions
      });
      const endTime = Date.now();

      // Transform results into our emotion format
      const emotions = this.transformResults(result);
      
      return {
        emotions,
        primaryEmotion: this.getPrimaryEmotion(emotions),
        processingTime: endTime - startTime,
      };
    } catch (error) {
      console.error('Error analyzing text:', error);
      throw error;
    }
  }

  transformResults(modelOutput) {
    // Map model labels to our emotion categories
    const labelMapping = {
      joy: 'Joy',
      sadness: 'Sadness',
      anger: 'Anger',
      fear: 'Fear',
      surprise: 'Surprise',
      love: 'Love',
    };

    const emotions = {};
    
    if (Array.isArray(modelOutput)) {
      modelOutput.forEach(({ label, score }) => {
        const emotionName = labelMapping[label.toLowerCase()] || label;
        emotions[emotionName] = Math.round(score * 100);
      });
    } else if (modelOutput && typeof modelOutput === 'object') {
      const { label, score } = modelOutput;
      const emotionName = labelMapping[label.toLowerCase()] || label;
      emotions[emotionName] = Math.round(score * 100);
    }

    // Ensure all emotions are present
    const allEmotions = ['Joy', 'Sadness', 'Anxiety', 'Anger', 'Fear', 'Calm'];
    allEmotions.forEach((emotion) => {
      if (!(emotion in emotions)) {
        emotions[emotion] = 0;
      }
    });

    return emotions;
  }

  getPrimaryEmotion(emotions) {
    let maxScore = 0;
    let primaryEmotion = 'Calm';

    Object.entries(emotions).forEach(([emotion, score]) => {
      if (score > maxScore) {
        maxScore = score;
        primaryEmotion = emotion;
      }
    });

    return {
      name: primaryEmotion,
      confidence: maxScore,
    };
  }

  // Fallback rule-based analysis for offline/basic mode
  fallbackAnalyze(text) {
    const lowerText = text.toLowerCase();
    const emotions = {
      Joy: 0,
      Sadness: 0,
      Anxiety: 0,
      Anger: 0,
      Fear: 0,
      Calm: 0,
    };

    // Positive words
    const positiveWords = [
      'happy',
      'glad',
      'excited',
      'wonderful',
      'great',
      'amazing',
      'love',
      'joy',
      'beautiful',
      'grateful',
    ];
    positiveWords.forEach((word) => {
      if (lowerText.includes(word)) emotions.Joy += 10;
    });

    // Sad words
    const sadWords = [
      'sad',
      'depressed',
      'unhappy',
      'cry',
      'tears',
      'lonely',
      'hurt',
      'pain',
    ];
    sadWords.forEach((word) => {
      if (lowerText.includes(word)) emotions.Sadness += 10;
    });

    // Anxiety words
    const anxietyWords = [
      'anxious',
      'worried',
      'nervous',
      'stress',
      'panic',
      'overwhelmed',
    ];
    anxietyWords.forEach((word) => {
      if (lowerText.includes(word)) emotions.Anxiety += 10;
    });

    // Anger words
    const angerWords = [
      'angry',
      'mad',
      'furious',
      'hate',
      'annoyed',
      'frustrated',
    ];
    angerWords.forEach((word) => {
      if (lowerText.includes(word)) emotions.Anger += 10;
    });

    // Fear words
    const fearWords = [
      'scared',
      'afraid',
      'terrified',
      'fear',
      'threatened',
    ];
    fearWords.forEach((word) => {
      if (lowerText.includes(word)) emotions.Fear += 10;
    });

    // Calm words
    const calmWords = [
      'calm',
      'peaceful',
      'relaxed',
      'serene',
      'tranquil',
      'content',
    ];
    calmWords.forEach((word) => {
      if (lowerText.includes(word)) emotions.Calm += 10;
    });

    // Normalize scores
    const total = Object.values(emotions).reduce((a, b) => a + b, 0) || 1;
    Object.keys(emotions).forEach((key) => {
      emotions[key] = Math.round((emotions[key] / total) * 100);
    });

    const primaryEmotion = this.getPrimaryEmotion(emotions);

    return {
      emotions,
      primaryEmotion,
      processingTime: 0,
      isFallback: true,
    };
  }
}

export default new SentimentAnalysisService();
