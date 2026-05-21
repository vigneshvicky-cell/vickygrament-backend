const express = require('express');
const {
  getDresses,
  getDress,
  createDress,
  updateDress,
  deleteDress
} = require('../controllers/dressController');

const router = express.Router();

router
  .route('/')
  .get(getDresses)
  .post(createDress);

router
  .route('/:id')
  .get(getDress)
  .put(updateDress)
  .delete(deleteDress);

module.exports = router;
