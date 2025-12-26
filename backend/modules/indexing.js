// backend/modules/indexing.js
class Indexing {
  constructor() {
    this.vocabulary = new Set();
    this.invertedIndex = {};
    this.tfidf = {};
    this.documents = [];
  }

  // Build vocabulary dan inverted index
  buildIndex(documents) {
    this.documents = documents;
    
    documents.forEach(doc => {
      // Validasi tokens
      if (!Array.isArray(doc.tokens)) {
        console.warn(`⚠️ Document ${doc.id} has invalid tokens`);
        return;
      }

      doc.tokens.forEach(term => {
        // Validasi term
        if (typeof term !== 'string' || term.trim() === '') return;

        this.vocabulary.add(term);

        // Pastikan invertedIndex[term] adalah array
        if (!Array.isArray(this.invertedIndex[term])) {
          this.invertedIndex[term] = [];
        }

        // Hindari duplikasi doc.id
        if (!this.invertedIndex[term].includes(doc.id)) {
          this.invertedIndex[term].push(doc.id);
        }
      });
    });

    // Calculate TF-IDF untuk setiap dokumen
    this.calculateTFIDF();
  }

  // Hitung Term Frequency (TF)
  calculateTF(tokens) {
    const tf = {};
    const totalTerms = tokens.length;

    tokens.forEach(term => {
      tf[term] = (tf[term] || 0) + 1;
    });

    // Normalize TF
    Object.keys(tf).forEach(term => {
      tf[term] = tf[term] / totalTerms;
    });

    return tf;
  }

  // Hitung Inverse Document Frequency (IDF)
  calculateIDF(term) {
    const totalDocs = this.documents.length;
    const docsWithTerm = this.invertedIndex[term] 
      ? this.invertedIndex[term].length 
      : 0;
    
    if (docsWithTerm === 0) return 0;
    
    return Math.log(totalDocs / docsWithTerm);
  }

  // Hitung TF-IDF untuk semua dokumen
  calculateTFIDF() {
    this.documents.forEach(doc => {
      if (!Array.isArray(doc.tokens)) return;

      const tf = this.calculateTF(doc.tokens);
      const tfidfVector = {};

      Object.keys(tf).forEach(term => {
        const idf = this.calculateIDF(term);
        tfidfVector[term] = tf[term] * idf;
      });

      this.tfidf[doc.id] = tfidfVector;
    });
  }

  // Get TF-IDF vector untuk query
  getQueryTFIDF(queryTokens) {
    const tf = this.calculateTF(queryTokens);
    const tfidfVector = {};

    queryTokens.forEach(term => {
      const idf = this.calculateIDF(term);
      tfidfVector[term] = (tf[term] || 0) * idf;
    });

    return tfidfVector;
  }

  // Get document by ID
  getDocument(docId) {
    return this.documents.find(doc => doc.id === docId);
  }
}

module.exports = new Indexing();
