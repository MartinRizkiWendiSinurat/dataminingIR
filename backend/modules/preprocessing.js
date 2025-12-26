const natural = require('natural');
const stopwords = require('../utils/stopwords');

class Preprocessing {
  constructor() {
    // Optional: gunakan stemmer untuk bahasa Inggris
    // this.stemmer = natural.PorterStemmer;
  }

  caseFolding(text) {
    return text.toLowerCase();
  }

  tokenizing(text) {
    const cleanText = text.replace(/[^\w\s]/gi, ' ');
    return cleanText.split(/\s+/).filter(token => token.length > 0);
  }

  removeStopwords(tokens) {
    return tokens.filter(token => !stopwords.includes(token));
  }

  stemming(tokens) {
    return tokens.map(token => natural.PorterStemmer.stem(token));
  }

  process(text, useStemming = false) {
    let result = this.caseFolding(text);
    result = this.tokenizing(result);
    result = this.removeStopwords(result);
    
    if (useStemming) {
      result = this.stemming(result);
    }
    
    return result;
  }

  processDocuments(documents) {
    return documents.map(doc => {
      const tokens = this.process(doc.content);
      console.log(`📄 ${doc.id} tokens:`, tokens); // Debug log
      return { ...doc, tokens };
    });
  }

  processQuery(query) {
    return this.process(query);
  }
}

module.exports = new Preprocessing();
