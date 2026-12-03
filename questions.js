// Questions du quiz : modifier ici, puis pousser sur GitHub (Vercel redéploie seul).
// type : "text" (réponses libres) ou "rating" (note de min à max).
export const QUESTIONS = [
  { id: 'q1', type: 'text',
    fr: "Par rapport à ce qu'Agnes vient de présenter, y a-t-il des points sur lesquels vous voulez réagir ?",
    en: "Following Agnes's presentation, is there anything you would like to react to?" },
  { id: 'q2', type: 'text',
    fr: "Par rapport à ce qui a été présenté, comment vous projetez-vous ? Quels sont vos principaux enjeux ?",
    en: "Based on what was presented, how do you see yourself applying it? What are your main challenges?" },
  { id: 'q3', type: 'text',
    fr: "Quelles sont vos principales préoccupations compte tenu de ces enjeux ?",
    en: "Given these challenges, what are your main concerns?" },
  { id: 'q4', type: 'rating', min: 0, max: 10,
    fr: "Dans quelle mesure êtes-vous satisfaits de l'accompagnement RHG / Employee Journey Team ?",
    en: "How satisfied are you with the support from Group HR / the Employee Journey Team?" },
  { id: 'q5', type: 'text',
    fr: "De quoi avez-vous besoin pour aller plus loin ? Qu'attendez-vous de nous ?",
    en: "What do you need to go further? What do you expect from us?" },
];
