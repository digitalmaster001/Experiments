import React, { useState, useEffect } from 'react';
import { Code, GitCommit, Clock, BookOpen, Trophy, Heart, Zap, Star } from 'lucide-react';

const CodePet = () => {
  const [pet, setPet] = useState({
    name: 'Bytey',
    level: 1,
    experience: 0,
    happiness: 80,
    energy: 75,
    intelligence: 50,
    creativity: 60,
    lastFed: Date.now() - 3600000, // 1 hour ago
    evolutionStage: 'egg' // egg -> baby -> juvenile -> adult -> master
  });

  const [codingStats, setCodingStats] = useState({
    commitsToday: 0,
    codingTime: 0, // minutes
    languagesLearned: 0,
    problemsSolved: 0,
    streak: 1
  });

  // Pet evolution stages
  const getEvolutionStage = (level, intelligence, creativity) => {
    if (level >= 50 && intelligence >= 90 && creativity >= 90) return 'master';
    if (level >= 30 && (intelligence >= 70 || creativity >= 70)) return 'adult';
    if (level >= 15) return 'juvenile';
    if (level >= 5) return 'baby';
    return 'egg';
  };

  // Pet appearance based on stage
  const getPetEmoji = (stage, happiness, energy) => {
    const isHappy = happiness > 60;
    const isEnergetic = energy > 50;
    
    switch(stage) {
      case 'egg': return '🥚';
      case 'baby': return isHappy ? '🐣' : '😴';
      case 'juvenile': return isEnergetic ? (isHappy ? '🦄' : '🐴') : '😴';
      case 'adult': return isEnergetic ? (isHappy ? '🐉' : '🦎') : '😴';
      case 'master': return isEnergetic ? '✨🐲✨' : '🧙‍♂️';
      default: return '🥚';
    }
  };

  // Calculate experience needed for next level
  const expForNextLevel = pet.level * 100;
  const expProgress = (pet.experience % expForNextLevel) / expForNextLevel * 100;

  // Simulate coding activity
  const addCodingActivity = (type, amount = 1) => {
    const newStats = { ...codingStats };
    let expGain = 0;
    let happinessGain = 0;
    let intelligenceGain = 0;
    let creativityGain = 0;

    switch(type) {
      case 'commit':
        newStats.commitsToday += amount;
        expGain = amount * 20;
        happinessGain = amount * 5;
        intelligenceGain = amount * 2;
        break;
      case 'coding':
        newStats.codingTime += amount;
        expGain = amount * 5;
        happinessGain = amount * 2;
        intelligenceGain = amount * 1;
        break;
      case 'learning':
        newStats.languagesLearned += amount;
        expGain = amount * 50;
        happinessGain = amount * 10;
        intelligenceGain = amount * 10;
        creativityGain = amount * 5;
        break;
      case 'problem':
        newStats.problemsSolved += amount;
        expGain = amount * 30;
        happinessGain = amount * 8;
        intelligenceGain = amount * 5;
        creativityGain = amount * 3;
        break;
    }

    setCodingStats(newStats);
    
    const newPet = { ...pet };
    newPet.experience += expGain;
    newPet.happiness = Math.min(100, pet.happiness + happinessGain);
    newPet.intelligence = Math.min(100, pet.intelligence + intelligenceGain);
    newPet.creativity = Math.min(100, pet.creativity + creativityGain);
    
    // Level up check
    while (newPet.experience >= newPet.level * 100) {
      newPet.experience -= newPet.level * 100;
      newPet.level += 1;
    }
    
    // Update evolution stage
    newPet.evolutionStage = getEvolutionStage(newPet.level, newPet.intelligence, newPet.creativity);
    
    setPet(newPet);
  };

  // Pet care actions
  const feedPet = () => {
    setPet(prev => ({
      ...prev,
      happiness: Math.min(100, prev.happiness + 15),
      energy: Math.min(100, prev.energy + 10),
      lastFed: Date.now()
    }));
  };

  const playWithPet = () => {
    setPet(prev => ({
      ...prev,
      happiness: Math.min(100, prev.happiness + 20),
      energy: Math.max(0, prev.energy - 10),
      creativity: Math.min(100, prev.creativity + 5)
    }));
  };

  // Decay over time (simplified)
  useEffect(() => {
    const interval = setInterval(() => {
      setPet(prev => {
        const timeSinceLastFed = Date.now() - prev.lastFed;
        const hoursWithoutFood = timeSinceLastFed / (1000 * 60 * 60);
        
        return {
          ...prev,
          happiness: Math.max(0, prev.happiness - (hoursWithoutFood > 2 ? 2 : 0)),
          energy: Math.max(0, prev.energy - 1)
        };
      });
    }, 60000); // Check every minute

    return () => clearInterval(interval);
  }, []);

  const getStatusColor = (value) => {
    if (value >= 80) return 'text-green-500';
    if (value >= 60) return 'text-yellow-500';
    if (value >= 40) return 'text-orange-500';
    return 'text-red-500';
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-gradient-to-br from-purple-100 to-blue-100 min-h-screen">
      <div className="bg-white rounded-2xl shadow-xl p-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">CodePet</h1>
          <p className="text-gray-600">Your digital coding companion grows with your programming journey!</p>
        </div>

        {/* Pet Display */}
        <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-8 mb-8 text-center">
          <div className="text-8xl mb-4">
            {getPetEmoji(pet.evolutionStage, pet.happiness, pet.energy)}
          </div>
          <h2 className="text-3xl font-bold text-gray-800 mb-2">{pet.name}</h2>
          <div className="bg-white rounded-lg px-4 py-2 inline-block mb-4">
            <span className="text-sm font-semibold text-purple-600 uppercase tracking-wide">
              {pet.evolutionStage} • Level {pet.level}
            </span>
          </div>
          
          {/* Experience Bar */}
          <div className="mb-6">
            <div className="flex justify-between text-sm text-gray-600 mb-1">
              <span>Experience</span>
              <span>{Math.floor(pet.experience % expForNextLevel)}/{expForNextLevel}</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div 
                className="bg-gradient-to-r from-purple-500 to-blue-500 h-3 rounded-full transition-all duration-500"
                style={{ width: `${expProgress}%` }}
              ></div>
            </div>
          </div>

          {/* Pet Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white rounded-lg p-3">
              <Heart className={`w-6 h-6 mx-auto mb-2 ${getStatusColor(pet.happiness)}`} />
              <div className="text-sm font-semibold text-gray-600">Happiness</div>
              <div className={`text-lg font-bold ${getStatusColor(pet.happiness)}`}>{pet.happiness}%</div>
            </div>
            <div className="bg-white rounded-lg p-3">
              <Zap className={`w-6 h-6 mx-auto mb-2 ${getStatusColor(pet.energy)}`} />
              <div className="text-sm font-semibold text-gray-600">Energy</div>
              <div className={`text-lg font-bold ${getStatusColor(pet.energy)}`}>{pet.energy}%</div>
            </div>
            <div className="bg-white rounded-lg p-3">
              <BookOpen className={`w-6 h-6 mx-auto mb-2 ${getStatusColor(pet.intelligence)}`} />
              <div className="text-sm font-semibold text-gray-600">Intelligence</div>
              <div className={`text-lg font-bold ${getStatusColor(pet.intelligence)}`}>{pet.intelligence}%</div>
            </div>
            <div className="bg-white rounded-lg p-3">
              <Star className={`w-6 h-6 mx-auto mb-2 ${getStatusColor(pet.creativity)}`} />
              <div className="text-sm font-semibold text-gray-600">Creativity</div>
              <div className={`text-lg font-bold ${getStatusColor(pet.creativity)}`}>{pet.creativity}%</div>
            </div>
          </div>
        </div>

        {/* Care Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <button 
            onClick={feedPet}
            className="bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2"
          >
            <Heart className="w-5 h-5" />
            Feed Pet (+Happiness & Energy)
          </button>
          <button 
            onClick={playWithPet}
            className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2"
          >
            <Star className="w-5 h-5" />
            Play (+Happiness & Creativity)
          </button>
        </div>

        {/* Coding Activities */}
        <div className="bg-gray-50 rounded-xl p-6 mb-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Log Your Coding Activity</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <button 
              onClick={() => addCodingActivity('commit')}
              className="bg-purple-500 hover:bg-purple-600 text-white font-semibold py-3 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2"
            >
              <GitCommit className="w-5 h-5" />
              Made Commit
            </button>
            <button 
              onClick={() => addCodingActivity('coding', 30)}
              className="bg-indigo-500 hover:bg-indigo-600 text-white font-semibold py-3 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2"
            >
              <Clock className="w-5 h-5" />
              Coded 30min
            </button>
            <button 
              onClick={() => addCodingActivity('learning')}
              className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2"
            >
              <BookOpen className="w-5 h-5" />
              Learned New Tech
            </button>
            <button 
              onClick={() => addCodingActivity('problem')}
              className="bg-emerald-500 hover:bg-emerald-600 text-white font-semibold py-3 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2"
            >
              <Trophy className="w-5 h-5" />
              Solved Problem
            </button>
          </div>
        </div>

        {/* Today's Stats */}
        <div className="bg-gray-50 rounded-xl p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Today's Coding Stats</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <GitCommit className="w-8 h-8 mx-auto text-purple-500 mb-2" />
              <div className="text-2xl font-bold text-gray-800">{codingStats.commitsToday}</div>
              <div className="text-sm text-gray-600">Commits</div>
            </div>
            <div className="text-center">
              <Clock className="w-8 h-8 mx-auto text-indigo-500 mb-2" />
              <div className="text-2xl font-bold text-gray-800">{codingStats.codingTime}min</div>
              <div className="text-sm text-gray-600">Coding Time</div>
            </div>
            <div className="text-center">
              <BookOpen className="w-8 h-8 mx-auto text-orange-500 mb-2" />
              <div className="text-2xl font-bold text-gray-800">{codingStats.languagesLearned}</div>
              <div className="text-sm text-gray-600">New Tech</div>
            </div>
            <div className="text-center">
              <Trophy className="w-8 h-8 mx-auto text-emerald-500 mb-2" />
              <div className="text-2xl font-bold text-gray-800">{codingStats.problemsSolved}</div>
              <div className="text-sm text-gray-600">Problems Solved</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CodePet;