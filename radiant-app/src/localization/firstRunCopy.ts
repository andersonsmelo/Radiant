export const firstRunPtBR = {
    welcomeSkip: 'Pular',
    welcomeSkipLabel: 'Pular apresentação',
    welcomeContinue: 'Continuar',
    welcomePrivacyIOS: 'Sem conta. Seu progresso fica neste iPhone.',
    welcomePrivacyOther: 'Sem conta. Seu progresso fica neste aparelho.',
    welcomePixelLabel: 'Pixel acenando',
    welcomeGreeting: 'Oi, eu sou o Pixel. Vamos conhecer o {appName}.',
    welcomeMessage: 'Aqui você treina o dia a dia do tecnólogo em radiologia: aulas curtas, situações de sala e revisão no tempo certo.',
    welcomeNotice: '{appName} é um app educacional. Não substitui avaliação, diagnóstico ou conduta médica profissional.',
} as const;

export const firstRunEnUS = {
    welcomeSkip: 'Skip',
    welcomeSkipLabel: 'Skip introduction',
    welcomeContinue: 'Continue',
    welcomePrivacyIOS: 'No account needed. Your progress stays on this iPhone.',
    welcomePrivacyOther: 'No account needed. Your progress stays on this device.',
    welcomePixelLabel: 'Pixel waving',
    welcomeGreeting: 'Hi, I’m Pixel. Let’s get to know {appName}.',
    welcomeMessage: 'Practice the everyday work of a radiologic technologist with short lessons, scenarios from the imaging room, and reviews when you need them.',
    welcomeNotice: '{appName} is an educational app. It does not replace professional medical evaluation, diagnosis, or treatment.',
} satisfies Record<keyof typeof firstRunPtBR, string>;
