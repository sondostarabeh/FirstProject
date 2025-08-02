// server/controllers/userController.js
import User from '../models/User.js';
import mongoose from 'mongoose';

// שליפת משתמש לפי ID
const getuserbyid = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: 'Server error', details: err.message });
  }
};

// בדיקת כתובת אימייל
const checkemail = async (req, res) => {
  const { email, excludeUserId } = req.query;
  if (!email) return res.status(400).json({ message: 'Email is required' });

  try {
    const query = { email };
    if (excludeUserId && mongoose.Types.ObjectId.isValid(excludeUserId)) {
      query._id = { $ne: new mongoose.Types.ObjectId(excludeUserId) };
    }
    const exists = await User.exists(query);
    res.json({ exists: Boolean(exists) });
  } catch (err) {
    console.error('check-email error:', err);
    res.status(500).json({ message: err.message });
  }
};

// בדיקת שם משתמש קיים
const checkUsername = async (req, res) => {
  const { username } = req.query;
  if (!username) return res.status(400).json({ message: 'Username is required' });

  try {
    const existingUser = await User.findOne({ username });
    res.json({ exists: !!existingUser });
  } catch (err) {
    console.error('שגיאה בבדיקת שם משתמש:', err.message);
    res.status(500).json({ message: 'שגיאה בשרת' });
  }
};

// קבלת כל המשתמשים
const getallusers = async (req, res) => {
  try {
    const users = await User.find();
    res.status(200).json(users);
  } catch (error) {
    console.error('שגיאה בשליפת המשתמשים:', error.message);
    res.status(500).json({ message: 'שגיאה בשרת בשליפת המשתמשים' });
  }
};

// הוספת משתמש חדש
const addnewuser = async (req, res) => {
  try {
    const { email, username, password, firstName, lastName, phone } = req.body;

    if (!email || !username || !password || !firstName || !lastName || !phone) {
      return res.status(400).json({ message: 'נא למלא את כל השדות הנדרשים' });
    }

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(409).json({ message: 'אימייל כבר רשום במערכת' });
    }

    const newUser = new User({ email, username, password, firstName, lastName, phone });
    await newUser.save();

    res.status(201).json({ message: 'המשתמש נרשם בהצלחה' });
  } catch (err) {
    console.error('שגיאה ביצירת משתמש:', err);
    res.status(500).json({ error: 'ההרשמה נכשלה', details: err.message });
  }
};
// עדכון משתמש
const updateuser = async (req, res) => {
  const { id } = req.params;
  const updateFields = req.body;

  try {
    const existingUser = await User.findOne({ email: updateFields.email, _id: { $ne: id } });
    if (existingUser) {
      return res.status(400).json({ message: 'אימייל זה כבר קיים במערכת' });
    }

    const updatedUser = await User.findByIdAndUpdate(id, updateFields, { new: true });
    res.json(updatedUser);

  } catch (error) {
    console.error('שגיאה בעדכון משתמש:', error.message);
    res.status(500).json({ message: 'שגיאה בשרת בעדכון המשתמש' });
  }
};


// מחיקת משתמש לפי ID
const deleteuserbyid = async (req, res) => {
  const { _id } = req.params;
  try {
    const deletedUser = await User.findByIdAndDelete(_id);
    if (!deletedUser) {
      return res.status(404).json({ message: 'משתמש לא נמצא למחיקה' });
    }

    res.json({ message: 'המשתמש נמחק בהצלחה' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'שגיאה בשרת במחיקת המשתמש' });
  }
};
// התחברות כמנהל בלבד
const logingin = async (req, res) => {
  const { username, password } = req.body;

  try {
    const user = await User.findOne({ username, password});
    if (user) {
      return res.status(200).json({
        success: true,
        message: 'Login successful, welcome!',
        user: {
          _id: user._id,
          username: user.username,
          email: user.email,
          isAdmin: user.isAdmin,
          firstName: user.firstName,
          lastName: user.lastName
        },
      });
    } else {
      return res.status(401).json({ success: false, message: 'Invalid username or password' });
    }
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Server error', error: err.message });
  }
};

export {
  logingin,
  checkemail,
  getallusers,
  getuserbyid,
  addnewuser,
  updateuser,
  deleteuserbyid,
  checkUsername
};
