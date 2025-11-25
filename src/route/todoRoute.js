import express from 'express'
import { createTodo, getAll } from '../controller/todoController.js'

const todoRoute = express.Router()

todoRoute.post('/create', createTodo)
todoRoute.get('/getAll', getAll)

export default todoRoute





// crud
//create: post
//read: get
//update : put / patch
//delete : delete