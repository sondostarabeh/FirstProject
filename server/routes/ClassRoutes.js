import express from 'express'
import {getClassById, getAllClasses,addNewClass, deleteClassById,updateClassById } from '../controller/ClassController.js'
const classRoutes=express.Router()
classRoutes.get('/',getAllClasses)
classRoutes.post('/',addNewClass)
classRoutes.delete('/:id',deleteClassById)
classRoutes.get('/:id',getClassById)
classRoutes.put('/:id', updateClassById);

export default classRoutes