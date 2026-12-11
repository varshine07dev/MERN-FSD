
const express = require('express');
const router = express.Router();

const {
    addUser,
    getAllUsers,
    getAUser,
    updateUser,
    deleteUser
} = require('../controller/userController');

router.post('/', addUser);

router.get('/', getAllUsers);

router.get('/:id', getAUser);

router.patch('/:id', updateUser);

router.delete('/:id', deleteUser);

module.exports = router;


const express = require('express');
const router = express.Router();

const {
    addUser,
    getAllUsers,
    getAUser,
    updateUser,
    deleteUser
} = require('../controller/userController');

router.post('/', addUser);
router.get('/', getAllUsers);
router.get('/:id', getAUser);
router.patch('/:id', updateUser);
router.delete('/:id', deleteUser);

module.exports = router;
