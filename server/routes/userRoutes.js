// server/routes/userRoutes.js
import express from 'express';
import {checkEmailExists, logingin,checkUsernameExists,addnewuser, deleteuserbyid, getallusers, getuserbyid, updateuser} from '../controller/UserController.js';
 
const userRoutes = express.Router();
userRoutes.get('/check-email', checkEmailExists);
userRoutes.get('/check-username', checkUsernameExists);
userRoutes.get('/', getallusers)
userRoutes.post('/login',logingin)
userRoutes.get('/:id', getuserbyid)
userRoutes.post('/', addnewuser)
userRoutes.put('/:id', updateuser)
userRoutes.delete('/:_id', deleteuserbyid) 
userRoutes.get('/check-email', checkEmailExists);
userRoutes.get('/check-username', checkUsernameExists);
        
export default userRoutes;
