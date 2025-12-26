const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');

const preprocessing = require('./modules/preprocessing');
const indexing = require('./modules/indexing');
const apiRoutes = require('./routes/api');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Load dan proses dokumen saat server start
function initializeSystem() {
  console.log('🚀 Initializing Information Retrieval System...');
  
  // Load documents dari file JSON
  const documentsPath = path.join(__dirname, 'data', 'documents.json');
  const rawData = fs.readFileSync(documentsPath, 'utf-8');
  const documents = JSON.parse(rawData);

  console.log(`📚 Loaded ${documents.length} documents`);

  // Preprocessing semua dokumen
  const processedDocs = preprocessing.processDocuments(documents);
  console.log('✅ Preprocessing completed');

  // Build index dan hitung TF-IDF
  indexing.buildIndex(processedDocs);
  console.log('✅ Indexing completed');
  console.log(`📊 Vocabulary size: ${indexing.vocabulary.size} terms`);
}

// Initialize system
initializeSystem();

// Routes
app.use('/api', apiRoutes);

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'Information Retrieval System API',
    version: '1.0.0',
    endpoints: {
      search: 'POST /api/search',
      document: 'GET /api/document/:id',
      categories: 'GET /api/categories',
      stats: 'GET /api/stats'
    }
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`\n🎉 Server running on http://localhost:${PORT}`);
  console.log(`📖 API Documentation: http://localhost:${PORT}\n`);
});