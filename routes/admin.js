const express = require('express');
const router = express.Router();
const Project = require('../models/Project');
const Skill = require('../models/Skill');

// Projects Admin Page
router.get('/admin/projects', async (req, res) => {
  const projects = await Project.find();
  res.render('admin_projects', { projects, activeTab: 'projects' });
});

// Add Project
router.post('/admin/projects', async (req, res) => {
  const { title, description, link } = req.body;
  await Project.create({ title, description, link });
  res.redirect('/admin/projects');
});

// Delete Project
router.post('/admin/projects/delete/:id', async (req, res) => {
  await Project.findByIdAndDelete(req.params.id);
  res.redirect('/admin/projects');
});

// Skills Admin Page
router.get('/admin/skills', async (req, res) => {
  const skills = await Skill.find();
  res.render('admin_skills', { skills, activeTab: 'skills' });
});

// Add Skill
router.post('/admin/skills', async (req, res) => {
  const { name, level } = req.body;
  await Skill.create({ name, level });
  res.redirect('/admin/skills');
});

// Delete Skill
router.post('/admin/skills/delete/:id', async (req, res) => {
  await Skill.findByIdAndDelete(req.params.id);
  res.redirect('/admin/skills');
});

// Redirect root to projects admin
router.get('/', (req, res) => {
  res.redirect('/admin/projects');
});

module.exports = router; 