// Quiz Data - Loaded from MCQs.xml
let quizData = [];

// Function to load and parse XML data
async function loadQuizData() {
    try {
        console.log('Attempting to load quiz data...');
        
        let xmlText;
        
        // Try multiple methods to load the XML
        try {
            // Method 1: Try fetch (works with HTTP server)
            const response = await fetch('MCQs.xml');
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            xmlText = await response.text();
            console.log('Successfully loaded XML via fetch');
        } catch (fetchError) {
            console.warn('Fetch failed, this is expected when running from file://', fetchError);
            
            // Method 2: Try XMLHttpRequest with different settings
            try {
                xmlText = await loadXMLWithXHR();
                console.log('Successfully loaded XML via XMLHttpRequest');
            } catch (xhrError) {
                console.error('XMLHttpRequest also failed:', xhrError);
                throw new Error('Unable to load XML file. Please use an HTTP server.');
            }
        }
        
        if (!xmlText || xmlText.trim().length === 0) {
            throw new Error('XML file is empty or could not be read');
        }
        
        console.log('XML text loaded, length:', xmlText.length);
        
        const parser = new DOMParser();
        const xmlDoc = parser.parseFromString(xmlText, 'text/xml');
        
        // Check for XML parsing errors
        const parserError = xmlDoc.querySelector('parsererror');
        if (parserError) {
            throw new Error('XML parsing error: ' + parserError.textContent);
        }
        
        const questions = xmlDoc.querySelectorAll('question');
        console.log('Found questions in XML:', questions.length);
        
        quizData = [];
        
        questions.forEach((questionElement, index) => {
            try {
                const id = parseInt(questionElement.getAttribute('id'));
                const textElement = questionElement.querySelector('text');
                const optionElements = questionElement.querySelectorAll('option');
                const answerElement = questionElement.querySelector('answer');
                
                // Skip incomplete questions
                if (!textElement || !answerElement || optionElements.length === 0) {
                    console.warn(`Skipping incomplete question ${id || index + 1}`);
                    return;
                }
                
                const text = textElement.textContent.trim();
                const answerText = answerElement.textContent.trim();
                
                // Parse options
                const options = [];
                optionElements.forEach(optionElement => {
                    const letter = optionElement.getAttribute('letter');
                    const optionText = optionElement.textContent.trim();
                    if (letter && optionText) {
                        options.push({ letter, text: optionText });
                    }
                });
                
                // Parse correct answers (handle multiple answers separated by commas)
                const correctAnswer = answerText.split(',').map(a => a.trim()).filter(a => a);
                const multipleChoice = correctAnswer.length > 1 || (text.toLowerCase().includes('choose') && (text.toLowerCase().includes('two') || text.toLowerCase().includes('three') || text.toLowerCase().includes('four')));
                
                // Only add questions with valid data
                if (text && options.length > 0 && correctAnswer.length > 0) {
                    quizData.push({
                        id: id || index + 1,
                        text,
                        options,
                        correctAnswer,
                        multipleChoice
                    });
                }
            } catch (questionError) {
                console.error(`Error processing question ${index + 1}:`, questionError);
            }
        });
        
        console.log(`Successfully loaded ${quizData.length} questions from XML`);
        
        if (quizData.length === 0) {
            throw new Error('No valid questions found in XML file');
        }
        
        return true;
    } catch (error) {
        console.error('Error loading quiz data:', error);
        console.error('Error details:', {
            message: error.message,
            stack: error.stack
        });
        return false;
    }
}

// Alternative XML loading method using XMLHttpRequest
function loadXMLWithXHR() {
    return new Promise((resolve, reject) => {
        const xhr = new XMLHttpRequest();
        
        xhr.onreadystatechange = function() {
            if (xhr.readyState === 4) {
                if (xhr.status === 200 || xhr.status === 0) { // status 0 for local files
                    resolve(xhr.responseText);
                } else {
                    reject(new Error(`XMLHttpRequest failed with status: ${xhr.status}`));
                }
            }
        };
        
        xhr.onerror = function() {
            reject(new Error('XMLHttpRequest error occurred'));
        };
        
        try {
            xhr.open('GET', 'MCQs.xml', true);
            xhr.send();
        } catch (error) {
            reject(error);
        }
    });
}
