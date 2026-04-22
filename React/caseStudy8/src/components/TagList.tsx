import React, { useMemo } from 'react';

type TagListProps = {
  tags: string[];
  filter: string;
};

const TagList = React.memo(({ tags, filter }: TagListProps) => {
  console.log('Rendering TagList'); 
  
  const filteredTags = useMemo(
    () => tags.filter((t) => t.toLowerCase().includes(filter.toLowerCase())),
    [tags, filter]
  );

  return (
    <ul>
      {filteredTags.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
});

export default TagList;
