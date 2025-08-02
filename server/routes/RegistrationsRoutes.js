// server/routes/registrationRoutes.js
import express from 'express';
import {
  createRegistration,
  deleteRegistrationforUser,
  deleteRegistrationsByClassId,
  getRegistrationsByName,
  getAllRegistrations,
  getRegistrationsByClassId,
  getRegistrationsForUser,
  deleteAllRegistrations,
} from '../controller/RegistrationController.js'

const router = express.Router();
router.get('/by-user', getRegistrationsForUser);
router.post('/', createRegistration);
router.delete('/deleteAll', deleteAllRegistrations);
router.delete('/:_id', deleteRegistrationforUser);
router.delete('/class/:classId', deleteRegistrationsByClassId);
router.get('/name/:fullName', getRegistrationsByName);
router.get('/', getAllRegistrations);
router.get('/class/:classId', getRegistrationsByClassId);

export default router;
