import { format, subDays, startOfWeek, endOfWeek, startOfMonth, endOfMonth } from 'date-fns';

export const EMOTION_COLORS = {
  Joy: '#FFD700',
  Sadness: '#4A90E2',
  Anxiety: '#FF6B6B',
  Anger: '#E74C3C',
  Fear: '#9B59B6',
  Calm: '#2ECC71',
};

export const getMoodTrendData = (entries, days = 7) => {
  const today = new Date();
  const data = [];
  
  for (let i = days - 1; i >= 0; i--) {
    const date = subDays(today, i);
    const dateStr = format(date, 'yyyy-MM-dd');
    
    const entriesForDay = entries.filter(entry => 
      format(new Date(entry.timestamp), 'yyyy-MM-dd') === dateStr
    );
    
    if (entriesForDay.length > 0) {
      // Get dominant emotion for the day
      const emotionScores = {};
      entriesForDay.forEach(entry => {
        Object.entries(entry.emotions || {}).forEach(([emotion, score]) => {
          emotionScores[emotion] = (emotionScores[emotion] || 0) + score;
        });
      });
      
      const dominantEmotion = Object.entries(emotionScores)
        .sort((a, b) => b[1] - a[1])[0]?.[0] || 'Calm';
      
      data.push({
        date: format(date, 'MMM dd'),
        value: Object.keys(emotionScores).length > 0 ? 
          Math.round(emotionScores[dominantEmotion] / entriesForDay.length) : 0,
        emotion: dominantEmotion,
        entryCount: entriesForDay.length,
      });
    } else {
      data.push({
        date: format(date, 'MMM dd'),
        value: 0,
        emotion: 'No entries',
        entryCount: 0,
      });
    }
  }
  
  return data;
};

export const getWeeklyStats = (entries) => {
  const now = new Date();
  const weekStart = startOfWeek(now, { weekStartsOn: 1 });
  const weekEnd = endOfWeek(now, { weekStartsOn: 1 });
  
  const weekEntries = entries.filter(entry => {
    const entryDate = new Date(entry.timestamp);
    return entryDate >= weekStart && entryDate <= weekEnd;
  });
  
  const totalEntries = weekEntries.length;
  
  // Calculate emotion distribution
  const emotionDistribution = {};
  weekEntries.forEach(entry => {
    Object.entries(entry.emotions || {}).forEach(([emotion, score]) => {
      emotionDistribution[emotion] = (emotionDistribution[emotion] || 0) + score;
    });
  });
  
  // Normalize percentages
  const total = Object.values(emotionDistribution).reduce((a, b) => a + b, 0) || 1;
  Object.keys(emotionDistribution).forEach(emotion => {
    emotionDistribution[emotion] = Math.round((emotionDistribution[emotion] / total) * 100);
  });
  
  // Find dominant emotion
  const dominantEmotion = Object.entries(emotionDistribution)
    .sort((a, b) => b[1] - a[1])[0]?.[0] || 'None';
  
  return {
    totalEntries,
    emotionDistribution,
    dominantEmotion,
    averageEntriesPerDay: Math.round(totalEntries / 7 * 10) / 10,
  };
};

export const getMonthlyStats = (entries) => {
  const now = new Date();
  const monthStart = startOfMonth(now);
  const monthEnd = endOfMonth(now);
  
  const monthEntries = entries.filter(entry => {
    const entryDate = new Date(entry.timestamp);
    return entryDate >= monthStart && entryDate <= monthEnd;
  });
  
  const totalEntries = monthEntries.length;
  
  // Calculate daily mood pattern
  const dailyPattern = {};
  monthEntries.forEach(entry => {
    const dayOfWeek = format(new Date(entry.timestamp), 'EEEE');
    if (!dailyPattern[dayOfWeek]) {
      dailyPattern[dayOfWeek] = { emotions: {}, count: 0 };
    }
    dailyPattern[dayOfWeek].count++;
    
    Object.entries(entry.emotions || {}).forEach(([emotion, score]) => {
      dailyPattern[dayOfWeek].emotions[emotion] = 
        (dailyPattern[dayOfWeek].emotions[emotion] || 0) + score;
    });
  });
  
  // Find patterns
  const patterns = detectPatterns(dailyPattern);
  
  return {
    totalEntries,
    dailyPattern,
    patterns,
    completionRate: Math.round((totalEntries / 30) * 100),
  };
};

export const detectPatterns = (dailyPattern) => {
  const patterns = [];
  
  Object.entries(dailyPattern).forEach(([day, data]) => {
    if (data.count >= 2) { // At least 2 entries on this day across weeks
      const dominantEmotion = Object.entries(data.emotions)
        .sort((a, b) => b[1] - a[1])[0];
      
      if (dominantEmotion && dominantEmotion[1] > 50) {
        patterns.push({
          day,
          emotion: dominantEmotion[0],
          intensity: Math.round(dominantEmotion[1] / data.count),
          message: `You often feel ${dominantEmotion[0].toLowerCase()} on ${day}s`,
        });
      }
    }
  });
  
  return patterns;
};

export const generateReportData = (entries, dateRange = 'month') => {
  let filteredEntries = entries;
  
  if (dateRange === 'week') {
    filteredEntries = entries.filter(entry => 
      new Date(entry.timestamp) >= subDays(new Date(), 7)
    );
  } else if (dateRange === 'month') {
    filteredEntries = entries.filter(entry => 
      new Date(entry.timestamp) >= subDays(new Date(), 30)
    );
  } else if (dateRange === '3months') {
    filteredEntries = entries.filter(entry => 
      new Date(entry.timestamp) >= subDays(new Date(), 90)
    );
  }
  
  const stats = getMonthlyStats(filteredEntries);
  const trendData = getMoodTrendData(filteredEntries, dateRange === 'week' ? 7 : 30);
  
  return {
    generatedAt: new Date().toISOString(),
    dateRange,
    totalEntries: filteredEntries.length,
    stats,
    trendData,
    patterns: stats.patterns,
  };
};

export const canEditEntry = (entryTimestamp) => {
  const entryDate = new Date(entryTimestamp);
  const now = new Date();
  const hoursDiff = (now - entryDate) / (1000 * 60 * 60);
  return hoursDiff <= 24;
};
