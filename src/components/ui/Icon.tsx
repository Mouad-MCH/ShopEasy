import type { LucideIcon } from 'lucide-react';

interface IconProps {
    icon: LucideIcon,
    size?: number,
    className?: string;
}

const Icon = ({icon: Icon, size, className}: IconProps) => {
  return (
      <Icon size={size ?? 24} className={className} />
  )
}

export default Icon
