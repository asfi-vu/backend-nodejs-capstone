
const natural = require("natural");

const analyzer = new natural.SentimentAnalyzer(
  "English",
  natural.PorterStemmer,
  "afinn"
);

function analyzeSentiment(text) {
  const tokenizer = new natural.WordTokenizer();
  const tokens = tokenizer.tokenize(text);

  const score = analyzer.getSentiment(tokens);

  return {
    text,
    score,
    sentiment:
      score > 0 ? "positive" :
      score < 0 ? "negative" : "neutral"
  };
}

module.exports = { analyzeSentiment };
