import React, { useState } from 'react';
import AddArticle from './AddArticle';
import ArticleList from './ArticleList';

const ArticleManager = () => {
  const [articles, setArticles] = useState([
    { id: 1, title: 'React Components', summary: 'Components are the building blocks of React.' }
  ]);
  const [title, setTitle] = useState('');
  const [summary, setSummary] = useState('');

  const onClickAdd = () => {
    if (!title || !summary) return;
    const newArticle = { id: Date.now(), title, summary };
    setArticles([...articles, newArticle]);
    setTitle('');
    setSummary('');
  };

  const onClickRemove = (id) => {
    setArticles(articles.filter(art => art.id !== id));
  };

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', fontFamily: 'sans-serif' }}>
      <h1>Article Manager</h1>

      <AddArticle
        name="Add new article"
        title={title}
        summary={summary}
        onChangeTitle={(e) => setTitle(e.target.value)}
        onChangeSummary = {(e) => setSummary(e.target.value)}
        onClickAdd={onClickAdd}
        ></AddArticle>

        <hr />

        <ArticleList
            articles={articles}
            onClickRemove={onClickRemove}
            ></ArticleList>
            </div>
  );
};

export default ArticleManager;
