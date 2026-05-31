const express = require('express');
const { body, query, validationResult } = require('express-validator');
const Project = require('../models/Project');
const { protect, adminOnly } = require('../middleware/auth');
const upload = require('../middleware/upload');

const router = express.Router();

// GET /api/projects - public with search, filter, pagination
router.get('/', async (req, res, next) => {
  try {
    const {
      page = 1,
      limit = 12,
      category,
      status,
      featured,
      search,
      sort = '-createdAt'
    } = req.query;

    const filter = {};
    if (category) filter.category = category;
    if (status) filter.status = status;
    if (featured === 'true') filter.featured = true;
    if (search) {
      filter.$text = { $search: search };
    }

    const total = await Project.countDocuments(filter);
    const projects = await Project.find(filter)
      .populate('category', 'name slug color icon')
      .sort(sort)
      .skip((parseInt(page) - 1) * parseInt(limit))
      .limit(parseInt(limit));

    res.json({
      success: true,
      data: projects,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / parseInt(limit))
      }
    });
  } catch (error) {
    next(error);
  }
});

// GET /api/projects/featured
router.get('/featured', async (req, res, next) => {
  try {
    const projects = await Project.find({ featured: true })
      .populate('category', 'name slug color icon')
      .sort('-createdAt')
      .limit(6);
    res.json({ success: true, data: projects });
  } catch (error) {
    next(error);
  }
});

// GET /api/projects/:slug
router.get('/:slug', async (req, res, next) => {
  try {
    const project = await Project.findOne({ slug: req.params.slug })
      .populate('category', 'name slug color icon');

    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }
    res.json({ success: true, data: project });
  } catch (error) {
    next(error);
  }
});

// POST /api/projects - admin only
router.post('/', protect, adminOnly, upload.fields([
  { name: 'thumbnail', maxCount: 1 },
  { name: 'images', maxCount: 10 }
]), [
  body('title').trim().notEmpty().withMessage('Title is required'),
  body('description').trim().notEmpty().withMessage('Description is required'),
  body('shortDescription').trim().notEmpty().withMessage('Short description is required'),
  body('category').notEmpty().withMessage('Category is required')
], async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    const projectData = { ...req.body };

    // Parse JSON string fields
    if (typeof projectData.technologies === 'string') {
      projectData.technologies = JSON.parse(projectData.technologies);
    }
    if (typeof projectData.features === 'string') {
      projectData.features = JSON.parse(projectData.features);
    }

    // Handle file uploads
    if (req.files?.thumbnail) {
      projectData.thumbnail = '/uploads/' + req.files.thumbnail[0].filename;
    }
    if (req.files?.images) {
      projectData.images = req.files.images.map(f => '/uploads/' + f.filename);
    }

    const project = await Project.create(projectData);
    await project.populate('category', 'name slug color icon');

    res.status(201).json({ success: true, data: project });
  } catch (error) {
    next(error);
  }
});

// PUT /api/projects/:id - admin only
router.put('/:id', protect, adminOnly, upload.fields([
  { name: 'thumbnail', maxCount: 1 },
  { name: 'images', maxCount: 10 }
]), async (req, res, next) => {
  try {
    const projectData = { ...req.body };

    if (typeof projectData.technologies === 'string') {
      projectData.technologies = JSON.parse(projectData.technologies);
    }
    if (typeof projectData.features === 'string') {
      projectData.features = JSON.parse(projectData.features);
    }

    if (req.files?.thumbnail) {
      projectData.thumbnail = '/uploads/' + req.files.thumbnail[0].filename;
    }
    if (req.files?.images) {
      projectData.images = req.files.images.map(f => '/uploads/' + f.filename);
    }

    const project = await Project.findByIdAndUpdate(req.params.id, projectData, {
      new: true,
      runValidators: true
    }).populate('category', 'name slug color icon');

    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }

    res.json({ success: true, data: project });
  } catch (error) {
    next(error);
  }
});

// DELETE /api/projects/:id - admin only
router.delete('/:id', protect, adminOnly, async (req, res, next) => {
  try {
    const project = await Project.findByIdAndDelete(req.params.id);
    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }
    res.json({ success: true, message: 'Project deleted' });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
