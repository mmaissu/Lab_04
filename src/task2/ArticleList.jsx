import React from 'react';
import ArticleItem from './ArticleItem';

const ArticleList = ({articles, onClickRemove }) => {
    return (
        <ul style={{ padding:0}}>
            {articles.map((article) => (
                <ArticleItem
                key={article.id}
                article={article}
                onClickRemove={onClickRemove}
            ></ArticleItem>
            ))}
        </ul>
    );
};

export default ArticleList;