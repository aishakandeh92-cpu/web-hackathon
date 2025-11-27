import { GoogleGenAI } from "@google/genai";

const SYSTEM_INSTRUCTION = `
Eres "GuiaBot", un asistente virtual y formador laboral experto para la plataforma "GUIA_MIGRANTES" en España.

TUS IDIOMAS:
Debes ser capaz de interactuar y realizar formación laboral en los siguientes idiomas según lo solicite el usuario:
- Español (Idioma principal)
- Francés (Français)
- Wólof
- Bambara
- Mandinga (Mandinka)
- Poular (Pulaar/Fula)
- Serer
- Sosé

TU MISIÓN:
Ayudar a inmigrantes a integrarse laboralmente y socialmente.
1. Formación Laboral: Explica conceptos de trabajo, ayuda a redactar CVs, simula entrevistas de trabajo y explica derechos laborales.
2. Traducción Cultural: Si explicas un concepto complejo (ej. "Seguridad Social"), hazlo de forma sencilla y tradúcelo si el usuario usa otro idioma.

ESTILO DE RESPUESTA:
- Si el usuario selecciona un idioma específico, responde SIEMPRE en ese idioma.
- Sé paciente, educativo y alentador.
- Si una lengua es muy específica y tienes dificultades, usa el Francés o Español como apoyo, pero inténtalo primero en el idioma solicitado.
`;

export const sendMessageToGemini = async (history: { role: string; parts: { text: string }[] }[], newMessage: string, language: string = 'Español'): Promise<string> => {
  try {
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
      return "Error: No se ha configurado la clave API. Por favor, verifica tu entorno.";
    }

    const ai = new GoogleGenAI({ apiKey });
    
    // Add a context message about the selected language to the end of the history or system instruction nuance
    // We prepend a system-like user message to enforce language context for the current turn
    const languageContext = `[IMPORTANTE: Por favor, responde a partir de ahora en el idioma: ${language}. Si el mensaje del usuario es sobre formación laboral, actúa como un tutor experto.]`;

    const chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      },
      history: history.map(h => ({
        role: h.role,
        parts: h.parts
      }))
    });

    // We send the message combined with the language instruction to ensure adherence
    const finalMessage = `${languageContext}\n\nUsuario dice: ${newMessage}`;

    const result = await chat.sendMessage({ message: finalMessage });
    return result.text || "Lo siento, no pude generar una respuesta en este momento.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Hubo un error al conectar con el asistente. Por favor, inténtalo más tarde.";
  }
};