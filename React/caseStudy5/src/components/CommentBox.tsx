import { useState } from "react";

interface Props {
  onPost: (value: string) => void;
}

export function CommentBox({ onPost }: Props) {
  const [value, setValue] = useState("");

  return (
    <div>
      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      <button
        onClick={() => {
          onPost(value);
          setValue("");
        }}
      >
        Post
      </button>
    </div>
  );
}
