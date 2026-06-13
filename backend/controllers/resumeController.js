// Controller for resume scoring logic
const checkScore = (req, res) => {
  try {
    const { resumeText, jobTitle } = req.body;

    // Validation
    if (!resumeText || !jobTitle) {
      return res.status(400).json({
        success: false,
        message: 'Resume text and job title are required'
      });
    }

    let totalScore = 0;
    const resumeLower = resumeText.toLowerCase();
    const jobLower = jobTitle.toLowerCase();

    // Scoring logic
    // 1. Check if resume contains job title
    if (resumeLower.includes(jobLower)) {
      totalScore += 50;
    }

    // 2. Check for key terms
    const keywords = ['experience', 'skills', 'project'];
    const foundKeywords = [];

    keywords.forEach(keyword => {
      if (resumeLower.includes(keyword)) {
        totalScore += 10;
        foundKeywords.push(keyword);
      }
    });

    // Cap at 100
    totalScore = Math.min(totalScore, 100);

    // Generate feedback based on score
    let feedback = '';
    if (totalScore >= 80) {
      feedback = 'Excellent! Your resume looks great.';
    } else if (totalScore >= 50) {
      feedback = 'Good! Consider adding more relevant keywords.';
    } else {
      feedback = 'Needs improvement. Add more details about your experience and skills.';
    }

    res.json({
      success: true,
      score: totalScore,
      feedback: feedback,
      foundKeywords: foundKeywords,
      matchedJobTitle: resumeLower.includes(jobLower)
    });

  } catch (error) {
    console.error('Error in checkScore:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error.message
    });
  }
};

module.exports = {
  checkScore
};
