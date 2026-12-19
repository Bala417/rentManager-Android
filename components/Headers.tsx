import React from 'react';
import { View } from 'react-native';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import { Image, type ImageStyle } from 'react-native';
import ThemeToggle from './ThemeToggle';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { BellDot, ShieldUser } from 'lucide-react-native';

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
    <View className="flex-row justify-between px-4" style={{ paddingTop: insets.top }}>
      <View className="my-3 flex-row gap-2">
        <Icon as={ShieldUser} className="size-5" />
        <Text className="">{'Rent Manager'}</Text>
      </View>

      <View className="flex-row">
        <ThemeToggle />
        <Button size="icon" variant="ghost" onPress={() => console.log('reminder')}>
          <Icon as={BellDot} className="my-3 size-5" />
        </Button>
        <Button size="icon" variant="ghost" onPress={() => console.log('avatar')}>
          <Avatar alt="Zach Nugent's Avatar">
            <AvatarImage source={{ uri: 'https://github.com/mrzachnugent.png' }} />
            <AvatarFallback>
              <Text>ZN</Text>
            </AvatarFallback>
          </Avatar>
        </Button>
      </View>
    </View>
  );
};

export default Headers;
