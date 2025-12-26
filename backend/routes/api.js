// backend/routes/api.js
const express = require('express');
const router = express.Router();
const preprocessing = require('../modules/preprocessing');
const indexing = require('../modules/indexing');
const search = require('../modules/search');

// Endpoint untuk search
router.post('/search', (req, res) => {
  try {
    const { query, category } = req.body;

    if (!query) {
      return res.status(400).json({ error: 'Query is required' });
    }

    console.log(`🔍 Searching for: "${query}"`);

    // Preprocessing query
    const queryTokens = preprocessing.processQuery(query);
    console.log(`📝 Query tokens:`, queryTokens);

    // Search dokumen
    const results = category 
      ? search.searchWithFilter(queryTokens, category)
      : search.searchDocuments(queryTokens);

    console.log(`✅ Found ${results.length} results`);

    res.json({
      query,
      queryTokens,
      totalResults: results.length,
      results: results.map(r => ({
        id: r.document.id,
        title: r.document.title,
        category: r.document.category,
        snippet: r.document.content.substring(0, 200) + '...',
        score: r.score,
        similarity: r.similarity
      }))
    });
  } catch (error) {
    console.error('❌ Search error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Endpoint untuk get document detail
router.get('/document/:id', (req, res) => {
  try {
    const docId = req.params.id;
    const document = indexing.getDocument(docId);

    if (!document) {
      return res.status(404).json({ error: 'Document not found' });
    }

    res.json(document);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Endpoint untuk get all categories
router.get('/categories', (req, res) => {
  try {
    const categories = [...new Set(
      indexing.documents.map(doc => doc.category)
    )];
    res.json(categories);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Endpoint untuk get statistics
router.get('/stats', (req, res) => {
  try {
    res.json({
      totalDocuments: indexing.documents.length,
      totalTerms: indexing.vocabulary.size,
      categories: [...new Set(indexing.documents.map(doc => doc.category))]
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;