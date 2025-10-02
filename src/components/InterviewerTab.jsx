import React, { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { Table, Input, Select, Card, Modal, Tag, Button, Space, Popconfirm } from 'antd'
import { SearchOutlined, EyeOutlined, DeleteOutlined } from '@ant-design/icons'
import { setSelectedCandidate, deleteCandidate } from '../store/candidatesSlice'

const { Search } = Input
const { Option } = Select

const InterviewerTab = () => {
  const dispatch = useDispatch()
  const { candidates, selectedCandidate } = useSelector(state => state.candidates)
  const [searchText, setSearchText] = useState('')
  const [sortBy, setSortBy] = useState('score')
  const [detailModalVisible, setDetailModalVisible] = useState(false)

  const filteredAndSortedCandidates = candidates
    .filter(candidate => 
      candidate.name?.toLowerCase().includes(searchText.toLowerCase()) ||
      candidate.email?.toLowerCase().includes(searchText.toLowerCase())
    )
    .sort((a, b) => {
      if (sortBy === 'score') return (b.score || 0) - (a.score || 0)
      if (sortBy === 'name') return (a.name || '').localeCompare(b.name || '')
      if (sortBy === 'timestamp') return new Date(b.timestamp) - new Date(a.timestamp)
      return 0
    })

  const columns = [
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
      render: (text) => text || 'N/A'
    },
    {
      title: 'Email',
      dataIndex: 'email',
      key: 'email',
      render: (text) => text || 'N/A'
    },
    {
      title: 'Phone',
      dataIndex: 'phone',
      key: 'phone',
      render: (text) => text || 'N/A'
    },
    {
      title: 'Score',
      dataIndex: 'score',
      key: 'score',
      render: (score) => (
        <Tag color={score >= 40 ? 'green' : score >= 20 ? 'orange' : 'red'}>
          {score || 0}/60
        </Tag>
      ),
      sorter: true
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status) => (
        <Tag color={status === 'completed' ? 'green' : 'blue'}>
          {status || 'in-progress'}
        </Tag>
      )
    },
    {
      title: 'Date',
      dataIndex: 'timestamp',
      key: 'timestamp',
      render: (timestamp) => timestamp ? new Date(timestamp).toLocaleDateString() : 'N/A'
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_, record) => (
        <Space>
          <Button
            type="primary"
            icon={<EyeOutlined />}
            onClick={() => handleViewDetails(record)}
          >
            View Details
          </Button>
          <Popconfirm
            title="Delete candidate?"
            description="This action cannot be undone."
            onConfirm={() => handleDeleteCandidate(record.id)}
            okText="Yes"
            cancelText="No"
          >
            <Button
              danger
              icon={<DeleteOutlined />}
            >
              Delete
            </Button>
          </Popconfirm>
        </Space>
      )
    }
  ]

  const handleViewDetails = (candidate) => {
    dispatch(setSelectedCandidate(candidate))
    setDetailModalVisible(true)
  }

  const handleCloseModal = () => {
    setDetailModalVisible(false)
    dispatch(setSelectedCandidate(null))
  }

  const handleDeleteCandidate = (id) => {
    dispatch(deleteCandidate(id))
  }

  return (
    <div>
      <Card style={{ marginBottom: 16 }}>
        <Space style={{ width: '100%', justifyContent: 'space-between' }}>
          <Search
            placeholder="Search candidates..."
            allowClear
            enterButton={<SearchOutlined />}
            size="large"
            onSearch={setSearchText}
            onChange={(e) => setSearchText(e.target.value)}
            style={{ width: 300 }}
          />
          <Select
            value={sortBy}
            onChange={setSortBy}
            style={{ width: 200 }}
            size="large"
          >
            <Option value="score">Sort by Score</Option>
            <Option value="name">Sort by Name</Option>
            <Option value="timestamp">Sort by Date</Option>
          </Select>
        </Space>
      </Card>

      <Card title={`Candidates (${filteredAndSortedCandidates.length})`}>
        <Table
          columns={columns}
          dataSource={filteredAndSortedCandidates}
          rowKey="id"
          pagination={{ pageSize: 10 }}
        />
      </Card>

      <Modal
        title="Candidate Details"
        open={detailModalVisible}
        onCancel={handleCloseModal}
        footer={[
          <Button key="close" onClick={handleCloseModal}>
            Close
          </Button>
        ]}
        width={800}
      >
        {selectedCandidate && (
          <div>
            <Card title="Profile" style={{ marginBottom: 16 }}>
              <p><strong>Name:</strong> {selectedCandidate.name}</p>
              <p><strong>Email:</strong> {selectedCandidate.email}</p>
              <p><strong>Phone:</strong> {selectedCandidate.phone}</p>
              <p><strong>Score:</strong> {selectedCandidate.score || 0}/60</p>
              <p><strong>Status:</strong> {selectedCandidate.status}</p>
            </Card>

            {selectedCandidate.summary && (
              <Card title="AI Summary" style={{ marginBottom: 16 }}>
                <p>{selectedCandidate.summary}</p>
              </Card>
            )}

            {selectedCandidate.answers && selectedCandidate.answers.length > 0 && (
              <Card title="Interview Responses">
                {selectedCandidate.answers.map((answer, index) => (
                  <div key={index} style={{ marginBottom: 16, padding: 16, border: '1px solid #f0f0f0', borderRadius: 8 }}>
                    <div style={{ marginBottom: 8 }}>
                      <Tag color={answer.difficulty === 'easy' ? 'green' : answer.difficulty === 'medium' ? 'orange' : 'red'}>
                        {answer.difficulty}
                      </Tag>
                      <span style={{ fontWeight: 'bold' }}>Question {index + 1}</span>
                    </div>
                    <p><strong>Q:</strong> {answer.question}</p>
                    <p><strong>A:</strong> {answer.answer}</p>
                    <p style={{ fontSize: '12px', color: '#666' }}>
                      Time spent: {answer.timeSpent || 0} seconds
                    </p>
                  </div>
                ))}
              </Card>
            )}
          </div>
        )}
      </Modal>
    </div>
  )
}

export default InterviewerTab