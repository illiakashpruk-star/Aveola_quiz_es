export const CTA_URL = 'https://aveola.live/cab/video-chat/';
export const FREE_COIN_AMOUNT = 40;
const FINAL_IMAGE_OLDER = '/final-images/hero-final.webp';
const FINAL_IMAGE_YOUNG = '/final-images/younger-final.avif';

const heroImage = 'https://images.pexels.com/photos/17767219/pexels-photo-17767219.jpeg?auto=compress&cs=tinysrgb&h=1200';

export const quizContent = {
  heroImage,
  ageQuestion: {
    id: 'age',
    headline: 'No necesitas más confianza. Solo necesitas un comienzo más fácil.',
    subheadline: 'Encuentra donde conectar se sienta fácil. Solo toma 30 segundos.',
    languageHelper: 'elige idioma',
    options: [
      { value: '18-24', label: '18-24' },
      { value: '25-35', label: '25-35' },
      { value: '36-55', label: '36-55' },
      { value: '55+', label: '55+' }
    ]
  },
  scaleQuestion: {
    id: 'scale',
    prompt: 'A veces me cuesta conectar con mujeres',
    helper: '¿Qué tanto estás de acuerdo?',
    options: [
      { value: 'strongly-agree', label: '✅ Totalmente de acuerdo' },
      { value: 'agree', label: '👍 De acuerdo' },
      { value: 'not-sure', label: '🤔 No estoy seguro' },
      { value: 'strongly-disagree', label: '👎 Totalmente en desacuerdo' },
      { value: 'disagree', label: '❌ En desacuerdo' }
    ]
  },
  branches: {
    young: {
      ages: ['18-24', '25-35'],
      interstitial: {
        body: '37 mujeres que buscan el mismo tipo de chat están en línea ahora mismo.\nUn paso más y estás dentro.',
        button: 'Continuar'
      },
      looking: {
        id: 'young-looking',
        prompt: '¿Qué buscas más ahora mismo?',
        options: [
          { value: 'a1-fun-flirty', label: '🎉 Algo divertido y coqueto' },
          { value: 'a1-fresh-connection', label: '✨ Una conexión nueva que se sienta emocionante' },
          { value: 'a1-more-attention', label: '👀 Más atención de mujeres' },
          { value: 'a1-easy-meet', label: '💬 Una forma fácil de conocer a alguien nuevo' },
          { value: 'a1-break-routine', label: '🔄 Una mejor manera de romper la rutina' }
        ]
      },
      extras: [
        {
          id: 'young-friction',
          prompt: '¿Qué suele hacer más difícil conectar con mujeres?',
          options: [
            { value: 'a3-overthink', label: '💭 Le doy demasiadas vueltas al primer mensaje o primer paso' },
            { value: 'a3-interest-mutual', label: '❓ No siempre estoy seguro de que el interés sea mutuo' },
            { value: 'a3-awkward-fast', label: '😬 La conversación se vuelve incómoda demasiado rápido' },
            { value: 'a3-right-vibe', label: '🎯 Es difícil encontrar la vibra correcta' },
            { value: 'a3-lose-momentum', label: '⏳ Pierdo impulso si no fluye de inmediato' }
          ]
        },
        {
          id: 'young-improve',
          prompt: '¿Qué crees que mejoraría más esto?',
          options: [
            { value: 'a4-mutual', label: '🔐 Saber que el interés es mutuo' },
            { value: 'a4-better-vibe', label: '✨ Una mejor vibra desde el inicio' },
            { value: 'a4-less-awkward', label: '😌 Menos incomodidad' },
            { value: 'a4-more-chemistry', label: '⚡ Más química, menos charla vacía' },
            { value: 'a4-easy-meet', label: '🧭 Una forma más fácil de conocer a la persona correcta' }
          ]
        }
      ],
      post: [
        {
          id: 'feel-right-today',
          prompt: '¿Qué se sentiría bien para ti hoy?',
          options: [
            { value: 'a-final-mutual', label: '🔐 Saber que el interés es mutuo' },
            { value: 'a-final-chemistry', label: '⚡ Una conversación con química real' },
            { value: 'a-final-noticed', label: '👀 Sentirme notado de inmediato' },
            { value: 'a-final-easy', label: '😌 Un inicio fácil sin darle tantas vueltas' },
            { value: 'a-final-worth', label: '🚀 Algo que valga la pena probar ahora' }
          ]
        },
        {
          id: 'move-forward',
          prompt: '¿Qué te haría querer probarlo ahora?',
          options: [
            { value: 'a6-fun-low-pressure', label: '🙂 Un primer chat divertido y sin presión' },
            { value: 'a6-playful', label: '🔥 Una vibra más juguetona e íntima' },
            { value: 'a6-right-vibe', label: '🎯 Un espacio donde la vibra se sienta correcta' },
            { value: 'a6-direct-attention', label: '👀 Un tipo de atención más directa' },
            { value: 'a6-reason-now', label: '🚀 Un motivo para empezar ahora mismo' }
          ],
          supporting: '37 mujeres que buscan el mismo tipo de chat están en línea ahora mismo. Un paso más y estás dentro.'
        }
      ]
    },
    mature: {
      ages: ['36-55', '55+'],
      interstitial: {
        body: '37 mujeres están en línea ahora para conversaciones privadas y personales.\nEstás a un paso de unirte.',
        button: 'Continuar'
      },
      looking: {
        id: 'mature-looking',
        prompt: '¿Qué buscas más ahora mismo?',
        options: [
          { value: 'b1-real-conversation', label: '💬 Una conversación real' },
          { value: 'b1-personal-connection', label: '🤝 Una conexión más personal' },
          { value: 'b1-genuine-attention', label: '👀 Atención que se sienta genuina' },
          { value: 'b1-easy-meet', label: '🙂 Una forma fácil de conocer a alguien nuevo' },
          { value: 'b1-unwind', label: '😌 Una buena manera de relajarse sin complicaciones' }
        ]
      },
      extras: [
        {
          id: 'mature-friction',
          prompt: '¿Qué suele hacer más difícil conectar con mujeres?',
          options: [
            { value: 'b3-genuine', label: '🔎 Es difícil encontrar a alguien que se sienta genuina' },
            { value: 'b3-waste-time', label: '⏳ La mayoría de formas de conocer gente se sienten como una pérdida de tiempo' },
            { value: 'b3-not-private', label: '🔒 No se siente lo bastante privado' },
            { value: 'b3-surface', label: '🫥 La conversación se queda demasiado en la superficie' },
            { value: 'b3-awkward', label: '😬 El inicio puede sentirse incómodo o forzado' }
          ]
        },
        {
          id: 'mature-improve',
          prompt: '¿Qué crees que mejoraría más esto?',
          options: [
            { value: 'b4-personal-setting', label: '🤝 Un entorno que se sienta más personal' },
            { value: 'b4-genuine', label: '💬 Una conversación que se sienta más genuina' },
            { value: 'b4-less-pressure', label: '😌 Menos presión desde el principio' },
            { value: 'b4-personal-attention', label: '👀 Un tipo de atención más personal' },
            { value: 'b4-better-time', label: '⏱️ Un mejor uso de mi tiempo' }
          ]
        }
      ],
      post: [
        {
          id: 'feel-right-today',
          prompt: '¿Qué se sentiría bien para ti hoy?',
          options: [
            { value: 'b-final-mutual', label: '🔐 Saber que el interés es mutuo' },
            { value: 'b-final-private', label: '🔒 Una forma más privada y discreta de conectar' },
            { value: 'b-final-real', label: '💬 Una conversación que se sienta real' },
            { value: 'b-final-wanted', label: '❤️ Sentirme genuinamente deseado' },
            { value: 'b-final-personal', label: '🤝 Algo más personal desde el principio' }
          ]
        },
        {
          id: 'move-forward',
          prompt: '¿Qué te haría querer probarlo ahora?',
          options: [
            { value: 'b6-private', label: '🔒 Una conversación privada uno a uno' },
            { value: 'b6-playful', label: '🔥 Una vibra más juguetona e íntima' },
            { value: 'b6-worth-time', label: '⏱️ Algo que valga mi tiempo' },
            { value: 'b6-comfortable', label: '😌 Un inicio cómodo y sin presión' },
            { value: 'b6-discreet', label: '🕶️ Una forma más discreta de conectar' }
          ],
          supporting: '37 mujeres están en línea ahora para conversaciones privadas y personales. Estás a un paso de unirte.'
        }
      ]
    }
  },
  finalScreens: {
    'a-final-mutual': {
      headline: 'Empieza donde el interés va en ambos sentidos.',
      sub: 'Crea tu cuenta, obtén 40 monedas gratis y entra a chats en vivo donde la chispa puede empezar más rápido.',
      cta: 'Ver quién está interesada',
      image: FINAL_IMAGE_YOUNG
    },
    'a-final-chemistry': {
      headline: 'Empieza con química, no solo con charla.',
      sub: 'Crea tu cuenta, reclama 40 monedas gratis y entra a chats en vivo con más chispa desde el inicio.',
      cta: 'Empezar con química',
      image: FINAL_IMAGE_YOUNG
    },
    'a-final-noticed': {
      headline: 'Ve donde la atención se sienta instantánea.',
      sub: 'Crea tu cuenta, obtén 40 monedas gratis y entra a chats en vivo donde la energía empieza de inmediato.',
      cta: 'Hazte notar ahora',
      image: FINAL_IMAGE_YOUNG
    },
    'a-final-easy': {
      headline: 'No lo pienses de más: empieza más fácil.',
      sub: 'Crea tu cuenta, reclama 40 monedas gratis y entra a chats en vivo sin la fricción de siempre.',
      cta: 'Empezar más fácil',
      image: FINAL_IMAGE_YOUNG
    },
    'a-final-worth': {
      headline: 'Esto vale la pena intentarlo.',
      sub: 'Crea tu cuenta, obtén 40 monedas gratis y mira lo rápido que un buen chat puede cambiar el ánimo.',
      cta: 'Pruébalo ahora',
      image: FINAL_IMAGE_YOUNG
    },
    'b-final-mutual': {
      headline: 'Empieza donde el interés se sienta mutuo.',
      sub: 'Crea tu cuenta, obtén 40 monedas gratis y entra a chats uno a uno que se sientan más directos e intencionales.',
      cta: 'Empieza ahora con monedas',
      image: FINAL_IMAGE_OLDER
    },
    'b-final-private': {
      headline: 'Empieza en privado, uno a uno.',
      sub: 'Crea tu cuenta, reclama 40 monedas gratis y explora conversaciones privadas a tu propio ritmo.',
      cta: 'Empieza ahora con monedas',
      image: FINAL_IMAGE_OLDER
    },
    'b-final-real': {
      headline: 'Empieza con una conversación que se sienta real.',
      sub: 'Crea tu cuenta, obtén 40 monedas gratis y entra a chats uno a uno que se sientan más personales desde el inicio.',
      cta: 'Empieza ahora con monedas',
      image: FINAL_IMAGE_OLDER
    },
    'b-final-wanted': {
      headline: 'Ve donde la atención se sienta genuina.',
      sub: 'Crea tu cuenta, reclama 40 monedas gratis y explora chats uno a uno que se sientan más cálidos, directos y personales.',
      cta: 'Sentirme deseado',
      image: FINAL_IMAGE_OLDER
    },
    'b-final-personal': {
      headline: 'Empieza con algo más personal.',
      sub: 'Crea tu cuenta, obtén 40 monedas gratis y entra a chats privados que se sientan más directos desde el primer minuto.',
      cta: 'Empezar más personal',
      image: FINAL_IMAGE_OLDER
    },
    default: {
      headline: `${FREE_COIN_AMOUNT} monedas gratis están listas para ti`,
      sub: 'Empieza tu primera conversación en vivo en segundos. Las 40 monedas gratis cubren tus primeros minutos, así que no hay riesgo.',
      cta: 'Empieza ahora con monedas',
      image: FINAL_IMAGE_OLDER
    }
  }
};
