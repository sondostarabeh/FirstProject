const API_URL = 'http://localhost:5000/api/users'; // שימי כתובת מתאימה

// קבלת כל המשתמשים
export const fetchAllUsers = async () => {
  const res = await fetch(API_URL);
  if (!res.ok) throw new Error('Failed to fetch users');
  return res.json();
};
// קבלת משתמש לפי ID
export const fetchUserById = async (id) => {
  const res = await fetch(`${API_URL}/${id}`);
  if (!res.ok) throw new Error('User not found');
  return res.json();
};
// בודק האם קיים מייל אחר באותו מערכת (לא כולל את המשתמש שעורכים)
export const checkUsernameExists = async (username, excludeUserId = null) => {
  let url = `${API_URL}/check-username?username=${encodeURIComponent(username)}`;
  if (excludeUserId) {
    url += `&excludeUserId=${excludeUserId}`;
  }

  const res = await fetch(url);
  if (!res.ok) throw new Error('Failed to check username');
  const data = await res.json();
  return data.exists;
};
export const checkEmailExists = async (email, excludeUserId = null) => {
  // אם לא התקבל excludeUserId כפרמטר – נשלוף מה-localStorage
  if (!excludeUserId) {
    const currentUser = JSON.parse(localStorage.getItem('user'));
    excludeUserId = currentUser?._id;
  }

  let url = `${API_URL}/check-email?email=${encodeURIComponent(email)}`;
  if (excludeUserId) {
    url += `&excludeUserId=${excludeUserId}`;
  }

  const res = await fetch(url);
  if (!res.ok) throw new Error('שגיאה בבדיקת האימייל');
  const data = await res.json();
  return data.exists;
};

// הוספת משתמש חדש
export const addNewUser = async (userData) => {
  const res = await fetch(`${API_URL}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(userData),
  });
  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.message || 'Failed to create user');
  }
  return res.json();
};


// עדכון משתמש קיים
export const updateUser = async (id, userData) => {
  const res = await fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(userData),
  });
  const data = await res.json(); // חשוב לקרוא את ה־body לפני בדיקת res.o
  if (!res.ok) {
    throw new Error(data.message || 'שגיאה כללית בעדכון');
  }
  return data;
};

export const loginUser = async (username, password) => {
  const res = await fetch(`${API_URL}/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password }),
  });

  if (!res.ok) throw new Error('Invalid username or password');
  const data = await res.json();
  console.log("🔥 משתמש מהשרת:", data.user)
  return data.user; // <<< נחזיר רק את המשתמש
};
// מחיקת משתמש
export const deleteUser = async (id) => {
  const res = await fetch(`${API_URL}/${id}`, {
    method: 'DELETE',
  });
  if (!res.ok) throw new Error('Failed to delete user');
  return res.json();
};