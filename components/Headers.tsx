import React from 'react';
import { View } from 'react-native';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import { Image, type ImageStyle } from 'react-native';
import ThemeToggle from './ThemeToggle';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// const SCREEN_OPTIONS = {
//   title: 'React Native Reusables',
//   headerTransparent: true,
//   headerRight: () => <ThemeToggle />,
// };

const IMAGE_STYLE: ImageStyle = {
  height: 76,
  width: 76,
};
type Props = {};

const Headers = (props: Props) => {
  const insets = useSafeAreaInsets();
  return (
    <View className="flex-row px-4" style={{ paddingTop: insets.top }}>
      <View className="">{/* title */}</View>
      <Text>dfkfsd</Text>

      <ThemeToggle />
    </View>
  );
};

export default Headers;
