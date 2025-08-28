import { Item } from "./Item";

type Props = {
  items: Task[];
  onDelete: (id: Task["id"]) => void;
  onToggle: (id: Task["id"]) => void;
  onFilter: () => void;
};

export const List = ({ items, onDelete, onToggle, onFilter }: Props) => (
  <ul className="task-list tasks">
    <button onClick={onFilter}>Фильтр</button>
    {items.map((item) => (
      <Item
        {...item}
        key={item.id}
        onDelete={onDelete}
        onToggle={onToggle} />
    ))}
  </ul>
);
