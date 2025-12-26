// Daftar stopword bahasa Indonesia dan Inggris
const stopwordsID = [
  'yang', 'untuk', 'pada', 'ke', 'para', 'namun', 'menurut', 'antara', 'dia', 'dua',
  'ia', 'seperti', 'jika', 'jika', 'sehingga', 'kembali', 'dan', 'tidak', 'ini', 'itu',
  'adalah', 'dari', 'dengan', 'di', 'oleh', 'akan', 'atau', 'dalam', 'ada', 'telah',
  'dapat', 'sebagai', 'bahwa', 'sudah', 'tersebut', 'juga', 'mereka', 'kami', 'kita'
];

const stopwordsEN = [
  'the', 'a', 'an', 'and', 'to', 'for', 'in', 'on', 'of', 'real', 'time', 'system',
  'is', 'are', 'was', 'were', 'be', 'been', 'being', 'have', 'has', 'had', 'do',
  'does', 'did', 'will', 'would', 'should', 'could', 'may', 'might', 'must', 'can',
  'at', 'by', 'from', 'with', 'about', 'as', 'into', 'through', 'during', 'before',
  'after', 'above', 'below', 'between', 'under', 'again', 'further', 'then', 'once',
  'here', 'there', 'when', 'where', 'why', 'how', 'all', 'both', 'each', 'few',
  'more', 'most', 'other', 'some', 'such', 'no', 'nor', 'not', 'only', 'own',
  'same', 'so', 'than', 'too', 'very', 'uses', 'bukan'
];

const allStopwords = [...new Set([...stopwordsID, ...stopwordsEN])];

module.exports = allStopwords;
