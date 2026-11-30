import { ChevronDown } from 'lucide-react';

/** Keep native keyboard and screen-reader behavior with a consistent Lucide indicator. */
export default function Select({ children, ...props }) {
  return <span className="select-shell"><select {...props}>{children}</select><ChevronDown className="select-chevron" size={14} strokeWidth={1.8} aria-hidden="true" focusable="false" /></span>;
}
