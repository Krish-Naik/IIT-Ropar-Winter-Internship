import React, { useState, useCallback } from 'react';
import TagList from './TagList';
import TagInput from './TagInput';

export default function Dashboard() {
  const [tags, setTags] = useState<string[]>(['React', 'Memo', 'useCallback']);
  const [filter, setFilter] = useState('');

  const handleAddTag = useCallback(
    (tag: string) => setTags((prev) => [...prev, tag]),
    []
  );

  const handleFilterChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => setFilter(e.target.value),
    []
  );

  const [counter, setCounter] = useState(0);

  return (
    <div style={{ padding: 20 }}>
      <h2>StreamVision Tag Dashboard</h2>

      <div>
        <label>
          Filter tags:{' '}
          <input value={filter} onChange={handleFilterChange} />
        </label>
      </div>

      <TagInput onAddTag={handleAddTag} />
      <TagList tags={tags} filter={filter} />

      <div style={{ marginTop: 20 }}>
        <button onClick={() => setCounter(counter + 1)}>
          Increment Unrelated Counter ({counter})
        </button>
      </div>
    </div>
  );
}
