import { LucideIcon } from 'lucide-react';

export enum ElementType {
  Fire = 'Fire',
  Water = 'Water',
  Wind = 'Wind',
  Lightning = 'Lightning',
  Ice = 'Ice',
  Nature = 'Nature'
}

export interface GameRegion {
  id: string;
  nameEn: string;
  nameCn: string;
  element: ElementType;
  description: string;
  features: string[];
  creatures: string[];
  landmark: string;
  funFactor: string;
}

export interface Character {
  id: string;
  nameEn: string;
  nameCn: string;
  roleEn: string;
  roleCn: string;
  age?: number;
  element: ElementType;
  descriptionEn: string;
  descriptionCn: string;
  abilities: string[];
  visualEn: string;
  visualCn: string;
  appealEn: string;
  appealCn: string;
}

export interface Boss {
  id: string;
  nameEn: string;
  nameCn: string;
  typeEn: string;
  typeCn: string;
  mechanicsEn: string;
  mechanicsCn: string;
  defeatStyleEn: string;
  defeatStyleCn: string;
}

export interface Mission {
  id: string;
  titleEn: string;
  titleCn: string;
  type: 'Main' | 'Side' | 'Puzzle' | 'Social' | 'Trial';
  region: string;
  descriptionEn: string;
  descriptionCn: string;
  objectives: string[];
  reward: string;
  difficulty: number; // 1-5
}

export interface GenPrompt {
  id: string;
  title: string;
  prompt: string;
  category: 'Asset' | 'Scene';
}

export interface Section {
  id: string;
  title: string;
  icon: LucideIcon;
}

// Combat Specific Types
export interface CombatAction {
  nameEn: string;
  nameCn: string;
  input: string;
  descriptionEn: string;
  descriptionCn: string;
}

export interface ElementalReaction {
  element1: ElementType;
  element2: ElementType;
  nameEn: string;
  nameCn: string;
  effectEn: string;
  effectCn: string;
}

export interface EnemyCategory {
  tier: string;
  tierCn: string;
  descriptionEn: string;
  descriptionCn: string;
  examples: string;
}

export interface BossPhase {
  phase: number;
  nameEn: string;
  nameCn: string;
  mechanicsEn: string;
  mechanicsCn: string;
}

// Detailed Boss Types
export interface BossAbility {
  nameEn: string;
  nameCn: string;
  descEn: string;
  descCn: string;
  telegraphEn: string;
  telegraphCn: string;
}

export interface DetailedBoss {
  id: string;
  element: ElementType;
  nameEn: string;
  nameCn: string;
  titleEn: string;
  titleCn: string;
  loreEn: string;
  loreCn: string;
  arenaEn: string;
  arenaCn: string;
  abilities: BossAbility[];
  phases: BossPhase[];
  strategyEn: string;
  strategyCn: string;
  ultimateEn: string;
  ultimateCn: string;
}

// Elemental Reaction System Types
export interface AdvancedReaction {
  id: string;
  nameEn: string;
  nameCn: string;
  elements: [ElementType, ElementType];
  category: 'Damage' | 'Control' | 'Buff/Debuff' | 'Mobility' | 'Defense';
  conditionEn: string;
  conditionCn: string;
  effectEn: string;
  effectCn: string;
  vfxEn: string;
  vfxCn: string;
  tipsEn: string;
  tipsCn: string;
}

export interface ReactionSystemData {
  reactions: AdvancedReaction[];
  bossInteractionEn: string;
  bossInteractionCn: string;
  progressionEn: string;
  progressionCn: string;
}

// --- NEW INTERFACES ---

export interface Creature {
  id: string;
  regionId: string;
  nameEn: string;
  nameCn: string;
  ecologyEn: string;
  ecologyCn: string;
  behaviorEn: string;
  behaviorCn: string;
  attacks: string[];
  drops: { common: string; rare: string };
  difficulty: number; // 1-5
  modelPrompt: string;
}

export interface NPC {
  id: string;
  region: string; // 'Academy' or Region Name
  nameEn: string;
  nameCn: string;
  roleEn: string;
  roleCn: string;
  personalityEn: string;
  personalityCn: string;
  backgroundEn: string;
  backgroundCn: string;
  services: string[]; // e.g., 'Shop', 'Quest', 'Lore'
  dialogue: string[]; // 3 lines
}

export interface StoryChapter {
  id: number;
  titleEn: string;
  titleCn: string;
  summaryEn: string;
  summaryCn: string;
  objectives: string[];
  keyCharacters: string[];
  bossOrPuzzle: string;
  reward: string;
  hook: string;
}

export interface GameItem {
  id: string;
  nameEn: string;
  nameCn: string;
  category: 'Weapon' | 'Armor' | 'Scroll' | 'Consumable' | 'Material' | 'Quest';
  rarity: 'Common' | 'Uncommon' | 'Rare' | 'Epic' | 'Legendary';
  effectEn: string;
  effectCn: string;
  source: string;
  iconPrompt: string;
}

export interface Trial {
  id: string;
  nameEn: string;
  nameCn: string;
  element: ElementType;
  recommendedLevel: number;
  mechanicsEn: string;
  mechanicsCn: string;
  bossOrElite: string;
  reward: string;
  uiPrompt: string;
}

export interface Encounter {
  id: string;
  region: string;
  nameEn: string;
  nameCn: string;
  enemies: string[];
  terrainEn: string;
  terrainCn: string;
  recommendedLevel: number;
  strategyEn: string;
  strategyCn: string;
}