const express = require('express')
const authControllers =require('../controllers/auth.controllers')

const routes = express.Router();


routes.post('/register',authControllers.registerUser)


module.exports = routes;