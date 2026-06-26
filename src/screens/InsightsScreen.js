import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useSelector } from 'react-redux';
import { Card, Chip, ActivityIndicator } from 'react-native-paper';
import { LineChart, PieChart } from 'react-native-chart-kit';
import { Dimensions } from 'react-native';
import { getWeeklyStats, getMonthlyStats, EMOTION_COLORS } from '../utils/moodAnalytics';

const screenWidth = Dimensions.get('window').width;

export default function InsightsScreen() {
  const entries = useSelector((state) => state.entries.entries);
  const [weeklyData, setWeeklyData] = useState(null);
  const [monthlyData, setMonthlyData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, [entries]);

  const loadStats = () => {
    try {
      const weekly = getWeeklyStats(entries);
      const monthly = getMonthlyStats(entries);
      setWeeklyData(weekly);
      setMonthlyData(monthly);
    } catch (error) {
      console.error('Error loading stats:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#6C63FF" />
        <Text style={styles.loadingText}>Analyzing your mood patterns...</Text>
      </View>
    );
  }

  // Prepare line chart data
  const lineChartData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        data: [
          weeklyData?.emotionDistribution['Joy'] || 0,
          weeklyData?.emotionDistribution['Calm'] || 0,
          weeklyData?.emotionDistribution['Anxiety'] || 0,
          weeklyData?.emotionDistribution['Sadness'] || 0,
          weeklyData?.emotionDistribution['Anger'] || 0,
          weeklyData?.emotionDistribution['Fear'] || 0,
          weeklyData?.totalEntries || 0,
        ],
      },
    ],
  };

  // Prepare pie chart data
  const pieData = Object.entries(weeklyData?.emotionDistribution || {}).map(
    ([name, value]) => ({
      name,
      value,
      color: EMOTION_COLORS[name] || '#ccc',
      legendFontColor: '#333',
      legendFontSize: 12,
    })
  );

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        {/* Weekly Summary */}
        <Card style={styles.card}>
          <Card.Content>
            <Text style={styles.cardTitle}>This Week</Text>
            <View style={styles.statsRow}>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>{weeklyData?.totalEntries || 0}</Text>
                <Text style={styles.statLabel}>Entries</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>{weeklyData?.averageEntriesPerDay || 0}</Text>
                <Text style={styles.statLabel}>Avg/Day</Text>
              </View>
              <View style={styles.statItem}>
                <Chip
                  textStyle={{ color: '#fff' }}
                  style={[
                    styles.emotionChip,
                    { backgroundColor: EMOTION_COLORS[weeklyData?.dominantEmotion] || '#ccc' },
                  ]}
                >
                  {weeklyData?.dominantEmotion || 'None'}
                </Chip>
                <Text style={styles.statLabel}>Dominant</Text>
              </View>
            </View>
          </Card.Content>
        </Card>

        {/* Emotion Distribution */}
        {pieData.length > 0 && (
          <Card style={styles.card}>
            <Card.Content>
              <Text style={styles.cardTitle}>Emotion Distribution</Text>
              <PieChart
                data={pieData}
                width={screenWidth - 64}
                height={220}
                chartConfig={{
                  color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
                }}
                accessor="value"
                backgroundColor="transparent"
                paddingLeft="15"
                absolute
              />
            </Card.Content>
          </Card>
        )}

        {/* Monthly Patterns */}
        <Card style={styles.card}>
          <Card.Content>
            <Text style={styles.cardTitle}>Monthly Overview</Text>
            <View style={styles.statsRow}>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>{monthlyData?.totalEntries || 0}</Text>
                <Text style={styles.statLabel}>Total Entries</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>{monthlyData?.completionRate || 0}%</Text>
                <Text style={styles.statLabel}>Completion</Text>
              </View>
            </View>
          </Card.Content>
        </Card>

        {/* Detected Patterns */}
        {monthlyData?.patterns && monthlyData.patterns.length > 0 && (
          <Card style={styles.card}>
            <Card.Content>
              <Text style={styles.cardTitle}>Detected Patterns</Text>
              {monthlyData.patterns.map((pattern, index) => (
                <View key={index} style={styles.patternItem}>
                  <Chip
                    textStyle={{ color: '#fff' }}
                    style={[
                      styles.patternChip,
                      { backgroundColor: EMOTION_COLORS[pattern.emotion] || '#ccc' },
                    ]}
                    compact
                  >
                    {pattern.day}s
                  </Chip>
                  <Text style={styles.patternText}>{pattern.message}</Text>
                </View>
              ))}
            </Card.Content>
          </Card>
        )}

        {/* Empty State */}
        {entries.length === 0 && (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyTitle}>No data yet</Text>
            <Text style={styles.emptySubtitle}>
              Start writing diary entries to see insights about your emotional patterns
            </Text>
          </View>
        )}

        <View style={styles.bottomPadding} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    padding: 16,
  },
  card: {
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 16,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#6C63FF',
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  emotionChip: {
    height: 28,
  },
  patternItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  patternChip: {
    marginRight: 12,
  },
  patternText: {
    flex: 1,
    fontSize: 14,
    color: '#555',
  },
  emptyContainer: {
    padding: 32,
    alignItems: 'center',
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#666',
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 16,
    color: '#999',
    textAlign: 'center',
  },
  bottomPadding: {
    height: 32,
  },
  loadingText: {
    marginTop: 16,
    color: '#666',
  },
});
