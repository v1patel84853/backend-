const express = require('express');
const Project = require('../models/Project');
const Category = require('../models/Category');
const Contact = require('../models/Contact');
const { protect, adminOnly } = require('../middleware/auth');

const router = express.Router();

// GET /api/stats - admin dashboard stats
router.get('/', protect, adminOnly, async (req, res, next) => {
  try {
    const [
      totalProjects,
      totalCategories,
      totalContacts,
      unreadContacts,
      featuredProjects,
      recentProjects,
      recentContacts,
      projectsByCategory,
      projectsByStatus
    ] = await Promise.all([
      Project.countDocuments(),
      Category.countDocuments(),
      Contact.countDocuments(),
      Contact.countDocuments({ status: 'unread' }),
      Project.countDocuments({ featured: true }),
      Project.find().sort('-createdAt').limit(5).populate('category', 'name color'),
      Contact.find().sort('-createdAt').limit(5),
      Category.aggregate([
        {
          $lookup: {
            from: 'projects',
            localField: '_id',
            foreignField: 'category',
            as: 'projects'
          }
        },
        {
          $project: {
            name: 1,
            color: 1,
            count: { $size: '$projects' }
          }
        }
      ]),
      Project.aggregate([
        { $group: { _id: '$status', count: { $sum: 1 } } }
      ])
    ]);

    res.json({
      success: true,
      data: {
        overview: {
          totalProjects,
          totalCategories,
          totalContacts,
          unreadContacts,
          featuredProjects
        },
        recentProjects,
        recentContacts,
        projectsByCategory,
        projectsByStatus
      }
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
