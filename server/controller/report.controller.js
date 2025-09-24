const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer');
const { JSONPath } = require('jsonpath-plus');
const assessmentModel = require('../model/assessment.model.js');

const buildHtml = (data, config) => {
    let htmlContent = `
    <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; margin: 40px; color: #333; }
          h1 { color: #0056b3; text-align: center; }
          h2 { color: #0056b3; border-bottom: 2px solid #eee; padding-bottom: 5px; margin-top: 30px;}
          .section { margin-bottom: 20px; }
          .field { display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid #f0f0f0; }
          .field-label { font-weight: bold; }
          .field-value { text-align: right; }
        </style>
      </head>
      <body>
        <h1>${config.reportTitle}</h1>
  `;

    config.sections.forEach(section => {
        htmlContent += `<div class="section"><h2>${section.title}</h2>`;
        section.fields.forEach(field => {
            // Use JSONPath to extract the value from the data
            let value = JSONPath({ path: field.path, json: data });

            // JSONPath returns an array, so we take the first element.
            value = Array.isArray(value) && value.length > 0 ? value[0] : 'N/A';

            // Handle special formatting for combined fields like blood pressure
            if (field.format && field.secondaryPath) {
                let secondaryValue = JSONPath({ path: field.secondaryPath, json: data });
                secondaryValue = Array.isArray(secondaryValue) && secondaryValue.length > 0 ? secondaryValue[0] : 'N/A';
                value = field.format.replace('{value}', value).replace('{secondaryValue}', secondaryValue);
            }

            // Round numeric values to 2 decimal places if they are numbers
            if (typeof value === 'number') {
                value = value.toFixed(2);
            }

            htmlContent += `
        <div class="field">
          <span class="field-label">${field.label}</span>
          <span class="field-value">${value} ${field.unit || ''}</span>
        </div>
      `;
        });
        htmlContent += `</div>`;
    });

    htmlContent += `</body></html>`;
    return htmlContent;
};

const generateReport = async (req, res) => {
    try {
        const { session_id } = req.body;
        if (!session_id) {
            return res.status(400).json({ message: 'session_id is required.' });
        }

        const assessmentData = assessmentModel.findSessionId(session_id);
        if (!assessmentData) {
            return res.status(404).json({ message: 'Assessment data not found for this session_id.' });
        }

        const assessment_id = assessmentData.assessment_id;
        const configPath = path.join(__dirname, `../configs/${assessment_id}.config.json`);

        if (!fs.existsSync(configPath)) {
            return res.status(404).json({ message: `Configuration file not found for assessment_id: ${assessment_id}` });
        }
        const reportConfig = JSON.parse(fs.readFileSync(configPath, 'utf-8'));

        const htmlContent = buildHtml(assessmentData, reportConfig);

        const browser = await puppeteer.launch({ headless: true });
        const page = await browser.newPage();
        await page.setContent(htmlContent, { waitUntil: 'networkidle0' });

        const reportsDir = path.join(__dirname, '../reports');
        if (!fs.existsSync(reportsDir)) {
            fs.mkdirSync(reportsDir);
        }

        const pdfPath = path.join(reportsDir, `report-${session_id}.pdf`);
        await page.pdf({ path: pdfPath, format: 'A4' });
        await browser.close();

        const fileName = `report-${session_id}.pdf`;
        res.status(200).json({
            message: 'PDF generated successfully!',
            downloadUrl: `/reports/${fileName}`
        });
    } catch (error) {
        console.error('Error generating report:', error);
        res.status(500).json({ message: 'Server error during PDF generation.', error: error.message });
    }
};

module.exports = { generateReport };