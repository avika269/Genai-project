const pdfParse = require("pdf-parse")
const interviewReportModel = require("../models/interviewReport.model")

async function generateInterviewReportController(re,res){
  const resumeFile = req.file

  const resumeContent = pdfParse(req.file.buffer)
  const {selfDescription,jobDescription}=req.body

  const interviewReportByAi = await generateInterviewReport({
    resume:resumeContent,
    selfDescription,
    jobDescription
  })

  const interviewReport = await interviewReportModel.create({
    user:req.user.id,
    resume:resumeContent,
    seldDescription,
    jobDescription,
    ...interviewReportByAi
  })

  re.status(201).json({
    message:"Interview report generated successfully",
    interviewReport
  })
}


module.exports = {}