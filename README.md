# EN Learning Library

An open-source, self-hosted English learning platform designed for self-learners. It features spaced repetition for vocabulary, graded reading with comprehension checks, and speaking practice with recording capabilities.

## Features

- **Vocabulary**: Spaced repetition system (SRS) for word decks.
- **Reading**: Graded articles with comprehension questions.
- **Speaking**: Prompt-based practice with audio recording.
- **Open Content**: Simple JSON-based content management. Upload your own decks, articles, and prompts.
- **Local First**: Progress is saved locally in your browser.
- **Dark Mode**: Built-in dark mode support.

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/en-learning-library.git
   cd en-learning-library
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Adding Content

You can add content by uploading JSON files via the `/upload` page or by adding them directly to the `content/` directory.

### Content Schemas

**Deck (`content/decks/*.json`)**
```json
{
  "id": "unique-id",
  "title": "Deck Title",
  "tags": ["tag1", "tag2"],
  "words": [
    { "term": "word", "definition": "definition" }
  ]
}
```

**Article (`content/articles/*.json`)**
```json
{
  "id": "unique-id",
  "title": "Article Title",
  "level": "B1",
  "tags": ["topic"],
  "body": "Full text of the article...",
  "questions": [
    { "q": "Question text?", "a": ["answer keyword"] }
  ]
}
```

**Prompt (`content/prompts/*.json`)**
```json
{
  "id": "unique-id",
  "title": "Prompt Title",
  "tags": ["speaking"],
  "prompt": "What is your favorite hobby and why?"
}
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT
