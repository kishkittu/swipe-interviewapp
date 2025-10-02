import React, { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { Tabs, Modal } from 'antd'
import IntervieweeTab from './components/IntervieweeTab'
import InterviewerTab from './components/InterviewerTab'
import { setPaused } from './store/interviewSlice'

const { TabPane } = Tabs

function App() {
  const dispatch = useDispatch()
  const { isPaused, isActive, currentCandidate } = useSelector(state => state.interview)

  useEffect(() => {
    // Show welcome back modal if there's an unfinished session
    if (isActive && currentCandidate && !isPaused) {
      dispatch(setPaused(true))
    }
  }, [])

  const handleResumeInterview = () => {
    dispatch(setPaused(false))
  }

  return (
    <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
      <h1 style={{ textAlign: 'center', marginBottom: '30px' }}>
        AI Interview Assistant
      </h1>
      
      <Tabs defaultActiveKey="interviewee" size="large">
        <TabPane tab="Interviewee (Chat)" key="interviewee">
          <IntervieweeTab />
        </TabPane>
        <TabPane tab="Interviewer (Dashboard)" key="interviewer">
          <InterviewerTab />
        </TabPane>
      </Tabs>

      <Modal
        title="Welcome Back!"
        open={isPaused && isActive}
        onOk={handleResumeInterview}
        onCancel={handleResumeInterview}
        okText="Resume Interview"
        cancelText="Continue Later"
      >
        <p>You have an unfinished interview session. Would you like to resume?</p>
        {currentCandidate && (
          <p><strong>Candidate:</strong> {currentCandidate.name}</p>
        )}
      </Modal>
    </div>
  )
}

export default App