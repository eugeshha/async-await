import GameSavingLoader from './GameSavingLoader.js';

// Пример использования класса с async/await
(async () => {
  try {
    const saving = await GameSavingLoader.load();
    console.log('Game saving loaded:', saving);
    console.log('User ID:', saving.userInfo.id);
    console.log('User Name:', saving.userInfo.name);
    console.log('User Level:', saving.userInfo.level);
    console.log('User Points:', saving.userInfo.points);
  } catch (error) {
    console.error('Error loading game saving:', error);
  }
})();
