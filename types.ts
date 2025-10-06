export interface TimelineEvent {
  year: string;
  title: string;
  description: string;
  illustrationUrl: string;
  color: string;
}

export interface PageInfo {
  path: string;
  title: string;
  color: string;
  borderColor: string;
}

export interface DomainGameRound {
  scenario: string;
  image: string;
  choices: string[];
  correctAnswer: string;
  correctExplanation: string;
  incorrectExplanation: string;
  correctIllustration: string;
  incorrectIllustration: string;
}

export interface SafetyGameRound {
  scenario: string;
  image: string;
  choices: ['Sûr', 'Bizarre'];
  correctAnswer: 'Sûr' | 'Bizarre';
  explanation: string;
}

export interface ExtraVideo {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
}
