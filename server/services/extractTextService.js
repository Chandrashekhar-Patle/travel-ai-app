const fs = require("fs");

const pdfParse = require("pdf-parse");

const Tesseract = require("tesseract.js");


const extractTextFromFile = async (filePath, mimetype) => {

    try {

        // PDF Extraction
        if (mimetype === "application/pdf") {

            const dataBuffer = fs.readFileSync(filePath);

            const pdfData = await pdfParse(dataBuffer);

            return pdfData.text;

        }

        // Image OCR
        else if (mimetype.startsWith("image/")) {

            const result = await Tesseract.recognize(
                filePath,
                "eng"
            );

            return result.data.text;

        }

        else {

            return "Unsupported file type";

        }

    } catch (error) {

        console.log(error);

        return "Text extraction failed";

    }

};

module.exports = extractTextFromFile;