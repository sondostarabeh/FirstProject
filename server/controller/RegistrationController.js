// server/controllers/registrationController.js
import Registration from '../models/Registration.js';

// יצירת הרשמה חדשה עם בדיקת מייל כפול

export const createRegistration = async (req, res) => {
  const { userId, classId } = req.body;

  try {
    // בדיקה אם המשתמש כבר רשום לחוג הזה
    const existingRegistration = await Registration.findOne({ userId, classId });
console.log(existingRegistration)
    if (existingRegistration) {
      return res.status(400).json({ message: 'כבר נרשמת לחוג הזה' });
    }

    // יצירת הרשמה חדשה
    const newRegistration = new Registration(req.body);
    await newRegistration.save();

    res.status(201).json({ message: 'ההרשמה נשמרה בהצלחה!' });
  } catch (error) {
    console.error('שגיאה ביצירת הרשמה:', error);
    res.status(500).json({ message: 'שגיאה בשרת' });
  }
};
export const deleteAllRegistrations = async (req, res) => {
  try {
    const result = await Registration.deleteMany({});
    res.json({
      message: 'כל ההרשמות נמחקו בהצלחה',
      deletedCount: result.deletedCount,
    });
  } catch (error) {
    console.error('שגיאה במחיקת כל ההרשמות:', error);
    res.status(500).json({ message: 'שגיאה בשרת במחיקת כל ההרשמות' });
  }
};
// מחיקת הרשמה לפי _id
export const deleteRegistrationforUser = async (req, res) => {
  const { _id } = req.params;
  console.log(_id,"id from the controller")

  try {
    const deleted = await Registration.findByIdAndDelete(_id);
    if (!deleted) {
      return res.status(404).json({ message: 'הרשמה לא נמצאה למחיקה' });
    }
    res.json({ message: 'ההרשמה נמחקה בהצלחה' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'שגיאה בשרת במחיקת ההרשמה' });
  }
};

// מחיקת כל ההרשמות לפי classId
export const deleteRegistrationsByClassId = async (req, res) => {
  const { classId } = req.params;

  try {
    const result = await Registration.deleteMany({ classId });
    if (result.deletedCount === 0) {
      return res.status(404).json({ message: 'לא נמצאו הרשמות למחיקה עם classId זה' });
    }
    res.json({ message: `נמחקו ${result.deletedCount} הרשמות עם classId: ${classId}` });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'שגיאה בשרת במחיקת הרשמות', error: err.message });
  }
};

// שליפה לפי שם מלא
export const getRegistrationsByName = async (req, res) => {
  const { fullName } = req.params;

  try {
    const registrations = await Registration.find({ fullName });
    if (registrations.length === 0) {
      return res.status(404).json({ message: 'לא נמצאו הרשמות עם השם המבוקש' });
    }
    res.json(registrations);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'שגיאה בשרת', details: err.message });
  }
};

// שליפת כל ההרשמות
export const getAllRegistrations = async (req, res) => {
  try {
    const registrations = await Registration.find();
    res.status(200).json(registrations);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
// בתוך RegistrationController.js
export const getRegistrationsForUser = async (req, res) => {
  const { userId } = req.query;
  if (!userId) return res.status(400).json({ message: 'userId נדרש' });

  try {
    const registrations = await Registration.find({ userId })
    .populate('classId', 'title'); // שולף את שדה title בלבד מתוך החוג
    res.json(registrations);
  } catch (err) {
    res.status(500).json({ message: 'שגיאה בשרת', error: err.message });
  }
};


// שליפה לפי classId
export const getRegistrationsByClassId = async (req, res) => {
  const { classId } = req.params;

  try {
    const registrations = await Registration.find({ classId });
    if (registrations.length === 0) {
      return res.status(404).json({ message: 'לא נמצאו הרשמות עם classId זה' });
    }
    res.json(registrations);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error', details: err.message });
  }
};
