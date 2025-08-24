const express = require('express');
const Plant = require('../models/Plant');
const router = express.Router();

// Get all plants
router.get('/', async (req, res) => {
  try {
    const plants = await Plant.find();
    res.json(plants);
  } catch (error) {
    console.error('Error fetching plants:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get plant by ID
router.get('/:id', async (req, res) => {
  try {
    const plant = await Plant.findById(req.params.id);
    if (!plant) {
      return res.status(404).json({ message: 'Plant not found' });
    }
    res.json(plant);
  } catch (error) {
    console.error('Error fetching plant:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Add new plant (admin only)
router.post('/', async (req, res) => {
  try {
    // Check if user is admin (this would typically be handled by middleware)
    const { name, category, price, image, description, stock } = req.body;

    const newPlant = new Plant({
      name,
      category,
      price,
      image,
      description,
      stock,
    });

    await newPlant.save();
    res.status(201).json(newPlant);
  } catch (error) {
    console.error('Error adding plant:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update plant (admin only)
router.put('/:id', async (req, res) => {
  try {
    const updatedPlant = await Plant.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    
    if (!updatedPlant) {
      return res.status(404).json({ message: 'Plant not found' });
    }
    
    res.json(updatedPlant);
  } catch (error) {
    console.error('Error updating plant:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete plant (admin only)
router.delete('/:id', async (req, res) => {
  try {
    const deletedPlant = await Plant.findByIdAndDelete(req.params.id);
    
    if (!deletedPlant) {
      return res.status(404).json({ message: 'Plant not found' });
    }
    
    res.json({ message: 'Plant deleted successfully' });
  } catch (error) {
    console.error('Error deleting plant:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
