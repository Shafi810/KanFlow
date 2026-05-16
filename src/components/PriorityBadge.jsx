
import { FaArrowUp, FaMinus, FaArrowDown } from 'react-icons/fa';

export default function PriorityBadge({ priority }) {
  // Normalize key to handle different casings safely
  const normalizedPriority = priority?.toLowerCase() || 'low';

  // Structural mapping dictionary matching style properties
  const priorityConfig = {
    high: {
      classes: 'bg-red-500/15 text-red-400 border-red-500/30',
      icon: FaArrowUp,
      label: 'High'
    },
    medium: {
      classes: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
      icon: FaMinus,
      label: 'Medium'
    },
    low: {
      classes: 'bg-green-500/15 text-green-400 border-green-500/30',
      icon: FaArrowDown,
      label: 'Low'
    }
  };

  const current = priorityConfig[normalizedPriority] || priorityConfig.low;
  const IconComponent = current.icon;

  return (
    <span className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium tracking-wide ${current.classes}`}>
      <IconComponent size="0.7rem" />
      <span>{current.label}</span>
    </span>
  );
}