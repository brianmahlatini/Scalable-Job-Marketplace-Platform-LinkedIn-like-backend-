interface TagListProps {
  values: string[];
}

export function TagList({ values }: TagListProps) {
  return (
    <div className="tag-list">
      {values.map((value) => (
        <span key={value} className="tag">
          {value}
        </span>
      ))}
    </div>
  );
}

