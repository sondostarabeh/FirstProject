// src/data/classesData.js
import art from '../my-app/src/images/art.jpeg'
import cheese from '../my-app/src/images/cheese.jpeg'
import yoga from '../my-app/src/images/yoga.jpeg'
import s from '../my-app/src/images//s.png'
import cook from '../my-app/src/images/cook.jpeg'
import gitar from '../my-app/src/images/gitar.png'
import dance from '../my-app/src/images/dance.jpeg'
import enish from '../my-app/src/images/enish.jpeg'
// src/data/classesData.js

const classes = [
  {
    id: 1,
    title: 'חוג ציור לילדים',
    description: 'לימוד יצירה וציור בגואש, פסטל ועפרונות צבעוניים.',
    image:art,
    place: 'kfar kanna',
    from_age:5,
    to_age:10,
    price:"300 shekel per month"
  },
  {
    id: 2,
    title: 'חוג יוגה למבוגרים',
    description: 'שיעורי יוגה לנשימה, גמישות ורוגע לגילאי 18+.',
    image: yoga,
    place: 'kfar kanna',
    from_age:30,
    to_age:100,
    price:"400 shekel per month"
  },
  {
    id: 3,
    title: 'חוג תכנות לנוער',
    description: 'לימוד יסודות בפיתוח אתרים, HTML, CSS ו-JavaScript.',
    image: s,
    place: 'sakhnin',
    from_age:13,
    to_age:16,
    price:"200 shekel per month"
  },
  {
    id: 4,
    title: 'חוג בישול בריא',
    description: 'היכרות עם תזונה טבעית, בישול בריא ומהיר לכל המשפחה.',
    image: cook,
    place: 'sakhnin',
    from_age:18,
    to_age:30,
    price:"100 shekel per one session"
  },
  {
    id: 5,
    title: 'חוג גיטרה למתחילים',
    description: 'לימוד אקורדים, קצב ונגינה בליווי שירים מוכרים.',
    image:gitar,
    place: 'sakhnin',
    from_age:5,
    to_age:10,
    price:"150 shekel per one session"
  },
  {
    id: 6,
    title: 'חוג ריקוד מודרני',
    description: 'קצב, תנועה, ואקספרסיביות לגילאי 10–16.',
    image: dance,
    place: 'sakhnin',
    from_age:5,
    to_age:10
  },
  {
    id: 7,
    title: 'חוג אנגלית מדוברת',
    description: 'שיפור שטף הדיבור והבנת הנשמע בשפה האנגלית.',
    image: enish,
    place: 'kfar kanna',
    from_age:10,
    to_age:16,
    price:"300 shekel per month"
  },
  {
    id: 8,
    title: 'חוג שחמט מתקדמים',
    description: 'אסטרטגיה, טקטיקות, ותחרויות שחמט אונליין.',
    image: cheese,
    place: 'sakhnin',
    from_age:10,
    to_age:14,
    price:"200 shekel per month"
  },
];

export default classes;
