import React, {useState} from 'react';

const ArticleItem = ({article, onClickRemove}) => {
    const [isOpened, setIsOpened] = useState(false);

    const OnClickToggle = (e) => {
        e.preventDefault();
        setIsOpened(!isOpened);
    };

    return (
        <li style={{ marginBottom: '10px', listStyle: 'none', borderBottom: '1px botted #ccc' }}>
            <a
            href={'#${article.id}'}
            title='Toggle summary'
            onClick={OnClickToggle}
            style={{ fontWeight: 'bold', textDecoration: 'none', color: 'blue' }}
            >
                {article.title}
            </a>
            <button 
        onClick={() => onClickRemove(article.id)} 
        style={{ marginLeft: '10px', color: 'red' }}
      >

      </button>
        <p style={{ display: isOpened ? 'block' : 'none', color: '#555' }}>
            {article.summary}
        </p>
        </li>
    );
};
export default ArticleItem;