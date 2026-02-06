import React from 'react';

const AddArticle = ({
  name,
  title,
  summary,
  onChangeTitle,
  onChangeSummary,
  onClickAdd
}) => {
  return (
    <div>
      <h2>{name}</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={onChangeTitle}
        />
        <textarea
          placeholder="Summary"
          value={summary}
          onChange={onChangeSummary}
          rows={3}
        />
        <button onClick={onClickAdd}>Add</button>
      </div>
    </div>
  );
};

export default AddArticle;

