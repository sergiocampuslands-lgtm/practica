export const wellnessSuggestions = {
  anxiety: [
    {
      id: 'anx_1',
      type: 'breathing',
      title: '4-7-8 Breathing Technique',
      description: 'Inhale for 4 seconds, hold for 7, exhale for 8. Repeat 4 times.',
      duration: '2 minutes',
      helpful: true,
    },
    {
      id: 'anx_2',
      type: 'affirmation',
      title: 'Calming Affirmation',
      description: 'I am safe. This feeling will pass. I have handled difficult situations before.',
      duration: '1 minute',
      helpful: true,
    },
    {
      id: 'anx_3',
      type: 'activity',
      title: 'Grounding Exercise (5-4-3-2-1)',
      description: 'Name 5 things you see, 4 you can touch, 3 you hear, 2 you smell, 1 you taste.',
      duration: '3 minutes',
      helpful: true,
    },
    {
      id: 'anx_4',
      type: 'reflection',
      title: 'What Can You Control?',
      description: 'List what aspects of this situation you can control and what you cannot.',
      duration: '5 minutes',
      helpful: true,
    },
  ],
  sadness: [
    {
      id: 'sad_1',
      type: 'affirmation',
      title: 'Self-Compassion Reminder',
      description: 'It\'s okay to feel sad. Emotions are temporary. I deserve kindness, especially from myself.',
      duration: '1 minute',
      helpful: true,
    },
    {
      id: 'sad_2',
      type: 'activity',
      title: 'Gentle Movement',
      description: 'Take a short walk or do gentle stretches. Move your body with care.',
      duration: '10 minutes',
      helpful: true,
    },
    {
      id: 'sad_3',
      type: 'reflection',
      title: 'Gratitude List',
      description: 'Write down 3 small things you\'re grateful for today.',
      duration: '5 minutes',
      helpful: true,
    },
    {
      id: 'sad_4',
      type: 'activity',
      title: 'Comfort Activity',
      description: 'Do something comforting: warm tea, cozy blanket, favorite music.',
      duration: '15 minutes',
      helpful: true,
    },
  ],
  anger: [
    {
      id: 'ang_1',
      type: 'breathing',
      title: 'Cooling Breath',
      description: 'Breathe in deeply through your nose, exhale slowly through pursed lips.',
      duration: '2 minutes',
      helpful: true,
    },
    {
      id: 'ang_2',
      type: 'activity',
      title: 'Physical Release',
      description: 'Squeeze a stress ball, punch a pillow, or do jumping jacks.',
      duration: '3 minutes',
      helpful: true,
    },
    {
      id: 'ang_3',
      type: 'reflection',
      title: 'Identify the Trigger',
      description: 'What specifically made you angry? What need wasn\'t met?',
      duration: '5 minutes',
      helpful: true,
    },
    {
      id: 'ang_4',
      type: 'affirmation',
      title: 'Anger Management',
      description: 'My anger is valid, but I choose how to respond. I am in control.',
      duration: '1 minute',
      helpful: true,
    },
  ],
  fear: [
    {
      id: 'fea_1',
      type: 'breathing',
      title: 'Box Breathing',
      description: 'Inhale 4 counts, hold 4, exhale 4, hold 4. Repeat.',
      duration: '2 minutes',
      helpful: true,
    },
    {
      id: 'fea_2',
      type: 'affirmation',
      title: 'Safety Affirmation',
      description: 'I am safe in this moment. Fear is a feeling, not a fact.',
      duration: '1 minute',
      helpful: true,
    },
    {
      id: 'fea_3',
      type: 'reflection',
      title: 'Reality Check',
      description: 'What evidence do you have that the feared outcome will happen?',
      duration: '5 minutes',
      helpful: true,
    },
    {
      id: 'fea_4',
      type: 'activity',
      title: 'Safe Space Visualization',
      description: 'Close your eyes and imagine a place where you feel completely safe.',
      duration: '5 minutes',
      helpful: true,
    },
  ],
  joy: [
    {
      id: 'joy_1',
      type: 'reflection',
      title: 'Savor the Moment',
      description: 'What specifically is bringing you joy? How can you extend this feeling?',
      duration: '3 minutes',
      helpful: true,
    },
    {
      id: 'joy_2',
      type: 'activity',
      title: 'Share Your Joy',
      description: 'Send a message to someone sharing something positive.',
      duration: '2 minutes',
      helpful: true,
    },
    {
      id: 'joy_3',
      type: 'affirmation',
      title: 'Joy Affirmation',
      description: 'I deserve happiness. Joy flows through me. I embrace this positive energy.',
      duration: '1 minute',
      helpful: true,
    },
  ],
  calm: [
    {
      id: 'cal_1',
      type: 'activity',
      title: 'Mindful Observation',
      description: 'Notice 3 beautiful things around you. Really look at the details.',
      duration: '3 minutes',
      helpful: true,
    },
    {
      id: 'cal_2',
      type: 'reflection',
      title: 'Peace Journal',
      description: 'What contributes to your sense of calm? How can you create more of it?',
      duration: '5 minutes',
      helpful: true,
    },
    {
      id: 'cal_3',
      type: 'affirmation',
      title: 'Peace Affirmation',
      description: 'I am at peace. Calmness fills my mind and body.',
      duration: '1 minute',
      helpful: true,
    },
  ],
};

export const getSuggestionForEmotion = (emotion) => {
  const emotionKey = emotion.toLowerCase();
  const suggestions = wellnessSuggestions[emotionKey];
  
  if (!suggestions || suggestions.length === 0) {
    return wellnessSuggestions.calm; // Default to calming suggestions
  }
  
  // Return a random suggestion from the category
  const randomIndex = Math.floor(Math.random() * suggestions.length);
  return suggestions[randomIndex];
};

export const getAllSuggestions = () => {
  return Object.values(wellnessSuggestions).flat();
};

export const getSuggestionsByType = (type) => {
  const allSuggestions = getAllSuggestions();
  return allSuggestions.filter(s => s.type === type);
};
