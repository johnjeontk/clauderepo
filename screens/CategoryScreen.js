import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function CategoryScreen({ route, navigation }) {
  const { steps } = route.params;
  const [completedSteps, setCompletedSteps] = useState([]);

  React.useEffect(() => {
    loadCompletedSteps();
  }, []);

  const loadCompletedSteps = async () => {
    try {
      const stored = await AsyncStorage.getItem('completedSteps');
      if (stored) {
        setCompletedSteps(JSON.parse(stored));
      }
    } catch (error) {
      console.log('Error loading completed steps:', error);
    }
  };

  const toggleStepCompletion = async (stepId) => {
    try {
      let newCompleted;
      if (completedSteps.includes(stepId)) {
        newCompleted = completedSteps.filter(id => id !== stepId);
      } else {
        newCompleted = [...completedSteps, stepId];
      }
      setCompletedSteps(newCompleted);
      await AsyncStorage.setItem('completedSteps', JSON.stringify(newCompleted));
    } catch (error) {
      console.log('Error saving completed step:', error);
    }
  };

  const renderStepItem = ({ item, index }) => {
    const isCompleted = completedSteps.includes(item.id);

    return (
      <TouchableOpacity
        style={styles.stepCard}
        onPress={() => navigation.navigate('StepDetails', { step: item })}
      >
        <View style={styles.stepHeader}>
          <View style={styles.stepNumberContainer}>
            <Text style={styles.stepNumber}>{index + 1}</Text>
          </View>
          <View style={styles.stepContent}>
            <Text style={styles.stepTitle}>{item.title}</Text>
            <Text style={styles.stepDescription}>{item.description}</Text>
            <View style={styles.metaInfo}>
              <View style={styles.badge}>
                <Text style={styles.badgeText}>⏱️ {item.estimatedTime}</Text>
              </View>
              <View style={[styles.badge, getDifficultyColor(item.difficulty)]}>
                <Text style={styles.badgeText}>{item.difficulty}</Text>
              </View>
            </View>
          </View>
        </View>
        <TouchableOpacity
          style={[styles.checkbox, isCompleted && styles.checkboxCompleted]}
          onPress={() => toggleStepCompletion(item.id)}
        >
          {isCompleted && <Text style={styles.checkmark}>✓</Text>}
        </TouchableOpacity>
      </TouchableOpacity>
    );
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty.toLowerCase()) {
      case 'easy':
        return { backgroundColor: '#4CAF50' };
      case 'medium':
        return { backgroundColor: '#FF9800' };
      case 'hard':
      case 'medium-hard':
        return { backgroundColor: '#f44336' };
      default:
        return { backgroundColor: '#9E9E9E' };
    }
  };

  const completionPercentage = Math.round(
    (completedSteps.filter(id => steps.some(step => step.id === id)).length / steps.length) * 100
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.progressContainer}>
        <Text style={styles.progressText}>Progress: {completionPercentage}%</Text>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: `${completionPercentage}%` }]} />
        </View>
      </View>

      <FlatList
        data={steps}
        renderItem={renderStepItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  progressContainer: {
    backgroundColor: '#fff',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  progressText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#232F3E',
    marginBottom: 8,
  },
  progressBar: {
    height: 8,
    backgroundColor: '#e0e0e0',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#4CAF50',
    borderRadius: 4,
  },
  listContent: {
    padding: 16,
  },
  stepCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    marginBottom: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  stepHeader: {
    flex: 1,
    flexDirection: 'row',
  },
  stepNumberContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#FF9900',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  stepNumber: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  stepContent: {
    flex: 1,
  },
  stepTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#232F3E',
    marginBottom: 4,
  },
  stepDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  metaInfo: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  badge: {
    backgroundColor: '#e0e0e0',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  badgeText: {
    fontSize: 12,
    color: '#fff',
    fontWeight: '600',
  },
  checkbox: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: '#FF9900',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 12,
  },
  checkboxCompleted: {
    backgroundColor: '#FF9900',
  },
  checkmark: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
