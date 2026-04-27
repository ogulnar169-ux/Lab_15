import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

function News() {
  return (
    <>
      <h1>Новости</h1>
      <p>Сегодня отличный день!</p>
    </>
  );
}

function About() {
  return (
    <>
      <h1>«Южный федеральный университет»</h1>
      <p>Работо с github</p>
    </>
  );
}

function Contacts() {
  return (
    <>
      <h1>Контакты</h1>
      <p>Телефон: <strong>+7 988 710 55 11</strong></p>
      
    </>
  );
}

function NotFound() {
  return (
    <>
      <h1>404</h1>
      <p>Страница не найдена</p>
    </>
  );
}

function Article() {
  return (
    <div className="article">
      <Routes>
        <Route path="/" element={<Navigate to="/news" replace />} />
        <Route path="/news" element={<News />} />
        <Route path="/about" element={<About />} />
        <Route path="/contacts" element={<Contacts />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}

export default Article;