import type { LucideIcon } from 'lucide-react';

interface IconProps {
    icon: LucideIcon,
    size?: number,
}

const Icon = ({icon: Icon, size}: IconProps) => {
  return (
      <Icon size={size ?? 24} />
  )
}

export default Icon
