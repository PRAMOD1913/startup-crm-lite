import Lead from '../models/Lead.js';
import { paginatedResponse } from '../utils/apiResponse.js';

/**
 * Get leads with pagination, filtering, and sorting
 * Inputs: req.query { page, limit, sortBy, sortOrder, status, search, source, dateFrom, dateTo }
 * Outputs: paginatedResponse with leads array and pagination info { total, page, limit, pages, hasNext, hasPrev }
 */
export const getLeads = async (req, res, next) => {
  try {
    if (process.env.NODE_ENV === 'development') {
      console.log('Fetching leads for user:', req.user._id);
    }

    let { status, search, source, dateFrom, dateTo, page = 1, limit = 20, sortBy = 'createdAt', sortOrder = 'desc' } = req.query;

    page = parseInt(page) || 1;
    limit = parseInt(limit) || 20;

    const filter = { owner: req.user._id };

    if (status && status !== 'All') {
      filter.status = status;
    }
    
    if (source && source !== 'All') {
      filter.source = source;
    }

    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { company: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } }
      ];
    }
    
    if (dateFrom || dateTo) {
      filter.createdAt = {};
      if (dateFrom) filter.createdAt.$gte = new Date(dateFrom);
      if (dateTo) filter.createdAt.$lte = new Date(dateTo);
    }

    const sort = { [sortBy]: sortOrder === 'asc' ? 1 : -1 };

    const leads = await Lead.find(filter)
      .sort(sort)
      .skip((page - 1) * limit)
      .limit(limit);

    const total = await Lead.countDocuments(filter);
    const pages = Math.ceil(total / limit);

    return res.status(200).json({
      success: true,
      data: leads,
      pagination: {
        total,
        page,
        limit,
        pages,
        hasNext: page < pages,
        hasPrev: page > 1
      }
    });
  } catch (error) {
    next(error);
  }
};

// Create a new lead
// Inputs: req.body (lead fields)
// Outputs: 201 status with created lead
// Side Effects: Creates lead in database, logs in development
export const createLead = async (req, res, next) => {
  try {
    if (process.env.NODE_ENV === 'development') {
      console.log('Creating lead for user:', req.user._id);
    }

    const leadData = {
      ...req.body,
      owner: req.user._id
    };

    const lead = await Lead.create(leadData);

    return res.status(201).json({
      success: true,
      data: lead
    });
  } catch (error) {
    next(error);
  }
};

// Get a single lead by ID
// Inputs: req.params.id
// Outputs: Lead object or 404
// Side Effects: Logs operation in development
export const getLeadById = async (req, res, next) => {
  try {
    if (process.env.NODE_ENV === 'development') {
      console.log(`Fetching lead ${req.params.id} for user:`, req.user._id);
    }

    const lead = await Lead.findOne({ _id: req.params.id, owner: req.user._id });

    if (!lead) {
      return res.status(404).json({ success: false, message: 'Lead not found' });
    }

    return res.status(200).json({ success: true, data: lead });
  } catch (error) {
    next(error);
  }
};

// Update a lead
// Inputs: req.params.id, req.body
// Outputs: Updated lead object or 404
// Side Effects: Updates lead in database, logs in development
export const updateLead = async (req, res, next) => {
  try {
    if (process.env.NODE_ENV === 'development') {
      console.log(`Updating lead ${req.params.id} for user:`, req.user._id);
    }

    const updateData = { ...req.body };
    delete updateData.owner;

    const lead = await Lead.findOneAndUpdate(
      { _id: req.params.id, owner: req.user._id },
      updateData,
      { new: true, runValidators: true }
    );

    if (!lead) {
      return res.status(404).json({ success: false, message: 'Lead not found' });
    }

    return res.status(200).json({ success: true, data: lead });
  } catch (error) {
    next(error);
  }
};

// Update only the status of a lead
// Inputs: req.params.id, req.body { status }
// Outputs: Updated lead object, 400 for invalid status, or 404
// Side Effects: Updates lead status in database, logs in development
export const updateLeadStatus = async (req, res, next) => {
  try {
    if (process.env.NODE_ENV === 'development') {
      console.log(`Updating lead status ${req.params.id} for user:`, req.user._id);
    }

    const { status } = req.body;
    const validStatuses = ['New', 'Contacted', 'Meeting Scheduled', 'Proposal Sent', 'Won', 'Lost'];
    
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status' });
    }

    const lead = await Lead.findOneAndUpdate(
      { _id: req.params.id, owner: req.user._id },
      { status },
      { new: true, runValidators: true }
    );

    if (!lead) {
      return res.status(404).json({ success: false, message: 'Lead not found' });
    }

    return res.status(200).json({ success: true, data: lead });
  } catch (error) {
    next(error);
  }
};

// Delete a lead
// Inputs: req.params.id
// Outputs: 200 with success message or 404
// Side Effects: Deletes lead from database, logs in development
export const deleteLead = async (req, res, next) => {
  try {
    if (process.env.NODE_ENV === 'development') {
      console.log(`Deleting lead ${req.params.id} for user:`, req.user._id);
    }

    const lead = await Lead.findOne({ _id: req.params.id, owner: req.user._id });

    if (!lead) {
      return res.status(404).json({ success: false, message: 'Lead not found' });
    }

    await lead.deleteOne();

    return res.status(200).json({ success: true, message: 'Lead deleted successfully' });
  } catch (error) {
    next(error);
  }
};

/**
 * Get aggregate lead stats in a single database query
 * Inputs: none (uses req.user._id)
 * Outputs: Stats object { totalLeads, statusBreakdown, conversionRate, sourceBreakdown, thisMonthLeads, lastMonthLeads, growthRate }
 */
export const getLeadStats = async (req, res, next) => {
  try {
    if (process.env.NODE_ENV === 'development') {
      console.log('Fetching lead stats for user:', req.user._id);
    }

    const now = new Date();
    const firstDayOfThisMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const firstDayOfLastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);

    const result = await Lead.aggregate([
      { $match: { owner: req.user._id } },
      {
        $facet: {
          statusStats: [
            { $group: { _id: '$status', count: { $sum: 1 } } }
          ],
          sourceStats: [
            { $group: { _id: '$source', count: { $sum: 1 } } }
          ],
          timeStats: [
            {
              $group: {
                _id: null,
                total: { $sum: 1 },
                won: { $sum: { $cond: [{ $eq: ['$status', 'Won'] }, 1, 0] } },
                thisMonth: {
                  $sum: { $cond: [{ $gte: ['$createdAt', firstDayOfThisMonth] }, 1, 0] }
                },
                lastMonth: {
                  $sum: {
                    $cond: [
                      {
                        $and: [
                          { $gte: ['$createdAt', firstDayOfLastMonth] },
                          { $lt: ['$createdAt', firstDayOfThisMonth] }
                        ]
                      }, 1, 0
                    ]
                  }
                }
              }
            }
          ]
        }
      }
    ]);

    const statusBreakdown = {};
    const sourceBreakdown = {};
    let totalLeads = 0;
    let wonLeads = 0;
    let thisMonthLeads = 0;
    let lastMonthLeads = 0;

    if (result[0]) {
      result[0].statusStats.forEach(stat => {
        statusBreakdown[stat._id] = stat.count;
      });

      result[0].sourceStats.forEach(stat => {
        sourceBreakdown[stat._id] = stat.count;
      });

      if (result[0].timeStats.length > 0) {
        const timeData = result[0].timeStats[0];
        totalLeads = timeData.total || 0;
        wonLeads = timeData.won || 0;
        thisMonthLeads = timeData.thisMonth || 0;
        lastMonthLeads = timeData.lastMonth || 0;
      }
    }

    const conversionRate = totalLeads === 0 ? 0 : Number(((wonLeads / totalLeads) * 100).toFixed(1));
    const growthRate = lastMonthLeads === 0 
      ? (thisMonthLeads > 0 ? 100 : 0) 
      : Number((((thisMonthLeads - lastMonthLeads) / lastMonthLeads) * 100).toFixed(1));

    return res.status(200).json({
      success: true,
      data: {
        totalLeads,
        statusBreakdown,
        conversionRate,
        sourceBreakdown,
        thisMonthLeads,
        lastMonthLeads,
        growthRate
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get monthly stats for the last 6 months
 * Inputs: none (uses req.user._id)
 * Outputs: Array of stats [{ month: 'Jan 2025', total: 12, won: 4, lost: 2, conversionRate: 33.3 }, ...]
 */
export const getMonthlyStats = async (req, res, next) => {
  try {
    if (process.env.NODE_ENV === 'development') {
      console.log('Fetching monthly stats for user:', req.user._id);
    }

    const today = new Date();
    // Go back 5 months + current month = 6 months total
    const sixMonthsAgo = new Date(today.getFullYear(), today.getMonth() - 5, 1);

    const monthlyStats = await Lead.aggregate([
      { 
        $match: { 
          owner: req.user._id,
          createdAt: { $gte: sixMonthsAgo }
        } 
      },
      {
        $group: {
          _id: {
            year: { $year: '$createdAt' },
            month: { $month: '$createdAt' }
          },
          total: { $sum: 1 },
          won: { $sum: { $cond: [{ $eq: ['$status', 'Won'] }, 1, 0] } },
          lost: { $sum: { $cond: [{ $eq: ['$status', 'Lost'] }, 1, 0] } }
        }
      },
      {
        $sort: { '_id.year': 1, '_id.month': 1 }
      }
    ]);

    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    
    const formattedStats = monthlyStats.map(stat => {
      const monthName = `${months[stat._id.month - 1]} ${stat._id.year}`;
      const conversionRate = stat.total === 0 ? 0 : Number(((stat.won / stat.total) * 100).toFixed(1));
      
      return {
        month: monthName,
        total: stat.total,
        won: stat.won,
        lost: stat.lost,
        conversionRate
      };
    });

    const finalStats = [];
    for (let i = 5; i >= 0; i--) {
      const d = new Date(today.getFullYear(), today.getMonth() - i, 1);
      const mName = `${months[d.getMonth()]} ${d.getFullYear()}`;
      
      const found = formattedStats.find(r => r.month === mName);
      if (found) {
        finalStats.push(found);
      } else {
        finalStats.push({ 
          month: mName, 
          total: 0, 
          won: 0, 
          lost: 0, 
          conversionRate: 0 
        });
      }
    }

    return res.status(200).json({ success: true, data: finalStats });
  } catch (error) {
    next(error);
  }
};

/**
 * Search leads for autocomplete
 * Inputs: req.query.q, req.query.limit
 * Outputs: Array of leads with _id, name, company, email, status
 */
export const searchLeads = async (req, res, next) => {
  try {
    const q = req.query.q || '';
    const limit = parseInt(req.query.limit) || 5;
    
    if (!q) {
      return res.status(200).json({ success: true, data: [] });
    }

    const filter = {
      owner: req.user._id,
      $or: [
        { name: { $regex: q, $options: 'i' } },
        { company: { $regex: q, $options: 'i' } },
        { email: { $regex: q, $options: 'i' } }
      ]
    };

    const leads = await Lead.find(filter)
      .select('_id name company email status')
      .limit(limit);

    return res.status(200).json({ success: true, data: leads });
  } catch (error) {
    next(error);
  }
};
