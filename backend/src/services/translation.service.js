import axios from 'axios';

/**
 * Translation service for Bengali <-> English translation
 * This uses Google Translate API as an example
 * You can replace with LibreTranslate or other services
 */

export const translateText = async (text, sourceLang, targetLang) => {
  try {
    // If no translation API key is configured, return null
    if (!process.env.TRANSLATION_API_KEY) {
      console.warn('Translation API key not configured');
      return null;
    }

    // Google Translate API example
    const response = await axios.post(
      `${process.env.TRANSLATION_API_URL}?key=${process.env.TRANSLATION_API_KEY}`,
      {
        q: text,
        source: sourceLang === 'bengali' ? 'bn' : 'en',
        target: targetLang === 'bengali' ? 'bn' : 'en',
        format: 'text'
      }
    );

    return response.data.data.translations[0].translatedText;
  } catch (error) {
    console.error('Translation error:', error.message);
    return null;
  }
};

/**
 * Alternative: LibreTranslate (self-hosted or public instance)
 * Uncomment to use this instead of Google Translate
 */
/*
export const translateText = async (text, sourceLang, targetLang) => {
  try {
    const response = await axios.post('https://libretranslate.com/translate', {
      q: text,
      source: sourceLang === 'bengali' ? 'bn' : 'en',
      target: targetLang === 'bengali' ? 'bn' : 'en',
      format: 'text',
      api_key: process.env.TRANSLATION_API_KEY || ''
    });

    return response.data.translatedText;
  } catch (error) {
    console.error('Translation error:', error.message);
    return null;
  }
};
*/
