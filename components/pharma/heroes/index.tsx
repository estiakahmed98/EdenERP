"use client";
import type { ComponentType } from "react";
import type { PharmaSlug } from "../registry";
import { SitesHero, QuarantineHero, BatchHero } from "./pilot-heroes";
import {
  LicencesHero,
  RegistrationsHero,
  SourcesHero,
  SpecificationsHero,
  RetainedHero,
  FormulasHero,
  PackagingHero,
  EquipmentHero,
} from "./manufacturing-heroes";
import {
  GenealogyHero,
  RecallsHero,
  DeviationsHero,
  CapaHero,
  ChangeHero,
  ComplaintsHero,
  PqrHero,
  StabilityHero,
  EnvironmentHero,
  TrainingHero,
} from "./quality-heroes";
import {
  NarcoticsHero,
  SafetyHero,
  FieldHero,
  SamplesHero,
  TendersHero,
  IncentivesHero,
  AuditHero,
  SettingsHero,
} from "./commercial-heroes";
export const pharmaHeroes = {
  "sites-lines": SitesHero,
  "licences-supervisors": LicencesHero,
  registrations: RegistrationsHero,
  "approved-sources": SourcesHero,
  "quarantine-release": QuarantineHero,
  specifications: SpecificationsHero,
  "retained-samples": RetainedHero,
  "master-formulas": FormulasHero,
  "packaging-instructions": PackagingHero,
  "batch-records": BatchHero,
  "equipment-cleaning": EquipmentHero,
  "distribution-genealogy": GenealogyHero,
  recalls: RecallsHero,
  "deviations-oos": DeviationsHero,
  "gmp-capa": CapaHero,
  "change-control": ChangeHero,
  complaints: ComplaintsHero,
  "product-quality-review": PqrHero,
  stability: StabilityHero,
  "environment-calibration": EnvironmentHero,
  "validation-training": TrainingHero,
  narcotics: NarcoticsHero,
  "pharmacovigilance-export": SafetyHero,
  "field-force": FieldHero,
  "samples-promotion": SamplesHero,
  "tenders-targets": TendersHero,
  "market-incentives": IncentivesHero,
  "signatures-audit-trail": AuditHero,
  "pharma-settings": SettingsHero,
} satisfies Record<PharmaSlug, ComponentType>;
export default function PharmaHero({ slug }: { slug: PharmaSlug }) {
  const Hero = pharmaHeroes[slug];
  return <Hero />;
}
