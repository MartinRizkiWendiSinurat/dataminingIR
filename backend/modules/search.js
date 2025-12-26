const indexing = require('./indexing');

class Search {
  // Hitung Cosine Similarity antara dua vektor
  cosineSimilarity(vector1, vector2) {
    let dotProduct = 0;
    let magnitude1 = 0;
    let magnitude2 = 0;

    // Gabungkan semua term dari kedua vektor
    const allTerms = new Set([
      ...Object.keys(vector1),
      ...Object.keys(vector2)
    ]);

    allTerms.forEach(term => {
      const val1 = vector1[term] || 0;
      const val2 = vector2[term] || 0;

      dotProduct += val1 * val2;
      magnitude1 += val1 * val1;
      magnitude2 += val2 * val2;
    });

    magnitude1 = Math.sqrt(magnitude1);
    magnitude2 = Math.sqrt(magnitude2);

    if (magnitude1 === 0 || magnitude2 === 0) {
      return 0;
    }

    return dotProduct / (magnitude1 * magnitude2);
  }

  // Search dan ranking dokumen
  searchDocuments(queryTokens) {
    // Dapatkan TF-IDF vector untuk query
    const queryVector = indexing.getQueryTFIDF(queryTokens);

    // Hitung similarity untuk setiap dokumen
    const results = [];

    Object.keys(indexing.tfidf).forEach(docId => {
      const docVector = indexing.tfidf[docId];
      const similarity = this.cosineSimilarity(queryVector, docVector);

      if (similarity > 0) {
        const document = indexing.getDocument(docId);
        results.push({
          document,
          similarity: similarity,
          score: (similarity * 100).toFixed(2) // konversi ke persentase
        });
      }
    });

    // Sort berdasarkan similarity (descending)
    results.sort((a, b) => b.similarity - a.similarity);

    return results;
  }

  // Search dengan filter kategori
  searchWithFilter(queryTokens, category = null) {
    let results = this.searchDocuments(queryTokens);

    if (category) {
      results = results.filter(result => 
        result.document.category.toLowerCase() === category.toLowerCase()
      );
    }

    return results;
  }
}

module.exports = new Search();