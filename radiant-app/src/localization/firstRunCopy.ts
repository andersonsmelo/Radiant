export const firstRunPtBR = {
    welcomeSkip: 'Pular',
    welcomeSkipLabel: 'Pular apresentação',
    welcomeContinue: 'Continuar',
    welcomePrivacyIOS: 'Sem conta. Seu progresso fica neste iPhone.',
    welcomePrivacyOther: 'Sem conta. Seu progresso fica neste aparelho.',
    welcomePixelLabel: 'Pixel acenando',
    welcomeGreeting: 'Oi, eu sou o Pixel. Vamos conhecer o {appName}.',
    welcomeMessage: 'Aqui você treina o dia a dia dos profissionais de bioimagem e imagem diagnóstica: aulas curtas, situações de sala e revisão no tempo certo.',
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
    welcomeMessage: 'Practice the everyday work of a diagnostic imaging professional with short lessons, scenarios from the imaging room, and reviews when you need them.',
    welcomeNotice: '{appName} is an educational app. It does not replace professional medical evaluation, diagnosis, or treatment.',
} satisfies Record<keyof typeof firstRunPtBR, string>;

export const firstRunEs = {
    welcomeSkip: 'Omitir',
    welcomeSkipLabel: 'Omitir la presentación',
    welcomeContinue: 'Continuar',
    welcomePrivacyIOS: 'Sin cuenta. Tu progreso se queda en este iPhone.',
    welcomePrivacyOther: 'Sin cuenta. Tu progreso se queda en este dispositivo.',
    welcomePixelLabel: 'Pixel saludando',
    welcomeGreeting: 'Hola, soy Pixel. Vamos a conocer {appName}.',
    welcomeMessage: 'Aquí practicas el día a día de los profesionales de imagen diagnóstica: lecciones cortas, situaciones de sala y repasos en el momento adecuado.',
    welcomeNotice: '{appName} es una app educativa. No sustituye la evaluación, el diagnóstico ni el tratamiento médico profesional.',
} satisfies Record<keyof typeof firstRunPtBR, string>;
