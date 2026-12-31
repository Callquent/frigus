import { EditIcon, TrashIcon } from "@/components/ui/ActionIcons";
import CategoryIcon from "@/components/ui/CategoryIcon";
import type { FridgeItem } from "@/types";
import { daysLeft, expiryText } from "@/lib/fridge-utils";

interface Props {
  item: FridgeItem;
  onEdit: (item: FridgeItem) => void;
  onRemove: (id: number) => void;
}

export default function FridgeItemRow({ item, onEdit, onRemove }: Props) {
  const days = daysLeft(item.expiresAt);
  const isLow = item.quantity <= item.minQuantity;
  const state = days !== null && days < 0 ? "expired" : days !== null && days <= 3 ? "soon" : isLow ? "low" : "";

  return (
    <div className={`item ${state}`}>
      <span className="cat-icon"><CategoryIcon category={item.product.category} /></span>
      <div className="info">
        <div className="item-name">
          {item.product.name}
          {isLow && <span className="tag">À racheter</span>}
        </div>
        <div className="item-meta">
          {item.quantity} {item.product.unit} · {item.product.category}
          {item.expiresAt && <> · <span className={`item-meta ${state === "expired" ? "expired" : state === "soon" ? "soon" : ""}`}>{expiryText(days)}</span></>}
        </div>
      </div>
      <div className="actions">
        <button className="icon-btn" onClick={() => onEdit(item)} aria-label={`Modifier ${item.product.name}`} title="Modifier"><EditIcon /></button>
        <button className="icon-btn danger" onClick={() => onRemove(item.id)} aria-label={`Supprimer ${item.product.name}`} title="Supprimer"><TrashIcon /></button>
      </div>
    </div>
  );
}
