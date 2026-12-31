import { EditIcon, TrashIcon } from "@/components/ui/ActionIcons";
import type { ShoppingItem } from "@/types";

interface Props {
  item: ShoppingItem;
  onToggle: (item: ShoppingItem) => void;
  onEdit: (item: ShoppingItem) => void;
  onRemove: (id: number) => void;
}

export default function ShoppingItemRow({ item, onToggle, onEdit, onRemove }: Props) {
  return (
    <div className={`item shop ${item.checked ? "done" : ""}`}>
      <input type="checkbox" id={`s-${item.id}`} className="form-check-input m-0 check" style={{ width: 28, height: 28 }} checked={item.checked} onChange={() => onToggle(item)} />
      <label htmlFor={`s-${item.id}`} className="info">
        <span className="item-name d-block">{item.product.name}</span>
        <span className="item-meta">{item.quantity} {item.product.unit}</span>
      </label>
      <div className="actions">
        <button className="icon-btn" onClick={() => onEdit(item)} aria-label={`Modifier ${item.product.name}`} title="Modifier"><EditIcon /></button>
        <button className="icon-btn danger" onClick={() => onRemove(item.id)} aria-label={`Supprimer ${item.product.name}`} title="Supprimer"><TrashIcon /></button>
      </div>
    </div>
  );
}
