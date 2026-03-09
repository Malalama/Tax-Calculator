export type ActivityType = "bic_vente" | "bic_service" | "bnc"

export interface Purchase {
  id: string
  description: string
  amountTTC: number
  tvaRate: number
}

export interface TaxConfig {
  activityType: ActivityType
  chiffreAffaires: number
  versementLiberatoire: boolean
  acreExoneration: boolean
  purchases: Purchase[]
}

export interface TaxBreakdown {
  cotisationsSociales: number
  cotisationsSocialesRate: number
  contributionFormation: number
  contributionFormationRate: number
  taxeChambreConsulaire: number
  taxeChambreConsulaireRate: number
  versementLiberatoire: number
  versementLiberatoireRate: number
  totalCharges: number
  totalChargesRate: number
  revenuNet: number
  revenuNetRate: number
  tvaCollectee: number
  tvaDeductible: number
  tvaNette: number
  seuilTva: number
  seuilTvaMajore: number
  isAssujettTva: boolean
  plafondCA: number
}
