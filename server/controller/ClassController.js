// controller/ClassController.js

import Class from "../models/Class.js";
import Registration from "../models/Registration.js"; // ודא שהנתיב נכון

// שליפת כל החוגים
const getAllClasses = async (req, res) => {
  try {
    const classes = await Class.find();
    res.status(200).json(classes);
  } catch (error) {
    console.error("שגיאה בשליפת החוגים:", error.message);
    res.status(500).json({ message: "שגיאה בשרת בשליפת החוגים" });
  }
};

// שליפת חוג לפי מזהה
const getClassById = async (req, res) => {
  try {
    const singleClass = await Class.findById(req.params.id);
    if (!singleClass) {
      return res.status(404).json({ error: "חוג לא נמצא" });
    }
    res.json(singleClass);
  } catch (err) {
    res.status(500).json({ error: 'שגיאת שרת', details: err.message });
  }
};

// הוספת חוג חדש
const addNewClass = async (req, res) => {
  try {
    const {
      title,
      description,
      image,
      place,
      from_age,
      to_age,
      price,
    } = req.body;

    const newClass = new Class({
      title,
      description,
      image,
      place,
      from_age,
      to_age,
      price,
    });

    await newClass.save();
    res.status(201).json(newClass);
  } catch (error) {
    console.error("שגיאה בהוספת חוג:", error.message);
    res.status(500).json({ message: "שגיאה בשרת בהוספת חוג", details: error.message });
  }
};

// עדכון חוג
const updateClassById = async (req, res) => {
  const { id } = req.params;
  const updatedData = req.body;

  try {
    const updatedClass = await Class.findByIdAndUpdate(id, updatedData, { new: true });
    if (!updatedClass) {
      return res.status(404).json({ message: 'חוג לא נמצא' });
    }

    res.json(updatedClass);
  } catch (err) {
    console.error('שגיאה בעדכון חוג:', err.message);
    res.status(500).json({ message: 'שגיאה בשרת בעת עדכון החוג' });
  }
};

// מחיקת חוג והרשמותיו
const deleteClassById = async (req, res) => {
  const { id } = req.params;

  try {
    // שלב 1: מחיקת כל ההרשמות הקשורות לחוג הזה
    await Registration.deleteMany({ classId: id });

    // שלב 2: מחיקת החוג עצמו
    const deletedClass = await Class.findByIdAndDelete(id);
    if (!deletedClass) {
      return res.status(404).json({ message: 'חוג לא נמצא למחיקה' });
    }

    res.json({ message: 'החוג וכל ההרשמות שלו נמחקו בהצלחה' });
  } catch (error) {
    console.error('שגיאה במחיקת החוג והרישומים:', error.message);
    res.status(500).json({ message: 'שגיאה בשרת במחיקת החוג' });
  }
};

// ייצוא
export {
  getAllClasses,
  getClassById,
  addNewClass,
  updateClassById,
  deleteClassById,
};
