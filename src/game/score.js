// Score, Distance, and Progress Tracker for Shadow Runner

import { storage } from '../utils/storage';
import { getLevelForDistance } from './levels';
import { sound } from './audio';

export class ScoreSystem {
  constructor() {
    this.distance = 0; // meters
    this.coins = 0;
    this.bonusPoints = 0;
    this.combo = 0;
    this.maxCombo = 0;
    this.comboTimer = 0;
    this.stuntsCount = 0;
    this.score = 0; // total composite score
    this.bestScore = storage.getBestScore();
    this.currentLevel = getLevelForDistance(0);
    this.scoreMultiplier = 1;
    this.onLevelUpCallback = null;
  }

  reset() {
    this.distance = 0;
    this.coins = 0;
    this.bonusPoints = 0;
    this.combo = 0;
    this.maxCombo = 0;
    this.comboTimer = 0;
    this.stuntsCount = 0;
    this.score = 0;
    this.bestScore = storage.getBestScore();
    this.currentLevel = getLevelForDistance(0);
    this.scoreMultiplier = 1;
  }

  recalcScore() {
    this.score = Math.floor(this.distance + this.coins * 25 + this.bonusPoints);
    if (this.score > this.bestScore) {
      this.bestScore = this.score;
      storage.setBestScore(this.bestScore);
    }
  }

  update(dt, speed, speedBoostActive) {
    if (this.comboTimer > 0) {
      this.comboTimer -= dt;
      if (this.comboTimer <= 0) {
        this.comboTimer = 0;
        this.combo = 0;
      }
    }

    this.scoreMultiplier = speedBoostActive ? 2 : 1;
    const distanceGain = (speed * 2.8 * dt) * this.scoreMultiplier;
    this.distance += distanceGain;

    this.recalcScore();

    // Check level progression
    const newLevel = getLevelForDistance(this.distance);
    if (newLevel.level > this.currentLevel.level) {
      this.currentLevel = newLevel;
      sound.playLevelUp();
      sound.updateTempo(newLevel.level);
      this.onLevelUpCallback?.(newLevel);
    }
  }

  addCoin(value = 1) {
    this.coins += value;
    this.recalcScore();
    storage.addCoins(value);
  }

  addStuntBonus(basePoints) {
    this.combo++;
    if (this.combo > this.maxCombo) {
      this.maxCombo = this.combo;
    }
    this.comboTimer = 3.5;
    this.stuntsCount++;
    const earned = basePoints * Math.min(this.combo, 5);
    this.bonusPoints += earned;
    this.recalcScore();
    return { earned, combo: this.combo };
  }
}
