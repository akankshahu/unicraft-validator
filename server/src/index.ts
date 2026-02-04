import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

interface IdeaSubmission {
  title: string;
  description: string;
  industry: string;
}

// Mock AI Analysis Algorithm
const calculateViability = (idea: IdeaSubmission) => {
  const complexity = idea.description.length;
  // Pseudorandom score based on industry and description length
  let score = 70; 
  if (idea.industry.toLowerCase() === 'ai' || idea.industry.toLowerCase() === 'blockchain') score += 10;
  if (complexity > 100) score += 5;
  if (complexity < 20) score -= 10;
  
  return Math.min(Math.max(score, 0), 99);
};

app.post('/api/validate', (req, res) => {
  const idea: IdeaSubmission = req.body;
  
  // Simulate processing delay for "AI"
  setTimeout(() => {
    const score = calculateViability(idea);
    res.json({
      score,
      feedback: score > 80 ? "High potential for market dominance." : "Solid concept, but needs differentiation.",
      estimatedTime: "3-6 Months",
      recommendedTech: ["React", "Node.js", "AI/ML Integration"]
    });
  }, 1500);
});

app.get('/', (req, res) => {
  res.send('Unicraft Tech API is running');
});

app.listen(port, () => {
  console.log(`[server]: Server is running at http://localhost:${port}`);
});
