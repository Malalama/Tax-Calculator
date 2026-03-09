import type { ActivityType } from "@/types/tax"
import { ACTIVITY_LABELS } from "@/constants/tax-rates"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

interface ActivitySelectorProps {
  value: ActivityType
  onChange: (value: ActivityType) => void
}

export function ActivitySelector({ value, onChange }: ActivitySelectorProps) {
  return (
    <div className="space-y-2">
      <Label htmlFor="activity-type">Type d'activité</Label>
      <Select value={value} onValueChange={(v) => v && onChange(v as ActivityType)}>
        <SelectTrigger id="activity-type" className="w-full">
          <SelectValue placeholder="Sélectionnez votre activité" />
        </SelectTrigger>
        <SelectContent>
          {Object.entries(ACTIVITY_LABELS).map(([key, label]) => (
            <SelectItem key={key} value={key}>
              {label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}
