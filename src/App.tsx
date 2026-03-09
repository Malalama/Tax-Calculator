import { useTaxCalculator } from "@/hooks/use-tax-calculator"
import { TooltipProvider } from "@/components/ui/tooltip"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ActivitySelector } from "@/components/activity-selector"
import { RevenueInput } from "@/components/revenue-input"
import { OptionsPanel } from "@/components/options-panel"
import { PurchaseList } from "@/components/purchase-list"
import { ResultsPanel } from "@/components/results-panel"

export default function App() {
  const {
    activityType,
    setActivityType,
    chiffreAffaires,
    setChiffreAffaires,
    versementLiberatoire,
    setVersementLiberatoire,
    acreExoneration,
    setAcreExoneration,
    purchases,
    addPurchase,
    removePurchase,
    result,
  } = useTaxCalculator()

  return (
    <TooltipProvider>
      <div className="min-h-screen bg-background">
        <div className="mx-auto max-w-5xl px-4 py-8 space-y-6">
          <header className="text-center space-y-2">
            <h1 className="text-3xl font-bold tracking-tight">
              Simulateur de charges Auto-Entrepreneur
            </h1>
            <p className="text-muted-foreground">
              Calculez vos cotisations sociales, impôts et TVA en tant qu'auto-entrepreneur en France
            </p>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-6">
            {/* Colonne de gauche: Configuration */}
            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Paramètres</CardTitle>
                  <CardDescription>
                    Configurez votre activité et votre chiffre d'affaires
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <ActivitySelector value={activityType} onChange={setActivityType} />
                  <RevenueInput
                    value={chiffreAffaires}
                    onChange={setChiffreAffaires}
                    plafondCA={result.plafondCA}
                  />
                  <OptionsPanel
                    versementLiberatoire={versementLiberatoire}
                    onVersementChange={setVersementLiberatoire}
                    acreExoneration={acreExoneration}
                    onAcreChange={setAcreExoneration}
                  />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Achats & Déductions TVA</CardTitle>
                  <CardDescription>
                    Enregistrez vos achats professionnels pour calculer la TVA déductible
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <PurchaseList
                    purchases={purchases}
                    onAdd={addPurchase}
                    onRemove={removePurchase}
                    isAssujettTva={result.isAssujettTva}
                  />
                </CardContent>
              </Card>
            </div>

            {/* Colonne de droite: Résultats */}
            <div>
              <Tabs defaultValue="results">
                <TabsList className="w-full">
                  <TabsTrigger value="results" className="flex-1">
                    Résultats
                  </TabsTrigger>
                  <TabsTrigger value="info" className="flex-1">
                    Informations utiles
                  </TabsTrigger>
                </TabsList>
                <TabsContent value="results" className="mt-4">
                  <ResultsPanel result={result} chiffreAffaires={chiffreAffaires} />
                </TabsContent>
                <TabsContent value="info" className="mt-4">
                  <InfoPanel />
                </TabsContent>
              </Tabs>
            </div>
          </div>

          <footer className="text-center text-xs text-muted-foreground pt-8">
            <p>
              Les taux utilisés sont indicatifs et basés sur la réglementation 2025. Consultez un
              expert-comptable pour votre situation spécifique.
            </p>
          </footer>
        </div>
      </div>
    </TooltipProvider>
  )
}

function InfoPanel() {
  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Le statut Auto-Entrepreneur</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground space-y-2">
          <p>
            Le statut d'auto-entrepreneur (ou micro-entrepreneur) est un régime simplifié pour créer
            et gérer une activité individuelle. Les charges sont calculées en pourcentage du chiffre
            d'affaires.
          </p>
          <p>
            <strong>Avantages :</strong> comptabilité simplifiée, pas de TVA sous les seuils, charges
            proportionnelles au CA (pas de CA = pas de charges).
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Cotisations sociales</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground space-y-2">
          <p>
            Les cotisations sociales couvrent la maladie, la retraite, les allocations familiales et
            la CSG/CRDS. Elles sont payées mensuellement ou trimestriellement à l'URSSAF.
          </p>
          <ul className="list-disc list-inside space-y-1">
            <li>Vente de marchandises : 12,3%</li>
            <li>Prestations de services BIC : 21,2%</li>
            <li>Professions libérales BNC : 23,1%</li>
          </ul>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">ACRE</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground space-y-2">
          <p>
            L'ACRE (Aide à la Création et à la Reprise d'Entreprise) permet une exonération de 50%
            des cotisations sociales pendant les 4 premiers trimestres d'activité.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">TVA & Franchise en base</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground space-y-2">
          <p>
            En dessous des seuils de franchise en base, vous ne facturez pas la TVA. Si vous les
            dépassez, vous devez facturer la TVA et pouvez déduire la TVA sur vos achats
            professionnels.
          </p>
          <ul className="list-disc list-inside space-y-1">
            <li>Vente : 91 900 € (seuil majoré : 101 000 €)</li>
            <li>Services : 36 800 € (seuil majoré : 39 100 €)</li>
          </ul>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Versement libératoire</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground space-y-2">
          <p>
            Option permettant de régler l'impôt sur le revenu en même temps que les cotisations
            sociales. Les taux s'ajoutent aux cotisations : 1% (vente), 1,7% (services BIC), 2,2%
            (BNC).
          </p>
          <p>
            Condition : le revenu fiscal de référence du foyer (N-2) ne doit pas dépasser un certain
            seuil par part de quotient familial.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
