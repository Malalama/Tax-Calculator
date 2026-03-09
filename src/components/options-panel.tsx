import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { CircleHelp } from "lucide-react"

interface OptionsPanelProps {
  versementLiberatoire: boolean
  onVersementChange: (value: boolean) => void
  acreExoneration: boolean
  onAcreChange: (value: boolean) => void
}

export function OptionsPanel({
  versementLiberatoire,
  onVersementChange,
  acreExoneration,
  onAcreChange,
}: OptionsPanelProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Label htmlFor="versement-liberatoire">Versement libératoire</Label>
          <Tooltip>
            <TooltipTrigger
              render={<CircleHelp className="h-4 w-4 text-muted-foreground cursor-help" />}
            />
            <TooltipContent className="max-w-xs">
              <p>
                Option permettant de payer l'impôt sur le revenu en même temps que les cotisations
                sociales, à un taux forfaitaire. Disponible sous conditions de revenus du foyer fiscal.
              </p>
            </TooltipContent>
          </Tooltip>
        </div>
        <Switch
          id="versement-liberatoire"
          checked={versementLiberatoire}
          onCheckedChange={onVersementChange}
        />
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Label htmlFor="acre">Exonération ACRE</Label>
          <Tooltip>
            <TooltipTrigger
              render={<CircleHelp className="h-4 w-4 text-muted-foreground cursor-help" />}
            />
            <TooltipContent className="max-w-xs">
              <p>
                Aide à la Création et à la Reprise d'Entreprise : réduction de 50% des cotisations
                sociales pendant la première année d'activité.
              </p>
            </TooltipContent>
          </Tooltip>
        </div>
        <Switch id="acre" checked={acreExoneration} onCheckedChange={onAcreChange} />
      </div>
    </div>
  )
}
