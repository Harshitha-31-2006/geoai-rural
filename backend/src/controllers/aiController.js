const Complaint = require('../models/Complaint');
const AIInsight = require('../models/AIInsight');
const { generateComplaintInsight, generateCategoryInsights } = require('../services/aiService');
const { CATEGORY_TRANSLATIONS, STATUS_TRANSLATIONS } = require('../services/aiQueryEngine');
const { localizeInsight } = require('../services/aiLocalization');

const CATEGORIES = ['Water Supply', 'Road Problems', 'Sanitation & Drainage', 'Electricity', 'Healthcare', 'Education', 'Public Issues', 'Other'];

// POST /api/ai/complaint-insight (government officer inspecting a specific complaint)
const getComplaintInsight = async (req, res) => {
  try {
    const { complaintId, language = req.query.language || 'en' } = req.body;
    if (!complaintId) {
      return res.status(400).json({ success: false, message: 'Complaint ID required.' });
    }

    const complaint = await Complaint.findOne({
      $or: [
        { complaintId },
        { _id: complaintId.length === 24 ? complaintId : undefined },
      ].filter(Boolean),
    });

    if (!complaint) {
      return res.status(404).json({ success: false, message: 'Complaint not found.' });
    }

    // Check if valid insight already exists and description hasn't changed
    const existing = complaint.aiInsight;
    let insight;
    if (existing && existing.problemIdentified && existing.analysis) {
      insight = existing;
    } else {
      insight = await generateComplaintInsight(complaint, language);
      complaint.aiInsight = insight;
      await complaint.save();
    }

    // Also persist in AIInsight collection for indexing
    await AIInsight.findOneAndUpdate(
      { complaintId: complaint._id },
      {
        complaintId: complaint._id,
        complaintCode: complaint.complaintId,
        category: complaint.category,
        district: complaint.district,
        mandal: complaint.mandal,
        village: complaint.village,
        affectedLocation: insight.affectedLocation,
        problemIdentified: insight.problemIdentified,
        analysis: insight.analysis,
        recommendedSolution: insight.recommendedSolution,
        immediateAction: insight.immediateAction,
        suggestedDepartment: insight.suggestedDepartment,
        priority: insight.priority,
        estimatedResolution: insight.estimatedResolution,
        possibleCauses: insight.possibleCauses,
        resolutionSteps: insight.resolutionSteps,
        isAIGenerated: insight.isAIGenerated,
        aiModel: insight.aiModel,
        supportingData: {
          complaintId: complaint.complaintId,
          category: complaint.category,
          description: complaint.description,
          citizenName: complaint.citizenName,
          district: complaint.district,
          mandal: complaint.mandal,
          village: complaint.village,
          date: complaint.date || complaint.createdAt,
          status: complaint.status,
        },
        generatedAt: new Date(),
      },
      { upsert: true, new: true }
    );

    const localizedInsight = language !== 'en' ? localizeInsight(insight, language) : insight;
    res.json({ success: true, insight: localizedInsight, complaintId: complaint.complaintId });
  } catch (error) {
    console.error('AI insight error:', error);
    res.status(500).json({ success: false, message: 'Failed to generate AI insight.' });
  }
};

// GET /api/ai/insights (government - AI Insights & Decision Support Page)
const getCategoryInsights = async (req, res) => {
  try {
    const { category, refresh, language = 'en' } = req.query;
    const filter = {};
    if (category && category !== 'All') {
      filter.category = category;
    }

    // Retrieve active complaints from MongoDB
    const complaints = await Complaint.find(filter)
      .sort({ createdAt: -1 })
      .limit(50);

    const insights = [];

    for (const complaint of complaints) {
      let insight = complaint.aiInsight;

      // Generate if missing or if forced refresh requested
      if (!insight || !insight.problemIdentified || refresh === 'true') {
        insight = await generateComplaintInsight(complaint, language);
        complaint.aiInsight = insight;
        await complaint.save();
      }

      const rawCat = complaint.category || 'Other';
      const rawSt = complaint.status || 'Pending';
      const localizedCategory = (language !== 'en' && CATEGORY_TRANSLATIONS[rawCat]?.[language])
        ? CATEGORY_TRANSLATIONS[rawCat][language]
        : rawCat;
      const localizedStatus = (language !== 'en' && STATUS_TRANSLATIONS[rawSt]?.[language])
        ? STATUS_TRANSLATIONS[rawSt][language]
        : rawSt;

      // Localize the insight fields for requested language
      const locInsight = language !== 'en' ? localizeInsight(insight, language) : insight;

      insights.push({
        _id: complaint._id,
        complaintId: complaint.complaintId,
        category: localizedCategory,
        problemIdentified: locInsight.problemIdentified,
        analysis: locInsight.analysis,
        recommendedSolution: locInsight.recommendedSolution,
        immediateAction: locInsight.immediateAction,
        suggestedDepartment: locInsight.suggestedDepartment,
        priority: locInsight.priority || 'Medium',
        estimatedResolution: locInsight.estimatedResolution || (language === 'te' ? '2-4 రోజులు' : language === 'hi' ? '2-4 दिन' : '2-4 days'),
        possibleCauses: locInsight.possibleCauses || [],
        resolutionSteps: locInsight.resolutionSteps || [],
        affectedLocation: locInsight.affectedLocation || `${complaint.village ? complaint.village + ', ' : ''}${complaint.mandal ? complaint.mandal + ', ' : ''}${complaint.district}, Andhra Pradesh`,
        supportingData: {
          complaintId: complaint.complaintId,
          category: localizedCategory,
          description: complaint.description,
          citizenName: complaint.citizenName || 'Citizen',
          district: complaint.district,
          mandal: complaint.mandal,
          village: complaint.village,
          date: complaint.date || complaint.createdAt,
          status: localizedStatus,
        },
        isAIGenerated: insight.isAIGenerated || false,
        aiModel: insight.aiModel || 'GeoAI Intelligence Engine',
        generatedAt: insight.generatedAt || complaint.createdAt,
        // Backward compatibility
        complaintCount: 1,
        pattern: locInsight.analysis,
        recommendation: locInsight.recommendedSolution,
        suggestedAction: locInsight.immediateAction,
        affectedAreas: [complaint.district],
      });
    }

    res.json({
      success: true,
      count: insights.length,
      insights,
    });
  } catch (error) {
    console.error('AI Insights retrieval error:', error);
    res.status(500).json({ success: false, message: 'Failed to generate AI insights.' });
  }
};

// POST /api/ai/ask (government officer interactive natural language Q&A)
const askAIQuestion = async (req, res) => {
  try {
    const { question, context, language = 'en' } = req.body;

    if (!question || typeof question !== 'string' || !question.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid question in natural language.',
      });
    }

    const { processOfficerQuestion } = require('../services/aiQueryEngine');
    const answer = await processOfficerQuestion(question.trim(), {
      user: req.user,
      context,
      language: language || (context && context.language) || 'en',
    });

    res.json({
      success: true,
      question: question.trim(),
      answer,
    });
  } catch (error) {
    console.error('AI Question answering error:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to process AI question.',
    });
  }
};

module.exports = { getComplaintInsight, getCategoryInsights, askAIQuestion };
