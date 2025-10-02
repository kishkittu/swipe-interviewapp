import React, { useState, useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { Upload, Button, Input, Form, message, Card, Progress } from 'antd'
import { UploadOutlined, SendOutlined } from '@ant-design/icons'
import { 
  setCandidate, 
  setStage, 
  setQuestions, 
  startInterview,
  nextQuestion,
  addAnswer,
  setTimeRemaining,
  setIsActive,
  setScore,
  setSummary,
  resetInterview
} from '../store/interviewSlice'
import { addCandidate, updateCandidate } from '../store/candidatesSlice'
import { extractTextFromPDF, extractTextFromDOCX, extractCandidateInfo } from '../utils/fileProcessor'
import { generateQuestions, scoreAnswer, generateSummary } from '../services/aiService'
import ChatInterface from './ChatInterface'
import Timer from './Timer'

const IntervieweeTab = () => {
  const dispatch = useDispatch()
  const interview = useSelector(state => state.interview)
  const [form] = Form.useForm()
  const [uploading, setUploading] = useState(false)
  const [currentAnswer, setCurrentAnswer] = useState('')
  const [loading, setLoading] = useState(false)

  const handleFileUpload = async (file) => {
    setUploading(true)
    try {
      let text = ''
      if (file.type === 'application/pdf') {
        text = await extractTextFromPDF(file)
      } else if (file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
        text = await extractTextFromDOCX(file)
      }
      
      const candidateInfo = extractCandidateInfo(text)
      dispatch(setCandidate(candidateInfo))
      dispatch(setStage('info'))
      form.setFieldsValue(candidateInfo)
      message.success('Resume uploaded successfully!')
    } catch (error) {
      message.error('Failed to process resume')
    }
    setUploading(false)
    return false
  }

  const handleInfoSubmit = async (values) => {
    const candidate = { ...interview.currentCandidate, ...values }
    dispatch(setCandidate(candidate))
    
    setLoading(true)
    try {
      const questions = await generateQuestions()
      dispatch(setQuestions(questions))
      dispatch(startInterview())
      
      // Add candidate to the list
      dispatch(addCandidate({
        ...candidate,
        questions,
        answers: [],
        score: 0,
        summary: '',
        status: 'in-progress'
      }))
      
      message.success('Interview started!')
    } catch (error) {
      message.error('Failed to start interview')
    }
    setLoading(false)
  }

  const handleAnswerSubmit = async () => {
    if (!currentAnswer.trim()) return
    
    const question = interview.questions[interview.currentQuestion]
    const answer = {
      questionId: question.id,
      question: question.text,
      answer: currentAnswer,
      timeSpent: getTimeSpent(),
      difficulty: question.difficulty
    }
    
    dispatch(addAnswer(answer))
    
    // Score the answer
    const score = await scoreAnswer(question, currentAnswer)
    
    if (interview.currentQuestion < interview.questions.length - 1) {
      dispatch(nextQuestion())
      setCurrentAnswer('')
    } else {
      // Interview completed
      const totalScore = interview.score + score
      dispatch(setScore(totalScore))
      
      const summary = await generateSummary(
        interview.questions, 
        [...interview.answers, answer], 
        totalScore
      )
      dispatch(setSummary(summary))
      dispatch(setStage('completed'))
      dispatch(setIsActive(false))
      
      // Update candidate in the list
      dispatch(updateCandidate({
        id: Date.now(), // This should be the actual candidate ID
        score: totalScore,
        summary,
        answers: [...interview.answers, answer],
        status: 'completed'
      }))
    }
  }

  const getTimeSpent = () => {
    const question = interview.questions[interview.currentQuestion]
    const totalTime = question.difficulty === 'easy' ? 20 : question.difficulty === 'medium' ? 60 : 120
    return totalTime - interview.timeRemaining
  }

  const handleTimeUp = () => {
    handleAnswerSubmit()
  }

  const handleNewInterview = () => {
    dispatch(resetInterview())
  }

  if (interview.stage === 'upload') {
    return (
      <Card title="Upload Resume" style={{ maxWidth: 600, margin: '0 auto' }}>
        <Upload
          beforeUpload={handleFileUpload}
          accept=".pdf,.docx"
          showUploadList={false}
          loading={uploading}
        >
          <Button icon={<UploadOutlined />} loading={uploading} size="large">
            Upload Resume (PDF/DOCX)
          </Button>
        </Upload>
        <p style={{ marginTop: 16, color: '#666' }}>
          Please upload your resume to start the interview process.
        </p>
      </Card>
    )
  }

  if (interview.stage === 'info') {
    return (
      <Card title="Candidate Information" style={{ maxWidth: 600, margin: '0 auto' }}>
        <Form form={form} onFinish={handleInfoSubmit} layout="vertical">
          <Form.Item
            name="name"
            label="Full Name"
            rules={[{ required: true, message: 'Please enter your name' }]}
          >
            <Input placeholder="Enter your full name" />
          </Form.Item>
          <Form.Item
            name="email"
            label="Email"
            rules={[
              { required: true, message: 'Please enter your email' },
              { type: 'email', message: 'Please enter a valid email' }
            ]}
          >
            <Input placeholder="Enter your email" />
          </Form.Item>
          <Form.Item
            name="phone"
            label="Phone Number"
            rules={[{ required: true, message: 'Please enter your phone number' }]}
          >
            <Input placeholder="Enter your phone number" />
          </Form.Item>
          <Form.Item>
            <Button type="primary" htmlType="submit" loading={loading} size="large">
              Start Interview
            </Button>
          </Form.Item>
        </Form>
      </Card>
    )
  }

  if (interview.stage === 'interview') {
    const currentQ = interview.questions[interview.currentQuestion]
    const progress = ((interview.currentQuestion + 1) / interview.questions.length) * 100

    return (
      <div style={{ maxWidth: 800, margin: '0 auto' }}>
        <Card style={{ marginBottom: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h3>Question {interview.currentQuestion + 1} of {interview.questions.length}</h3>
              <Progress percent={progress} showInfo={false} />
            </div>
            <Timer onTimeUp={handleTimeUp} />
          </div>
        </Card>

        <Card className="question-card">
          <div style={{ marginBottom: 16 }}>
            <span className={`difficulty-tag difficulty-${currentQ.difficulty}`}>
              {currentQ.difficulty}
            </span>
          </div>
          <h3>{currentQ.text}</h3>
        </Card>

        <Card>
          <Input.TextArea
            value={currentAnswer}
            onChange={(e) => setCurrentAnswer(e.target.value)}
            placeholder="Type your answer here..."
            rows={6}
            style={{ marginBottom: 16 }}
          />
          <Button
            type="primary"
            icon={<SendOutlined />}
            onClick={handleAnswerSubmit}
            disabled={!currentAnswer.trim()}
          >
            Submit Answer
          </Button>
        </Card>
      </div>
    )
  }

  if (interview.stage === 'completed') {
    return (
      <Card title="Interview Completed!" style={{ maxWidth: 600, margin: '0 auto' }}>
        <div style={{ textAlign: 'center' }}>
          <h2>Final Score: {interview.score}/60</h2>
          <p style={{ fontSize: 16, marginBottom: 24 }}>{interview.summary}</p>
          <Button type="primary" onClick={handleNewInterview} size="large">
            Start New Interview
          </Button>
        </div>
      </Card>
    )
  }

  return null
}

export default IntervieweeTab