// src/pages/ClassesPage.jsx
import React from 'react';
import ClassCard from '../../components/ClassCard/ClassCard';
import '../../components/ClassCard/ClassCard'
import { useEffect, useState } from 'react';
import { fetchAllClasses } from '../../api/classapi';
import { useParams } from 'react-router-dom';
export default function ClassesPage() {
  const { id } = useParams(); // שולף את ה-id מכתובת ה-URL
  const [classes, setClasses] = useState([]);

  useEffect(() => {
    fetchAllClasses(id)
      .then(data => setClasses(data))
      .catch(err => console.error(err));
  }, [id]);
  return (
    <div style={{ padding: '2rem' }}>
      <h1 dir='rtl'>החוגים שלנו</h1>
      <div style={{ display: 'grid', gap: '1rem', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))' }}>
        {classes.map((cls) => (
          <ClassCard key={cls._id} classData={cls} />
        ))}
      </div>
    </div>
  );
}
