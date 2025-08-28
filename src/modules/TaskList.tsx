import { useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Empty } from "src/components/Empty";
import { List } from "src/components/List";
import { deleteTask, tasksSelector, toggleTask } from "src/store/taskSlice";

export const TaskList = () => {
  const [filter, setFilter] = useState<boolean | null>(false);
  const items = useSelector(tasksSelector);
  const dispatch = useDispatch();

  const handleDelete = (id: Task["id"]) => {
    dispatch(deleteTask(id));
  };

  const handleToggle = (id: Task["id"]) => {
    dispatch(toggleTask(id));
  };

  const handleFilter = () => {
    setFilter(prev => !prev)
  }
  const filteredItems = useMemo(() => {
    if (filter) {
        return items.filter(item => !item.done);
    }
    return items;
}, [items, filter]);
  
  return items.length > 0 ? (
    <List 
      items={filteredItems} 
      onDelete={handleDelete} 
      onToggle={handleToggle} 
      onFilter={handleFilter} 
    />
  ) : (
    <Empty />
  );
};
