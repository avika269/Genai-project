
const pdfParse = require("pdf-parse");
const interviewReportModel = require("../models/interviewReport.model");

// Import your AI function from its actual file
// const { generateInterviewReport } = require("../services/interview.service");

async function generateInterviewReportController(req, res) {
    try {
        const resumeFile = req.file;

        if (!resumeFile) {
            return res.status(400).json({
                message: "Resume PDF is required"
            });
        }

        const resumeContent = await (
            new pdfParse.PDFParse(Uint8Array(resumeFile.buffer))
        ).getText();

        const { selfDescription, jobDescription } = req.body;

        const interviewReportByAi = await generateInterviewReport({
            resume: resumeContent.text,
            selfDescription,
            jobDescription
        });

        const interviewReport = await interviewReportModel.create({
            user: req.user.id,
            resume: resumeContent.text,
            selfDescription,
            jobDescription,
            ...interviewReportByAi
        });

        return res.status(201).json({
            message: "Interview report generated successfully",
            interviewReport
        });

    } catch (error) {
        console.error("Interview report error:", error);

        return res.status(500).json({
            message: "Failed to generate interview report"
        });
    }
}

module.exports = {
    generateInterviewReportController
};
