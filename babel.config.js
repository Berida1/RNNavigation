module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: [
      // if you need worklets plugin (only add if you actually need it)
      'react-native-worklets/plugin',
      // react-native-reanimated plugin MUST be last if you use reanimated
      'react-native-reanimated/plugin'
    ]
  };
};