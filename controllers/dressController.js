const Dress = require('../models/dressModel');

// @desc    Get all dresses
// @route   GET /api/dresses
exports.getDresses = async (req, res, next) => {
  try {
    const dresses = await Dress.getAll();
    res.status(200).json({
      success: true,
      count: dresses.length,
      data: dresses
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get single dress
// @route   GET /api/dresses/:id
exports.getDress = async (req, res, next) => {
  try {
    const dress = await Dress.getById(req.params.id);
    if (!dress) {
      return res.status(404).json({
        success: false,
        message: 'Dress not found'
      });
    }
    res.status(200).json({
      success: true,
      data: dress
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Create new dress
// @route   POST /api/dresses
exports.createDress = async (req, res, next) => {
  try {
    const { name, price } = req.body;
    if (!name || !price) {
      return res.status(400).json({
        success: false,
        message: 'Please provide name and price'
      });
    }

    const dressId = await Dress.create(req.body);
    const dress = await Dress.getById(dressId);

    res.status(201).json({
      success: true,
      data: dress
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Update dress
// @route   PUT /api/dresses/:id
exports.updateDress = async (req, res, next) => {
  try {
    const dress = await Dress.getById(req.params.id);
    if (!dress) {
      return res.status(404).json({
        success: false,
        message: 'Dress not found'
      });
    }

    const updated = await Dress.update(req.params.id, req.body);
    const updatedDress = await Dress.getById(req.params.id);

    res.status(200).json({
      success: true,
      data: updatedDress
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Delete dress
// @route   DELETE /api/dresses/:id
exports.deleteDress = async (req, res, next) => {
  try {
    const dress = await Dress.getById(req.params.id);
    if (!dress) {
      return res.status(404).json({
        success: false,
        message: 'Dress not found'
      });
    }

    await Dress.delete(req.params.id);
    res.status(200).json({
      success: true,
      data: {}
    });
  } catch (err) {
    next(err);
  }
};
