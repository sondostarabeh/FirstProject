// server/routes/userRoutes.js
import express from 'express';
import {checkUsername, logingin,checkemail,addnewuser, deleteuserbyid, getallusers, getuserbyid, updateuser} from '../controller/UserController.js';
 
const userRoutes = express.Router();
userRoutes.get('/', getallusers)
userRoutes.get('/check-username', checkUsername);
userRoutes.post('/login',logingin)
userRoutes.get('/check-email', checkemail); // 👈 חדש
userRoutes.get('/:id', getuserbyid)
userRoutes.post('/', addnewuser)
userRoutes.put('/:_id', updateuser)
userRoutes.delete('/:_id', deleteuserbyid) 


export default userRoutes;
