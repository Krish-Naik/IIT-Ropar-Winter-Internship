import React, { useState } from 'react';

type TagInputProps = {
  onAddTag: (tag: string) => void;
};

const TagInput = React.memo(({ onAddTag }: TagInputProps) => {
  const [input, setInput] = useState('');

  const handleAdd = () => {
    if (input.trim()) {
      onAddTag(input.trim());
      setInput('');
    }
  };

  return (
    <div>
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Add tag..."
      />
      <button onClick={handleAdd}>Add</button>
    </div>
  );
});

export default TagInput;
