import type { TaxBreakdown } from "@/types/tax"
import { formatCurrency, formatPercent } from "@/lib/tax-calculator"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"

interface ResultsPanelProps {
  result: TaxBreakdown
  chiffreAffaires: number
}

function ResultLine({
  label,
  amount,
  rate,
  variant = "default",
}: {
  label: string
  amount: number
  rate?: number
  variant?: "default" | "total" | "highlight"
}) {
  const textClass =
    variant === "total"
      ? "font-bold text-lg"
      : variant === "highlight"
        ? "font-semibold text-primary"
        : ""

  return (
    <div className={`flex items-center justify-between py-1 ${textClass}`}>
      <span className="text-sm">{label}</span>
      <div className="flex items-center gap-2">
        {rate !== undefined && (
          <span className="text-xs text-muted-foreground">({formatPercent(rate)})</span>
        )}
        <span className="font-mono tabular-nums">{formatCurrency(amount)}</span>
      </div>
    </div>
  )
}

export function ResultsPanel({ result, chiffreAffaires }: ResultsPanelProps) {
  if (chiffreAffaires === 0) {
    return (
      <Card>
        <CardContent className="py-12 text-center text-muted-foreground">
          Entrez votre chiffre d'affaires pour voir le détail des charges et du revenu net.
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-4">
      {/* Résumé principal */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Chiffre d'affaires
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{formatCurrency(chiffreAffaires)}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total charges
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-destructive">
              -{formatCurrency(result.totalCharges)}
            </p>
            <p className="text-xs text-muted-foreground">{formatPercent(result.totalChargesRate)}</p>
          </CardContent>
        </Card>
        <Card className="border-primary">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Revenu net</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-primary">{formatCurrency(result.revenuNet)}</p>
            <p className="text-xs text-muted-foreground">{formatPercent(result.revenuNetRate)}</p>
          </CardContent>
        </Card>
      </div>

      {/* Détail des charges */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Détail des charges</CardTitle>
        </CardHeader>
        <CardContent className="space-y-1">
          <ResultLine
            label="Cotisations sociales"
            amount={result.cotisationsSociales}
            rate={result.cotisationsSocialesRate}
          />
          <ResultLine
            label="Formation professionnelle (CFP)"
            amount={result.contributionFormation}
            rate={result.contributionFormationRate}
          />
          {result.taxeChambreConsulaireRate > 0 && (
            <ResultLine
              label="Taxe chambre consulaire"
              amount={result.taxeChambreConsulaire}
              rate={result.taxeChambreConsulaireRate}
            />
          )}
          {result.versementLiberatoireRate > 0 && (
            <ResultLine
              label="Versement libératoire IR"
              amount={result.versementLiberatoire}
              rate={result.versementLiberatoireRate}
            />
          )}
          <Separator className="my-2" />
          <ResultLine
            label="Total des charges"
            amount={result.totalCharges}
            rate={result.totalChargesRate}
            variant="total"
          />
        </CardContent>
      </Card>

      {/* TVA */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-base">TVA</CardTitle>
            <Badge variant={result.isAssujettTva ? "default" : "secondary"}>
              {result.isAssujettTva ? "Assujetti" : "Franchise en base"}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-2">
          <p className="text-sm text-muted-foreground">
            Seuil de franchise : {formatCurrency(result.seuilTva)} — Seuil majoré :{" "}
            {formatCurrency(result.seuilTvaMajore)}
          </p>
          {result.isAssujettTva && (
            <div className="space-y-1">
              <ResultLine label="TVA collectée (20%)" amount={result.tvaCollectee} />
              <ResultLine label="TVA déductible (achats)" amount={-result.tvaDeductible} />
              <Separator className="my-2" />
              <ResultLine label="TVA nette à reverser" amount={result.tvaNette} variant="total" />
            </div>
          )}
        </CardContent>
      </Card>

      {/* Revenu mensuel estimé */}
      <Card className="border-primary">
        <CardHeader>
          <CardTitle className="text-base">Estimation mensuelle</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-muted-foreground">CA mensuel</p>
              <p className="text-lg font-semibold">{formatCurrency(chiffreAffaires / 12)}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Revenu net mensuel</p>
              <p className="text-lg font-semibold text-primary">
                {formatCurrency(result.revenuNet / 12)}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
