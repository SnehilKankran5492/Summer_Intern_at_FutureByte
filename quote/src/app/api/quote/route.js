const quotes = [
  { content: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
  { content: "Innovation distinguishes between a leader and a follower.", author: "Steve Jobs" },
  { content: "Life is what happens when you're busy making other plans.", author: "John Lennon" },
  { content: "The future belongs to those who believe in the beauty of their dreams.", author: "Eleanor Roosevelt" },
  { content: "It is during our darkest moments that we must focus to see the light.", author: "Aristotle" },
  { content: "The only impossible journey is the one you never begin.", author: "Tony Robbins" },
  { content: "In the middle of difficulty lies opportunity.", author: "Albert Einstein" },
  { content: "Success is not final, failure is not fatal.", author: "Winston Churchill" },
  { content: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
  { content: "The best time to plant a tree was 20 years ago. The second best time is now.", author: "Chinese Proverb" },
  { content: "Your time is limited, don't waste it living someone else's life.", author: "Steve Jobs" },
  { content: "The way to get started is to quit talking and begin doing.", author: "Walt Disney" },
  { content: "Don't let yesterday take up too much of today.", author: "Will Rogers" },
  { content: "You learn more from failure than from success.", author: "Unknown" },
  { content: "It's not whether you get knocked down, it's whether you get up.", author: "Vince Lombardi" },
  { content: "If you are working on something that you really care about, you don't have to be pushed. The vision pulls you.", author: "Steve Jobs" },
  { content: "People who are crazy enough to think they can change the world, are the ones who do.", author: "Rob Siltanen" },
  { content: "What lies behind us and what lies before us are tiny matters compared to what lies within us.", author: "Ralph Waldo Emerson" },
  { content: "The only limit to our realization of tomorrow is our doubts of today.", author: "Franklin D. Roosevelt" },
  { content: "Do what you can, with what you have, where you are.", author: "Theodore Roosevelt" },
];

export async function GET() {
  try {
    // Select a random quote from the local quotes array
    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
    
    return Response.json({
      content: randomQuote.content,
      author: randomQuote.author,
    });
  } catch (error) {
    console.error('Error getting quote:', error);
    return Response.json(
      { error: 'Failed to get quote' },
      { status: 500 }
    );
  }
}
