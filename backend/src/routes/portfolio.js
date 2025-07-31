// Portfolio API Routes
const express = require('express');
const { ObjectId } = require('mongodb');
const Joi = require('joi');
const { client } = require('../database/connection');

const router = express.Router();
const dbName = 'portfolioManagement';
const collectionName = 'portfolioItems';

// Validation schema for portfolio items
const portfolioItemSchema = Joi.object({
  stockTicker: Joi.string().pattern(/^[A-Z0-9]{1,10}$/).required(),
  volume: Joi.number().min(0).required()
});

// GET /api/v1/portfolio - Get all portfolio items
router.get('/', async (req, res) => {
  try {
    const db = client.db(dbName);
    const collection = db.collection(collectionName);
    
    const portfolioItems = await collection.find({}).sort({ createdAt: -1 }).toArray();
    
    res.json({
      success: true,
      count: portfolioItems.length,
      data: portfolioItems
    });
  } catch (error) {
    console.error('Error fetching portfolio items:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch portfolio items'
    });
  }
});

// GET /api/v1/portfolio/:id - Get specific portfolio item
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    if (!ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid portfolio item ID'
      });
    }
    
    const db = client.db(dbName);
    const collection = db.collection(collectionName);
    
    const portfolioItem = await collection.findOne({ _id: new ObjectId(id) });
    
    if (!portfolioItem) {
      return res.status(404).json({
        success: false,
        error: 'Portfolio item not found'
      });
    }
    
    res.json({
      success: true,
      data: portfolioItem
    });
  } catch (error) {
    console.error('Error fetching portfolio item:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch portfolio item'
    });
  }
});

// POST /api/v1/portfolio - Create new portfolio item
router.post('/', async (req, res) => {
  try {
    // Validate request body
    const { error, value } = portfolioItemSchema.validate(req.body);
    if (error) {
      return res.status(400).json({
        success: false,
        error: error.details[0].message
      });
    }
    
    const db = client.db(dbName);
    const collection = db.collection(collectionName);
    
    // Check if stock ticker already exists
    const existingItem = await collection.findOne({ stockTicker: value.stockTicker });
    if (existingItem) {
      return res.status(409).json({
        success: false,
        error: 'Portfolio item with this stock ticker already exists'
      });
    }
    
    // Create new portfolio item
    const newItem = {
      ...value,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    
    const result = await collection.insertOne(newItem);
    const createdItem = await collection.findOne({ _id: result.insertedId });
    
    res.status(201).json({
      success: true,
      data: createdItem
    });
  } catch (error) {
    console.error('Error creating portfolio item:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to create portfolio item'
    });
  }
});

// PUT /api/v1/portfolio/:id - Update portfolio item
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    if (!ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid portfolio item ID'
      });
    }
    
    // Validate request body
    const { error, value } = portfolioItemSchema.validate(req.body);
    if (error) {
      return res.status(400).json({
        success: false,
        error: error.details[0].message
      });
    }
    
    const db = client.db(dbName);
    const collection = db.collection(collectionName);
    
    // Check if item exists
    const existingItem = await collection.findOne({ _id: new ObjectId(id) });
    if (!existingItem) {
      return res.status(404).json({
        success: false,
        error: 'Portfolio item not found'
      });
    }
    
    // Update the item
    const updateData = {
      ...value,
      updatedAt: new Date()
    };
    
    await collection.updateOne(
      { _id: new ObjectId(id) },
      { $set: updateData }
    );
    
    const updatedItem = await collection.findOne({ _id: new ObjectId(id) });
    
    res.json({
      success: true,
      data: updatedItem
    });
  } catch (error) {
    console.error('Error updating portfolio item:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to update portfolio item'
    });
  }
});

// DELETE /api/v1/portfolio/:id - Delete portfolio item
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    if (!ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid portfolio item ID'
      });
    }
    
    const db = client.db(dbName);
    const collection = db.collection(collectionName);
    
    // Check if item exists
    const existingItem = await collection.findOne({ _id: new ObjectId(id) });
    if (!existingItem) {
      return res.status(404).json({
        success: false,
        error: 'Portfolio item not found'
      });
    }
    
    // Delete the item
    await collection.deleteOne({ _id: new ObjectId(id) });
    
    res.json({
      success: true,
      message: 'Portfolio item deleted successfully',
      data: existingItem
    });
  } catch (error) {
    console.error('Error deleting portfolio item:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to delete portfolio item'
    });
  }
});

// GET /api/v1/portfolio/stats/summary - Get portfolio summary
router.get('/stats/summary', async (req, res) => {
  try {
    const db = client.db(dbName);
    const collection = db.collection(collectionName);
    
    const summary = await collection.aggregate([
      {
        $group: {
          _id: null,
          totalHoldings: { $sum: "$volume" },
          uniqueStocks: { $sum: 1 },
          stockList: { $push: "$stockTicker" },
          averageHolding: { $avg: "$volume" }
        }
      }
    ]).toArray();
    
    const result = summary[0] || {
      totalHoldings: 0,
      uniqueStocks: 0,
      stockList: [],
      averageHolding: 0
    };
    
    res.json({
      success: true,
      data: result
    });
  } catch (error) {
    console.error('Error fetching portfolio summary:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch portfolio summary'
    });
  }
});

module.exports = router;
