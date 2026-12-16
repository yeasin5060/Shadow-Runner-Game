// Collision Detection engine for Shadow Runner

import { sound } from './audio';

export function checkAABB(rectA, rectB) {
  return (
    rectA.x < rectB.x + rectB.width &&
    rectA.x + rectA.width > rectB.x &&
    rectA.y < rectB.y + rectB.height &&
    rectA.y + rectA.height > rectB.y
  );
}

export function handleCollisions({
  player,
  obstacleManager,
  powerupManager,
  particleSystem,
  onGameOver,
  onCoinCollected,
  onPowerupCollected,
  onStunt,
  onShieldSaved,
}) {
  const playerBox = player.getHitbox();
  const activePowers = powerupManager.active;

  // 1. Coin collisions
  for (const coin of obstacleManager.coins) {
    if (coin.collected) continue;
    const coinBox = coin.getHitbox();
    if (checkAABB(playerBox, coinBox)) {
      coin.collected = true;
      const value = coin.value || 1;
      if (value > 1) {
        sound.playGoldenCoin();
      } else {
        sound.playCoin();
      }
      if (particleSystem) {
        particleSystem.addCoinCollect(
          coin.x,
          coin.y,
          value > 1 ? `+${value} ASTRAL` : '+1',
          value > 1 ? '#22d3ee' : '#fbbf24'
        );
      }
      onCoinCollected?.(value);
    }
  }

  // 2. Power-up Token collisions
  for (const token of powerupManager.tokens) {
    if (token.collected) continue;
    const tokenBox = token.getHitbox();
    if (checkAABB(playerBox, tokenBox)) {
      const powerId = powerupManager.collect(token, particleSystem);
      onPowerupCollected?.(powerId);
    }
  }

  // 3. Obstacle collisions & Stunt / Near-Miss detection
  for (let i = obstacleManager.obstacles.length - 1; i >= 0; i--) {
    const obstacle = obstacleManager.obstacles[i];
    const obsBox = obstacle.getHitbox();

    if (player.invulnerableTimer <= 0 && checkAABB(playerBox, obsBox)) {
      // Case A: Speed Boost active -> Smash obstacle!
      if (activePowers.speedBoost) {
        obstacleManager.obstacles.splice(i, 1);
        sound.playHit();
        if (particleSystem) {
          particleSystem.addExplosion(obstacle.x + obstacle.width / 2, obstacle.y + obstacle.height / 2, '#00f5ff');
        }
        onStunt?.('SMASH', 20, obstacle.x + obstacle.width / 2, obstacle.y);
        continue;
      }

      // Case B: Shield active -> Absorb hit, break shield, grant invulnerability!
      if (activePowers.shield) {
        activePowers.shield = false;
        player.invulnerableTimer = 1.2; // 1.2s invulnerability
        obstacleManager.obstacles.splice(i, 1);
        sound.playShieldBreak();
        if (particleSystem) {
          particleSystem.addShieldBreak(player.x + player.width / 2, player.y + player.height / 2);
        }
        onShieldSaved?.();
        continue;
      }

      // Case C: Lethal hit -> Game Over!
      sound.playHit();
      if (particleSystem) {
        particleSystem.addExplosion(player.x + player.width / 2, player.y + player.height / 2, '#ef4444');
      }
      onGameOver?.();
      return;
    }

    // Check clean obstacle pass for Stunt / Close-Call bonus
    if (!obstacle.passed && obstacle.x + obstacle.width < player.x) {
      obstacle.passed = true;
      if (player.isFlipping) {
        sound.playStunt();
        onStunt?.('ACROBAT', 25, player.x + player.width / 2, player.y - 12);
      } else if (obstacle.type === 'drone' && player.isSliding) {
        sound.playStunt();
        onStunt?.('LOW SLIDE', 20, player.x + player.width / 2, player.y - 10);
      } else if (!player.isGrounded && playerBox.y + playerBox.height >= obsBox.y - 26 && playerBox.y + playerBox.height <= obsBox.y + 8) {
        sound.playStunt();
        onStunt?.('CLOSE CALL', 15, player.x + player.width / 2, player.y - 10);
      }
    }
  }
}
