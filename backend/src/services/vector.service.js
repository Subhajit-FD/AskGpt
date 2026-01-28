const { Pinecone } = require("@pinecone-database/pinecone");

// Initialize a Pinecone client with your API key
const pc = new Pinecone({ apiKey: process.env.PINECONE_API_KEY });

const askgptIndex = pc.Index("askgpt");

const createMemory = async ({ vectors, metadata, messageId }) => {
  await askgptIndex.upsert([{ id: messageId, values: vectors, metadata }]);
};

const queryMemory = async ({ queryVector, limit = 5, metadata }) => {
  const data = await askgptIndex.query({
    vector: queryVector,
    topK: limit,
    filter: metadata ? metadata : undefined,
    includeMetadata: true,
  });

  return data.matches;
};

module.exports = { createMemory, queryMemory };
