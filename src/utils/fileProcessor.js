// Simple text extraction for demo purposes
export const extractTextFromPDF = async (file) => {
  return new Promise((resolve) => {
    const reader = new FileReader()
    reader.onload = () => {
      // Mock PDF text extraction - in real app, use pdf-parse or similar
      const mockText = `
        John Doe
        Software Engineer
        Email: john.doe@email.com
        Phone: +1-555-0123
        Experience: 5 years in full-stack development
        Skills: React, Node.js, JavaScript, Python
      `
      resolve(mockText)
    }
    reader.readAsArrayBuffer(file)
  })
}

export const extractTextFromDOCX = async (file) => {
  return new Promise((resolve) => {
    const reader = new FileReader()
    reader.onload = () => {
      // Mock DOCX text extraction - in real app, use mammoth or similar
      const mockText = `
        Jane Smith
        Full Stack Developer
        Email: jane.smith@email.com
        Phone: +1-555-0456
        Experience: 3 years in web development
        Skills: React, Express, MongoDB, TypeScript
      `
      resolve(mockText)
    }
    reader.readAsArrayBuffer(file)
  })
}

export const extractCandidateInfo = (text) => {
  const emailRegex = /[\w\.-]+@[\w\.-]+\.\w+/g
  const phoneRegex = /[\+]?[1-9]?[\d\s\-\(\)]{10,}/g
  const nameRegex = /^([A-Z][a-z]+ [A-Z][a-z]+)/m
  
  const email = text.match(emailRegex)?.[0] || ''
  const phone = text.match(phoneRegex)?.[0] || ''
  const name = text.match(nameRegex)?.[0] || ''
  
  return { name, email, phone }
}