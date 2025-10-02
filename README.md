# AI Interview Assistant

A React-based AI-powered interview assistant with two synchronized tabs: Interviewee (chat interface) and Interviewer (dashboard).

## Features

### Interviewee Tab (Chat)
- **Resume Upload**: Accepts PDF and DOCX files
- **Data Extraction**: Automatically extracts Name, Email, and Phone from resume
- **Missing Fields**: Chatbot prompts for any missing information
- **Timed Interview**: 6 questions (2 Easy/20s, 2 Medium/60s, 2 Hard/120s)
- **Auto-submit**: Automatically moves to next question when time runs out
- **AI Scoring**: Real-time scoring and final summary generation

### Interviewer Tab (Dashboard)
- **Candidate List**: Sorted by score with search functionality
- **Detailed View**: Complete chat history, profile, and AI summary
- **Search & Sort**: Filter candidates by name/email, sort by score/name/date

### Technical Features
- **Data Persistence**: All data persisted locally using Redux Persist
- **Pause/Resume**: "Welcome Back" modal for unfinished sessions
- **Responsive UI**: Clean interface using Ant Design
- **Error Handling**: Friendly error messages for invalid files/missing fields

## Tech Stack

- **Frontend**: React 18, Redux Toolkit, Redux Persist
- **UI Library**: Ant Design
- **Build Tool**: Vite
- **File Processing**: PDF-parse, Mammoth (for DOCX)
- **State Management**: Redux with persistence

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd ai-interview-assistant
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:5173](http://localhost:5173) in your browser

## Usage

### For Candidates (Interviewee Tab)
1. Upload your resume (PDF or DOCX)
2. Verify/complete your contact information
3. Start the interview - answer 6 questions within time limits
4. View your final score and AI-generated summary

### For Interviewers (Interviewer Tab)
1. View all candidates sorted by score
2. Search candidates by name or email
3. Click "View Details" to see complete interview history
4. Review AI-generated summaries and individual responses

## Project Structure

```
src/
├── components/
│   ├── IntervieweeTab.jsx    # Main interview interface
│   ├── InterviewerTab.jsx    # Dashboard for viewing candidates
│   ├── Timer.jsx             # Countdown timer component
│   └── ChatInterface.jsx     # Chat message display
├── store/
│   ├── index.js              # Redux store configuration
│   ├── interviewSlice.js     # Interview state management
│   └── candidatesSlice.js    # Candidates data management
├── services/
│   └── aiService.js          # AI API integration (mock)
├── utils/
│   └── fileProcessor.js      # Resume text extraction
└── App.jsx                   # Main application component
```

## Build for Production

```bash
npm run build
```

The build artifacts will be stored in the `dist/` directory.

## Deployment

This app can be deployed to any static hosting service:

- **Vercel**: Connect your GitHub repo for automatic deployments
- **Netlify**: Drag and drop the `dist/` folder or connect via Git
- **GitHub Pages**: Use GitHub Actions for automated deployment

## AI Integration

Currently uses mock AI responses. To integrate with real AI services:

1. Replace mock functions in `src/services/aiService.js`
2. Add your AI API credentials to environment variables
3. Update the API calls to use your preferred AI service (OpenAI, Claude, etc.)

## Future Enhancements

- Real AI API integration
- Video interview support
- Advanced analytics dashboard
- Email notifications
- Multi-language support
- Custom question templates

## License

MIT License - see LICENSE file for details